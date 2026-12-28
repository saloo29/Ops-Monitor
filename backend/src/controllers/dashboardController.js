import prisma from "../lib/prisma.js";

const DAY_MS = 24 * 60 * 60 * 1000;

export const getDashboardStats = async (req, res) => {
  try {
    const since24h = new Date(Date.now() - DAY_MS);
    const since7d = new Date(Date.now() - 7 * DAY_MS);
    const notResolved = { status: { not: 'RESOLVED' } };
    const since30d = new Date(Date.now() - 30 * DAY_MS);

    const [
      active,
      olderThan7Days,
      critical,
      criticalUnassigned,
      resolvedLast24h,
      investigating,
      severityRows,
      ttrRows,
    ] = await Promise.all([
      prisma.incident.count({ where: notResolved }),
      prisma.incident.count({ where: { ...notResolved, createdAt: { lt: since7d } } }),
      prisma.incident.count({ where: { ...notResolved, priority: 'CRITICAL' } }),
      prisma.incident.count({ where: { ...notResolved, priority: 'CRITICAL', assigneeId: null } }),
      prisma.incident.count({ where: { status: 'RESOLVED', resolvedAt: { gte: since24h } } }),
      prisma.incident.count({ where: { status: 'INVESTIGATING' } }),
      prisma.incident.groupBy({
        by: ['priority'],
        where: notResolved,
        _count: { priority: true },
      }),
      prisma.$queryRaw`
        SELECT AVG(EXTRACT(EPOCH FROM ("resolvedAt" - "createdAt")) / 60)::float AS avg
        FROM "Incident"
        WHERE "status" = 'RESOLVED' AND "resolvedAt" >= ${since30d}
      `,
    ]);

    // reshape groupBy rows into a plain object, so the frontend never sees _count
    const bySeverity = { CRITICAL: 0, HIGH: 0, MEDIUM: 0, LOW: 0 };
    for (const row of severityRows) {
      bySeverity[row.priority] = row._count.priority;
    }

    const avg = ttrRows[0]?.avg;

    return res.status(200).json({
      data: {
        active: { value: active, olderThan7Days },
        critical: { value: critical, unassigned: criticalUnassigned },
        avgTTRMinutes: avg == null ? null : Math.round(avg),
        resolvedLast24h,
        investigating,
        bySeverity,
      },
    });
  } catch (err) {
    console.error("dashboard stats error:", err);
  
    return res.status(500).json({ message: "Unable to load dashboard stats" });
  }
};

export const getDashboardTrends = async (req, res) => {
  try {
    // clamp user input, so ?days=99999 can't create a huge query
    const days = Math.min(Math.max(parseInt(req.query.days) || 7, 1), 90);
    const since = new Date(Date.now() - days * DAY_MS);

    const [opened, resolved] = await Promise.all([
      prisma.$queryRaw`
        SELECT to_char(date_trunc('day', "createdAt"), 'YYYY-MM-DD') AS day,
               COUNT(*)::int AS count
        FROM "Incident"
        WHERE "createdAt" >= ${since}
        GROUP BY 1
      `,
      prisma.$queryRaw`
        SELECT to_char(date_trunc('day', "resolvedAt"), 'YYYY-MM-DD') AS day,
               COUNT(*)::int AS count
        FROM "Incident"
        WHERE "resolvedAt" IS NOT NULL AND "resolvedAt" >= ${since}
        GROUP BY 1
      `,
    ]);

    const openedMap = new Map(opened.map(r => [r.day, r.count]));
    const resolvedMap = new Map(resolved.map(r => [r.day, r.count]));

    // fill days that have no rows, so the chart gets a continuous series
    const series = [];
    for (let i = days - 1; i >= 0; i--) {
      const day = new Date(Date.now() - i * DAY_MS).toISOString().slice(0, 10);
      series.push({
        day,
        opened: openedMap.get(day) ?? 0,
        resolved: resolvedMap.get(day) ?? 0,
      });
    }

    return res.status(200).json({ data: series });
  } catch (err) {
    console.error("dashboard trends error:", err);
  
    return res.status(500).json({ message: "Unable to load dashboard trends" });
  }
};