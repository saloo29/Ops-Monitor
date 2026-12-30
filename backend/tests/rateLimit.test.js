import { describe, expect, it } from 'vitest';
import request from 'supertest';
import app from '../src/app.js';

const requestFromIp = (method, path, ip) => request(app)[method](path)
  .set('X-Forwarded-For', ip);

describe('rate limiting', () => {
  it('allows authentication requests below the limit and limits login and signup together', async () => {
    const ip = '203.0.113.10';
    const requests = Array.from({ length: 10 }, () =>
      requestFromIp('post', '/api/users/signup', ip)
        .send({ email: 'invalid', username: 'ab', password: 'short' })
    );

    const responses = await Promise.all(requests);
    expect(responses.every((response) => response.status === 400)).toBe(true);

    const limitedResponse = await requestFromIp('post', '/api/users/login', ip)
      .send({ username: 'unknown user', password: 'wrong-password' });

    expect(limitedResponse.status).toBe(429);
    expect(limitedResponse.body).toEqual({
      message: 'Too many requests. Please try again later.',
    });
  }, 10000);

});
