const request = require('supertest');
const app = require('./index');

describe('GET /', () => {
    it('should return a welcome message', async() => {
        const res = await request(app).get('/');
        expect(res.statusCode).toEqual(200);
        expect(res.body).toHaveProperty('message', 'Hello, World!');
    });
});

describe('GET /', () => {
    it('should return a status code', async() => {
        const res = await request(app).get('/');
        expect(res.statusCode).toEqual(200);
        expect(res.body).toHaveProperty('message', '200 OK');
    });
});