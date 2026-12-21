import { describe, it, expect } from 'vitest';
import request from 'supertest';
import app from '../src/app.js';
import { createUser } from './helpers.js';

describe('POST /api/users/signup', () => {
  it('creates a user as RESPONDER even if ADMIN is sent', async () => {
    const { response } = await createUser({
      role: 'ADMIN',
    });

    expect(response.status).toBe(201);
    expect(response.body.user.role).toBe('RESPONDER');
    expect(response.body.user.password).toBeUndefined();
  });

  it('rejects duplicate email addresses', async () => {
    const { user } = await createUser();
    
    const response = await request(app)
      .post('/api/users/signup')
      .send(user);

    expect(response.status).toBe(409);
    expect(response.body.message).toBe('User already exists.')
  })

  it('rejects invalid signup data', async () => {
    const response = await request(app)
      .post('/api/users/signup')
      .send({
        email: 'not-an-email',
        username: 'ab',
        password: '123',
      })

    expect(response.status).toBe(400);
  })
});


describe('POST /api/users/login', () => {
  it("logs in with valid credentials", async() => {
    const { user } = await createUser();

    const response = await request(app)
      .post('/api/users/login')
      .send({
        username: user.username,
        password: user.password
      });

    expect(response.status).toBe(200);
    expect(response.body.accessToken).toBeDefined();
    expect(response.body.data.username).toBe(user.username);
  });

  it('rejects an incorrect password', async() => {
    const { user } = await createUser();

    const response = await request(app)
      .post('/api/users/login')
      .send({
        username: user.username,
        password: 'Wrongpassword123@'
      });

    expect(response.status).toBe(401);
    expect(response.body.message).toBe('Invalid username or password')
  });

  it('reject an unknown username', async() => {
    const response = await request(app)
      .post('/api/users/login')
      .send({
        username: 'unknown user',
        password: 'Wrongpassword123@'
      });

    expect(response.status).toBe(401);
    expect(response.body.message).toBe('Invalid username or password')
  });
});

describe('Authentication middleware', () => {
  it('reject requests without an access token', async () => {
    const response = await request(app)
      .get('/api/incidents');

    expect(response.status).toBe(401);
    expect(response.body.message).toBe('Invalid or expired token')
  });

  it('rejects requests with an invalid access token', async() => {
    const response = await request(app)
      .get('/api/incidents')
      .set('Authorization', 'Bearer invalid-token')

    expect(response.status).toBe(401);
    expect(response.body.message).toBe('Invalid or expired token');
  })
})