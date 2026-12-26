import { describe, it, expect, beforeEach, afterAll, beforeAll } from 'vitest';
import request from 'supertest';
import agron2 from 'argon2';
import jwt from 'jsonwebtoken';

import app from '@/index';
import prisma from '@/configs/db.config';
import { config } from '@/configs/config';
import { connectRedis, disConnectRedis } from '@/configs/redis.config';

beforeAll(async () => {
  await connectRedis();
});
afterAll(async () => {
  await disConnectRedis();
});

beforeEach(async () => {
  await prisma.user.deleteMany({
    where: {
      email: {
        in: [
          'logintest@yahoo.com',
          'logintest1@yahoo.com',
          'logintest2@yahoo.com',
          'logintest3@yahoo.com',
        ],
      },
    },
  });
  const hashPassword = await agron2.hash('test123');

  await prisma.user.createMany({
    data: [
      {
        username: 'userTest',
        email: 'logintest@yahoo.com',
        password: hashPassword,
      },
      {
        username: 'userTest1',
        email: 'logintest1@yahoo.com',
        password: hashPassword,
      },
      {
        username: 'userTest2',
        email: 'logintest2@yahoo.com',
        password: hashPassword,
      },
      {
        username: 'userTest3',
        email: 'logintest3@yahoo.com',
        password: hashPassword,
      },
    ],
  });
});

describe('POST /api/auth/login', () => {
  // login  user
  it('must login user success', async () => {
    const response = await request(app).post('/api/auth/login').send({
      email: 'logintest@yahoo.com',
      password: 'test123',
    });

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);

    expect(response.body.user).toHaveProperty('id');
    expect(response.body.user).toHaveProperty('username');
    expect(response.body.user).toHaveProperty('email');

    expect(response.body).toHaveProperty('accessToken');
    expect(response.headers['set-cookie']).toBeDefined();
  });

  // verify hash password
  it('compare hash password', async () => {
    const response = await request(app).post('/api/auth/login').send({
      email: 'logintest1@yahoo.com',
      password: 'wrongpass',
    });

    expect(response.status).toBe(401);
    expect(response.body.success).toBe(false);
  });

  // email not found
  it('reject login with unknown email', async () => {
    const response = await request(app).post('/api/auth/login').send({
      email: 'unknown@yahoo.com',
      password: 'test123',
    });

    expect(response.status).toBe(404);
    expect(response.body.success).toBe(false);
  });

  //valid access token
  it('must generate valid access token', async () => {
    const response = await request(app).post('/api/auth/login').send({
      email: 'logintest2@yahoo.com',
      password: 'test123',
    });

    expect(response.status).toBe(200);

    const token = response.body.accessToken;

    expect(token).toBeDefined();

    const decoded = jwt.verify(token, config.JWT_ACCESS_SECRET);

    expect(decoded).toHaveProperty('userId');
  });

  //valid refresh token
  it('must generate valid refresh token', async () => {
    const response = await request(app).post('/api/auth/login').send({
      email: 'logintest3@yahoo.com',
      password: 'test123',
    });

    expect(response.status).toBe(200);

    const cookies = response.headers['set-cookie'];

    expect(cookies).toBeDefined();

    const token = cookies[0].split(';')[0].replace('refreshToken=', '');

    const decoded = jwt.verify(token, config.JWT_REFRESH_SECRET);

    expect(decoded).toHaveProperty('userId');
  });
});
