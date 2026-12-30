import { describe, it, expect } from 'vitest';
import request from 'supertest';
import app from '../src/app.js';
import prisma from '../src/lib/prisma.js';
import { getToken } from './helpers.js';

const auth = (token) => ({ Authorization: `Bearer ${token}` });

const createIncident = (token, body = {}) => 
  request(app)
    .post('/api/incidents')
    .set(auth(token))
    .send({ title: 'API down in US-EAST-1', description: 'Gateway timing out in US-EAST-1', priority: 'HIGH', ...body});

  describe('auth guard', () => {
    it('GET /api/incidents without a token returns 401', async () => {
      const res = await request(app).get('/api/incidents');
      expect(res.status).toBe(401);
    });

    it('rejects a tampered token', async () => {
      const res = await request(app).get('/api/incidents').set(auth('abc.def.ghi'));
      expect(res.status).toBe(401);
    });
  });

describe('POST /api/incidents', () => {
  it('creates an incident with a sequential code and OPEN status', async () => {
    const token = await getToken();
    const res = await createIncident(token);

    expect(res.status).toBe(201);
    expect(res.body.incident.incidentCode).toMatch(/^INC-\d{4}-\d{4}$/);
    expect(res.body.incident.status).toBe('OPEN');
  });

  it('returns 400 when title is missing', async () => {
    const token = await getToken();
    const res = await createIncident(token, { title: undefined });
    expect(res.status).toBe(400);
  });

it('gives different codes to concurrent creates', async () => {
  const token = await getToken();

  const results = await Promise.all(
    Array.from({ length: 5 }, (_, i) =>
      createIncident(token, { title: `Concurrent ${i}` })
    )
  );

  results.forEach((r, i) => {
    console.log(`Request ${i + 1}:`, {
      status: r.status,
      body: r.body,
      text: r.text,
    });
  });

  expect(results.every((r) => r.status === 201)).toBe(true);

  const codes = results.map((r) => r.body.incident.incidentCode);
  expect(new Set(codes).size).toBe(5);
}, 10000);
});

describe('GET /api/incidents', () => {
  it('paginates', async () => {
    const token = await getToken();
    for (let i = 0; i < 3; i++) await createIncident(token, { title: `Inc ${i}` });

    const res = await request(app).get('/api/incidents?page=1&limit=2').set(auth(token));

    expect(res.status).toBe(200);
    expect(res.body.data).toHaveLength(2);
    expect(res.body.meta.total).toBe(3);
    expect(res.body.meta.totalPages).toBe(2);
  });

  it('filters by status', async () => {
    const token = await getToken();
    const a = await createIncident(token, { title: 'Alpha incident' });
    await createIncident(token, { title: 'Bravo incident' });

    const patch = await request(app)
      .patch(`/api/incidents/${a.body.incident.incidentId}`)
      .set(auth(token))
      .send({ status: 'RESOLVED' });
    expect(patch.status).toBe(201);

    const res = await request(app).get('/api/incidents?status=RESOLVED').set(auth(token));

    expect(res.status).toBe(200);
    expect(res.body.data).toHaveLength(1);
    expect(res.body.data[0].status).toBe('RESOLVED');
  });

  it('rejects a limit above 100', async () => {
    const token = await getToken();
    const res = await request(app)
      .get('/api/incidents?limit=101')
      .set(auth(token));

    expect(res.status).toBe(400);
    expect(res.body.message).toBe('Validation failed');
  });

  it('rejects an unsupported sort field', async () => {
    const token = await getToken();
    const res = await request(app)
      .get('/api/incidents?sort=incidentCode')
      .set(auth(token));

    expect(res.status).toBe(400);
    expect(res.body.message).toBe('Validation failed');
  });

});

describe('PATCH /api/incidents/:id', () => {
  it('sets resolvedAt when resolved and clears it on reopen', async () => {
    const token = await getToken();
    const { body } = await createIncident(token);
    const id = body.incident.incidentId;

    await request(app).patch(`/api/incidents/${id}`).set(auth(token)).send({ status: 'RESOLVED' });
    expect((await prisma.incident.findUnique({ where: { incidentId: id } })).resolvedAt).not.toBeNull();

    await request(app).patch(`/api/incidents/${id}`).set(auth(token)).send({ status: 'OPEN' });
    expect((await prisma.incident.findUnique({ where: { incidentId: id } })).resolvedAt).toBeNull();
  });

  it('does not accept protected fields as an update', async () => {
    const token = await getToken();
    const { body } = await createIncident(token);
    const res = await request(app)
      .patch(`/api/incidents/${body.incident.incidentId}`)
      .set(auth(token))
      .send({ incidentCode: 'INC-9999-9999', incidentId: 'not-an-id', createdAt: new Date() });

    expect(res.status).toBe(400);
    expect(res.body.message).toBe('No data provided to update Incident.');
  });
});

describe('GET /api/dashboard/stats', () => {
  it('returns counts that agree with each other', async () => {
    const token = await getToken();
    await createIncident(token, { priority: 'CRITICAL' });
    await createIncident(token, { priority: 'LOW' });

    const res = await request(app).get('/api/dashboard/stats').set(auth(token));
    const { active, bySeverity } = res.body.data;

    expect(res.status).toBe(200);
    expect(active.value).toBe(2);
    expect(Object.values(bySeverity).reduce((a, b) => a + b, 0)).toBe(active.value);
  });
});
