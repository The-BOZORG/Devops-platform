import { describe, it, expect, beforeEach, beforeAll, afterAll } from 'vitest';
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
          'test@yahoo.com',
          'test1@yahoo.com',
          'test2@yahoo.com',
          'test3@yahoo.com',
        ],
      },
    },
  });
});

describe('POST /api/auth/register', () => {
  // register new user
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

  // hash password
  it('must hash password before save user', async () => {
    const response = await request(app).post('/api/auth/register').send({
      username: 'userTest1',
      email: 'test1@yahoo.com',
      password: 'test123',
    });

    expect(response.status).toBe(201);

    const user = await prisma.user.findUnique({
      where: {
        email: 'test1@yahoo.com',
      },
    });

    expect(user).not.toBeNull();

    expect(user!.password).not.toBe('test123');

    const isValid = await agron2.verify(user!.password, 'test123');

    expect(isValid).toBe(true);
  });

  //valid access token
  it('must generate valid access token', async () => {
    const response = await request(app).post('/api/auth/register').send({
      username: 'userTest2',
      email: 'test2@yahoo.com',
      password: 'test123',
    });

    expect(response.status).toBe(201);

    const token = response.body.accessToken;

    expect(token).toBeDefined();

    const decoded = jwt.verify(token, config.JWT_ACCESS_SECRET);

    expect(decoded).toHaveProperty('userId');
  });

  //valid refresh token
  it('must generate valid refresh token', async () => {
    const response = await request(app).post('/api/auth/register').send({
      username: 'userTest3',
      email: 'test3@yahoo.com',
      password: 'test123',
    });

    expect(response.status).toBe(201);

    const cookies = response.headers['set-cookie'];

    expect(cookies).toBeDefined();

    const token = cookies[0].split(';')[0].replace('refreshToken=', '');

    const decoded = jwt.verify(token, config.JWT_REFRESH_SECRET);

    expect(decoded).toHaveProperty('userId');
  });
});
