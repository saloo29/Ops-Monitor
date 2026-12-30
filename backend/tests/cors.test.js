import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import request from 'supertest';
import app from '../src/app.js';

const allowedOrigins = 'http://localhost:3001,https://opsmonitor.example.com';
const originalFrontendOrigin = process.env.FRONTEND_ORIGIN;

describe('CORS origin policy', () => {
  beforeAll(() => {
    process.env.FRONTEND_ORIGIN = allowedOrigins;
  });

  afterAll(() => {
    if (originalFrontendOrigin === undefined) {
      delete process.env.FRONTEND_ORIGIN;
    } else {
      process.env.FRONTEND_ORIGIN = originalFrontendOrigin;
    }
  });

  it('allows an explicitly configured frontend origin', async () => {
    const response = await request(app)
      .options('/api/users/login')
      .set('Origin', 'http://localhost:3001')
      .set('Access-Control-Request-Method', 'POST');

    expect(response.status).toBe(204);
    expect(response.headers['access-control-allow-origin']).toBe('http://localhost:3001');
    expect(response.headers['access-control-allow-credentials']).toBeUndefined();
  });

  it('rejects an origin that is not explicitly configured', async () => {
    const response = await request(app)
      .options('/api/users/login')
      .set('Origin', 'https://untrusted.example.com')
      .set('Access-Control-Request-Method', 'POST');

    expect(response.status).toBe(403);
    expect(response.body).toEqual({ message: 'Origin not allowed' });
    expect(response.headers['access-control-allow-origin']).toBeUndefined();
  });

  it('sets Helmet security headers and omits X-Powered-By', async () => {
    const response = await request(app).get('/api/users/login');

    expect(response.headers['x-content-type-options']).toBe('nosniff');
    expect(response.headers['x-frame-options']).toBe('SAMEORIGIN');
    expect(response.headers['x-powered-by']).toBeUndefined();
  });
});
