import { describe, it, expect } from 'vitest';
import request from 'supertest';

import app from '@/index';

describe('POST /api/auth/register', () => {
  it('must register new user', async () => {
    const response = await request(app).post('/api/auth/register').send({
      username: 'userTest',
      email: 'test@yahoo.com',
      password: 'test123',
    });

    expect(response.status).toBe(201);
    expect(response.body.success).toBe(true);

    expect(response.body.user).toHaveProperty('id');
    expect(response.body.user).toHaveProperty('username');
    expect(response.body.user).toHaveProperty('email');
    expect(response.body.user).not.toHaveProperty('password');

    expect(response.body).toHaveProperty('accessToken');
    expect(response.headers['set-cookie']).toBeDefined();
  });
});
