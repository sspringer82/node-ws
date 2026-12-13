var request = require('supertest');
var app = require('./server');

describe('POST /orders', function () {
  it('should return 400', function (done) {
    request(app).post('/orders').send({}).expect(400, done);
  });
});
