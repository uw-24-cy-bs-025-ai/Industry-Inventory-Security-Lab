const request = require('supertest');
const app = require('../src/app');

describe('Industry Inventory & Order Portal baseline', () => {
  test('catalogue endpoint returns product records', async () => {
    const response = await request(app).get('/api/products?search=Drill');
    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
  });

  test('existing demo order can be retrieved in baseline app', async () => {
    const response = await request(app).get('/api/orders/1');
    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('order_ref');
  });

  test('management stock report returns an item list in baseline app', async () => {
    const response = await request(app).get('/api/management/stock-report');
    expect(response.status).toBe(200);
    expect(Array.isArray(response.body.items)).toBe(true);
  });
});
