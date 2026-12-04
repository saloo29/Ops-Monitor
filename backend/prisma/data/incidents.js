export const incidentsData = [
  {
    title: "Database Connection Pool Exhausted",
    description: "Production DB is rejecting all new connections. Connection pool limit of 100 reached. Multiple services reporting ECONNREFUSED. Likely caused by a connection leak in the payments worker.",
    status: "OPEN",
    priority: "CRITICAL",
    createdAt: "2026-02-19T10:00:00Z",
  },
  {
    title: "Stale Data in Search Results",
    description: "Deleted products still appearing in search results. ElasticSearch sync job failing silently for soft-deleted records. Workaround: manual re-index scheduled for off-peak hours.",
    status: "OPEN",
    priority: "MEDIUM",
    createdAt: "2026-02-19T15:00:00Z",
  },
  {
    title: "Expired SSL Certificate - Staging",
    description: "Staging environment SSL certificate expired 2 days ago. HTTPS handshake failing for all staging subdomains. Let's Encrypt auto-renewal cron not configured for staging.",
    status: "IDENTIFIED",
    priority: "LOW",
    createdAt: "2026-02-19T07:00:00Z",
  },
  {
    title: "Payment Gateway Timeout",
    description: "Stripe API consistently responding with 504 on /v1/charges. Affecting all new transactions. Fallback processor also degraded. Revenue impact estimated at $12k/min.",
    status: "INVESTIGATING",
    priority: "CRITICAL",
    createdAt: "2026-02-19T12:05:00Z",
  },
  {
    title: "Memory Leak in Socket.io Worker",
    description: "Worker nodes consuming 94% memory and triggering OOM restarts every 25 minutes. Heap dump shows uncleaned event listeners accumulating on disconnect. Patch under review.",
    status: "MONITORING",
    priority: "HIGH",
    createdAt: "2026-02-19T08:10:00Z",
  },
  {
    title: "Malformed JSON in /api/v2/orders",
    description: "Orders endpoint returning JSON with trailing comma on empty cart responses. Causing parse failures in the mobile client. Fix deployed. Affected approximately 340 sessions over 4 hours.",
    status: "RESOLVED",
    priority: "HIGH",
    createdAt: "2026-02-17T09:12:00Z",
    resolvedAt: "2026-02-17T10:40:00Z",
  },
  {
    title: "Slack Notifications Silent",
    description: "#ops-alerts and #deployments channels receiving no notifications. Webhook endpoint returning 410 Gone. Slack app may have been uninstalled from workspace. Ops team flying blind.",
    status: "OPEN",
    priority: "HIGH",
    createdAt: "2026-02-19T17:05:00Z",
  },
  {
    title: "PDF Invoice Generation Failing",
    description: "Invoice PDF generation crashing for orders with more than 50 line items. Puppeteer hitting memory limit. Affects approximately 12% of enterprise account invoices.",
    status: "INVESTIGATING",
    priority: "MEDIUM",
    createdAt: "2026-02-19T06:40:00Z",
  },
  {
    title: "S3 Bucket Access Denied - Staging Uploads",
    description: "File uploads failing in staging with 403 Access Denied. IAM role policy was overwritten during a Terraform apply. Policy restored, uploads confirmed working.",
    status: "RESOLVED",
    priority: "MEDIUM",
    createdAt: "2026-02-18T14:20:00Z",
    resolvedAt: "2026-02-18T15:10:00Z",
  },
  {
    title: "High CPU on ElasticSearch Node 3",
    description: "ES node 3 sustained at 95% CPU for 3 hours. Query load increased after a full re-index was triggered accidentally via admin panel. Re-index cancelled, node recovering.",
    status: "INVESTIGATING",
    priority: "HIGH",
    createdAt: "2026-02-19T05:22:00Z",
  },
  {
    title: "Unauthorized Login Spike",
    description: "Brute force attempts detected from IP block 192.168.x.x. 3,200 failed login attempts in 10 minutes. Account lockout triggered for 14 users. Security team notified.",
    status: "MONITORING",
    priority: "CRITICAL",
    createdAt: "2026-02-18T23:55:00Z",
  },
  {
    title: "Missing Spanish Locale Strings",
    description: "12 UI strings in the onboarding flow missing from the es-ES locale file. Falling back to English. Affects all Spanish-language users during account setup.",
    status: "RESOLVED",
    priority: "LOW",
    createdAt: "2026-02-11T09:45:00Z",
    resolvedAt: "2026-02-12T14:00:00Z",
  },
  {
    title: "WebSocket Connections Dropping",
    description: "WebSocket connections disconnecting every 60 seconds across all clients. Nginx proxy_read_timeout misconfiguration suspected. Affects all real-time dashboard users.",
    status: "IDENTIFIED",
    priority: "HIGH",
    createdAt: "2026-02-18T11:20:00Z",
  },
  {
    title: "FCM Push Notifications Failing - iOS",
    description: "iOS push notification delivery rate dropped to 3%. FCM token expiry not being handled — tokens are not refreshed after 60 days. Affects approximately 18,000 active iOS users.",
    status: "OPEN",
    priority: "HIGH",
    createdAt: "2026-02-19T16:20:00Z",
  },
  {
    title: "Unexpected AWS CloudFront Cost Spike",
    description: "CloudFront data transfer costs doubled overnight. Likely caused by cache invalidation loop triggered by a misconfigured cache-control header on static assets.",
    status: "MONITORING",
    priority: "MEDIUM",
    createdAt: "2026-02-18T09:00:00Z",
  },
  {
    title: "CVE-2026-4821 Security Vulnerability",
    description: "Critical RCE vulnerability discovered in lodash < 4.17.22. Patched version deployed to staging. Production patch scheduled for 22:00 UTC maintenance window.",
    status: "RESOLVED",
    priority: "CRITICAL",
    createdAt: "2026-02-16T10:00:00Z",
    resolvedAt: "2026-02-16T22:30:00Z",
  },
  {
    title: "Health Check 500 - Zone B Pods",
    description: "6 of 12 pods in us-east-1b failing health checks and being cycled by the load balancer. Zone B traffic being rerouted to Zone A, which is now at 180% expected load.",
    status: "OPEN",
    priority: "HIGH",
    createdAt: "2026-02-19T14:30:00Z",
  },
  {
    title: "API Rate Limit Reached - GitHub",
    description: "CI/CD pipeline hitting GitHub API rate limit during dependency resolution. 15 builds failed in the last hour. Caching layer being added to reduce API calls.",
    status: "IDENTIFIED",
    priority: "MEDIUM",
    createdAt: "2026-02-18T18:20:00Z",
  },
  {
    title: "VPN Access Denied - Production Dashboard",
    description: "Engineering team unable to access production dashboard via VPN. Firewall rule change deployed at 04:30 UTC appears to have blocked the CIDR range. Rollback in progress.",
    status: "INVESTIGATING",
    priority: "CRITICAL",
    createdAt: "2026-02-19T04:55:00Z",
  },
  {
    title: "Broken Unsubscribe Link in Welcome Email",
    description: "Unsubscribe link in welcome email pointing to a deleted route, returning 404. CAN-SPAM compliance risk. Link updated in email template.",
    status: "RESOLVED",
    priority: "LOW",
    createdAt: "2026-02-13T15:00:00Z",
    resolvedAt: "2026-02-13T16:30:00Z",
  },
  {
    title: "Kafka Consumer Lag - Events Processor",
    description: "events-processor consumer group 2.1M messages behind on user-events topic. Throughput doubled after a marketing campaign push at 14:00 UTC. Consumer scaled up, catching up.",
    status: "MONITORING",
    priority: "HIGH",
    createdAt: "2026-02-18T15:00:00Z",
  },
  {
    title: "OAuth Token Refresh Failure",
    description: "Auth service failing to refresh OAuth tokens silently. Users are being logged out mid-session without warning. Affects all Google SSO accounts. Root cause traced to expired signing key.",
    status: "IDENTIFIED",
    priority: "CRITICAL",
    createdAt: "2026-02-18T21:30:00Z",
  },
  {
    title: "Logstash Disk I/O Bottleneck",
    description: "Logstash pipeline falling behind ingestion rate by 40,000 events/min. Disk I/O maxed on the logging node. Log loss possible if not addressed. Compression config being tuned.",
    status: "INVESTIGATING",
    priority: "MEDIUM",
    createdAt: "2026-02-19T01:10:00Z",
  },
  {
    title: "Bad Password Reset Link",
    description: "Password reset tokens expiring after 2 minutes instead of the configured 30 minutes. Bug introduced in auth-service v2.3.1. Hotfix deployed, existing expired tokens cannot be recovered.",
    status: "RESOLVED",
    priority: "HIGH",
    createdAt: "2026-02-16T17:30:00Z",
    resolvedAt: "2026-02-16T19:15:00Z",
  },
  {
    title: "Background Job Stalled",
    description: "Daily cleanup cron job has been running for 5 hours without completing. Expected runtime is 12 minutes. Job appears stuck on a DB query with no timeout configured.",
    status: "OPEN",
    priority: "MEDIUM",
    createdAt: "2026-02-19T17:40:00Z",
  },
  {
    title: "Deadlock During Users Table Migration",
    description: "Scheduled migration acquired a write lock on the users table and has been running for 47 minutes. All user profile updates are queued. Manual intervention required.",
    status: "IDENTIFIED",
    priority: "CRITICAL",
    createdAt: "2026-02-18T22:15:00Z",
  },
  {
    title: "DNS Propagation Failure - Subdomain",
    description: "api-v2.example.com failing to resolve globally after DNS record update. TTL was set to 86400 causing slow propagation. TTL lowered and records corrected.",
    status: "RESOLVED",
    priority: "MEDIUM",
    createdAt: "2026-02-15T13:40:00Z",
    resolvedAt: "2026-02-15T18:20:00Z",
  },
  {
    title: "Orphaned Docker Volumes Accumulating",
    description: "Weekly cleanup script failing silently. 140GB of orphaned Docker volumes accumulated on build servers over the past 3 weeks. Disk at 78% and rising.",
    status: "MONITORING",
    priority: "LOW",
    createdAt: "2026-02-18T05:15:00Z",
  },
  {
    title: "Global Search Returning 500",
    description: "Keyword searches with special characters crashing the search backend. Stack trace points to unescaped Lucene query string. Temporary mitigation: special chars stripped at API gateway.",
    status: "IDENTIFIED",
    priority: "HIGH",
    createdAt: "2026-02-18T20:00:00Z",
  },
  {
    title: "Schema Mismatch After Hotfix Deploy",
    description: "Hotfix deploy pushed a Prisma schema change without running migrations. Client out of sync with DB schema. Approximately 600 API requests failing with P2022 errors per minute.",
    status: "RESOLVED",
    priority: "CRITICAL",
    createdAt: "2026-02-17T21:10:00Z",
    resolvedAt: "2026-02-17T22:45:00Z",
  },
  {
    title: "Slow CI/CD Build Regression",
    description: "Build times regressed from 5 minutes to 15 minutes after adding a new integration test suite. Test parallelisation not configured. Blocking developer velocity across 3 teams.",
    status: "INVESTIGATING",
    priority: "LOW",
    createdAt: "2026-02-19T07:15:00Z",
  },
  {
    title: "CSV Export Data Corruption",
    description: "CSV exports containing unicode characters rendering incorrectly in Excel. Missing UTF-8 BOM header. Affects users exporting reports with non-ASCII customer names.",
    status: "IDENTIFIED",
    priority: "MEDIUM",
    createdAt: "2026-02-18T16:50:00Z",
  },
  {
    title: "Android App Crash on High-Res Photo Upload",
    description: "Android client crashing when uploading photos above 12MP. Missing image compression step before multipart upload. Fix shipped in v3.4.2. Force-update notification sent.",
    status: "RESOLVED",
    priority: "MEDIUM",
    createdAt: "2026-02-14T08:20:00Z",
    resolvedAt: "2026-02-15T11:00:00Z",
  },
  {
    title: "API Rate Limit Ceiling at 100 req/s",
    description: "Several enterprise tenants consistently hitting the 100 req/s rate limit. Traffic analysis shows legitimate usage patterns. Limit increase approved, config change pending.",
    status: "MONITORING",
    priority: "MEDIUM",
    createdAt: "2026-02-18T13:45:00Z",
  },
  {
    title: "UI Chart Overflow on Small Viewports",
    description: "Bar charts on the analytics dashboard overflowing their container on viewports below 1280px. Recharts responsive wrapper missing maxWidth constraint. CSS fix deployed.",
    status: "RESOLVED",
    priority: "LOW",
    createdAt: "2026-02-15T18:30:00Z",
    resolvedAt: "2026-02-16T09:00:00Z",
  },
  {
    title: "Incorrect Default Avatar Showing",
    description: "Newly registered users seeing another user's avatar as their default instead of the generated initials avatar. Cache key collision in the avatar service. Fixed and cache flushed.",
    status: "RESOLVED",
    priority: "LOW",
    createdAt: "2026-02-14T10:30:00Z",
    resolvedAt: "2026-02-14T12:45:00Z",
  },
  {
    title: "Email Delivery Delay",
    description: "Transactional emails delayed by 15-20 minutes. SendGrid queue backed up due to a bulk campaign send from a shared IP. Dedicated IP now configured for transactional mail.",
    status: "RESOLVED",
    priority: "LOW",
    createdAt: "2026-02-17T16:45:00Z",
    resolvedAt: "2026-02-17T18:30:00Z",
  },
  {
    title: "Swagger Spec Out of Sync",
    description: "OpenAPI spec missing 6 recently added endpoints. External partners using the docs are unaware of new functionality. Spec auto-generation pipeline re-enabled.",
    status: "RESOLVED",
    priority: "LOW",
    createdAt: "2026-02-12T12:00:00Z",
    resolvedAt: "2026-02-12T14:00:00Z",
  },
  {
    title: "Redis Cache Eviction Storm",
    description: "Cache hit rate dropped from 94% to 12% after a maxmemory-policy misconfiguration wiped all keys. Services falling back to DB, causing 8x query load spike.",
    status: "OPEN",
    priority: "CRITICAL",
    createdAt: "2026-02-19T13:10:00Z",
  },
  {
    title: "API Auth Docs Missing Bearer Token Format",
    description: "Authentication docs missing example for Bearer token header format. Causing repeated integration support tickets from new API consumers. Docs updated with code examples.",
    status: "RESOLVED",
    priority: "LOW",
    createdAt: "2026-02-08T11:00:00Z",
    resolvedAt: "2026-02-08T13:00:00Z",
  },
  {
    title: "Prisma Query Timeout on Reports Endpoint",
    description: "Monthly reports endpoint timing out for accounts with over 10,000 records. Query missing index on createdAt column. Index added, query time dropped from 42s to 0.3s.",
    status: "RESOLVED",
    priority: "MEDIUM",
    createdAt: "2026-02-13T11:30:00Z",
    resolvedAt: "2026-02-13T13:00:00Z",
  },
  {
    title: "Redis Session Store Unavailable",
    description: "Redis instance in eu-west-1 unreachable after a failed failover. All European users being logged out on every request. Failover to replica manually triggered.",
    status: "INVESTIGATING",
    priority: "CRITICAL",
    createdAt: "2026-02-19T09:30:00Z",
  },
  {
    title: "Notification Bell Not Clearing",
    description: "Unread notification badge not clearing after user views notifications. State update not being persisted to backend. Purely cosmetic but generating high volume of support tickets.",
    status: "OPEN",
    priority: "LOW",
    createdAt: "2026-02-19T11:00:00Z",
  },
  {
    title: "Two-Factor Auth Bypass Discovered",
    description: "Security researcher reported a race condition allowing 2FA to be bypassed by sending concurrent requests. Endpoint now rate-limited to 1 req/s per user as temporary mitigation.",
    status: "MONITORING",
    priority: "CRITICAL",
    createdAt: "2026-02-18T17:00:00Z",
  },
];

