import request from 'supertest';
import app from '../src/app.js';
import { randomUUID } from 'node:crypto';

export const createUser = async (overrides = {}) => {
  const id = randomUUID().replace(/-/g, '').slice(0, 5);
  const user = {
    email: `user${id}@test.com`,
    username: `u${id}`,
    password: 'Test1234!',
    ...overrides,
  };

  const response = await request(app)
    .post('/api/users/signup')
    .send(user);

  console.log('SIGNUP RESPONSE:', response.status, JSON.stringify(response.body));


  return { user, response };

} 

export const getToken = async (credentials = {}) => {
  const { user } = await createUser(credentials);

  const response = await request(app)
    .post('/api/users/login')
    .send({
      username: user.username,
      password: user.password,
    });

  return response.body.accessToken;
};