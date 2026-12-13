var express = require('express');
var bodyParser = require('body-parser');
var request = require('request');
var uuid = require('uuid');
require('dotenv').config();

var app = express();
app.use(bodyParser.json());

app.post('/orders', function (req, res) {
  if (!req.body.items) return res.status(400).send('invalid');

  request(
    {
      url: process.env.STOCK_URL + '/check',
      method: 'POST',
      json: req.body.items,
    },
    function (err, r, body) {
      if (err) return res.status(500).send(err);
      if (!body.available) return res.status(409).send('out of stock');

      var order = {
        id: uuid.v4(),
        customerId: req.body.customerId,
        items: req.body.items,
      };
      res.status(201).send(order);
    }
  );
});

app.listen(process.env.PORT || 3000, function () {
  console.log('Server listening on port ' + (process.env.PORT || 3000));
});

module.exports = app;