const DAY_MS = 24 * 60 * 60 * 1000;

const daysAgo = (days) =>
  new Date(Date.now() - days * DAY_MS);

const minutesAfter = (date, minutes) =>
  new Date(date.getTime() + minutes * 60 * 1000);


const teamAssignments = {
  Infrastructure: [
    "sarah@opsmonitor.com",
    "daniel@opsmonitor.com",
  ],
  Payments: [
    "emily@opsmonitor.com",
    "ryan@opsmonitor.com",
  ],
  Frontend: [
    "olivia@opsmonitor.com",
    "noah@opsmonitor.com",
  ],
  Backend: [
    "sophia@opsmonitor.com",
    "ethan@opsmonitor.com",
  ],
  "Search Engine": [
    "mia@opsmonitor.com",
    "lucas@opsmonitor.com",
  ],
};

const teamNames = Object.keys(teamAssignments);

let resolvedIndex = 0;

export const seededIncidentsData = incidentsData.map((incident, index) => {
  const teamName = teamNames[index % teamNames.length];

  // Leave some incidents unassigned.
  const isUnassigned = index % 4 === 0;

  const assignees = teamAssignments[teamName];

  const assigneeEmail = isUnassigned
    ? null
    : assignees[index % assignees.length];

  let createdAt;
  let resolvedAt = null;

  if (incident.status === "RESOLVED") {
    const currentResolvedIndex = resolvedIndex++;

    // One incident resolved recently, others spread over 10 days.
    const ageInHours =
      currentResolvedIndex === 0
        ? 4
        : 24 * (1 + (currentResolvedIndex % 10));

    resolvedAt = new Date(Date.now() - ageInHours * 60 * 60 * 1000);

    const resolutionMinutes = [
      45, 90, 120, 180, 240, 60, 150, 300,
      75, 210, 360, 30, 480, 105, 165,
    ][currentResolvedIndex % 15];

    createdAt = new Date(
      resolvedAt.getTime() - resolutionMinutes * 60 * 1000
    );
  } else {
    // Some active incidents are older than 7 days.
    const ageInDays = index % 5 === 0
      ? 9 + (index % 4)
      : index % 7;

    createdAt = daysAgo(ageInDays);
  }

  return {
    ...incident,
    createdAt,
    resolvedAt,
    teamName,
    assigneeEmail,
  };
});