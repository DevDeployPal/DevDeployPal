const request = require('supertest');
const express = require('express');

describe('Server Health Check', () => {
  let app;

  beforeEach(() => {
    app = express();
    app.get('/health', (req, res) => {
      res.status(200).json({ status: 'ok' });
    });
  });

  test('GET /health should return 200', async () => {
    const response = await request(app).get('/health');
    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('status', 'ok');
  });

  test('Server should handle JSON requests', async () => {
    app.use(express.json());
    app.post('/test', (req, res) => {
      res.json({ received: req.body });
    });

    const response = await request(app)
      .post('/test')
      .send({ test: 'data' })
      .set('Content-Type', 'application/json');

    expect(response.status).toBe(200);
    expect(response.body.received).toEqual({ test: 'data' });
  });
});
