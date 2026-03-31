// index.js

require('dotenv').config();
const express = require('express');
const app = express();
const cors = require('cors');

app.use(cors({ optionsSuccessStatus: 200 }));
app.use(express.static('public'));

// homepage
app.get('/', (req, res) => {
  res.sendFile(__dirname + '/views/index.html');
});

// main endpoint 
app.set('trust proxy', true);

app.get('/api/whoami', (req, res) => {
  res.json({
    ipaddress: req.ip,
    language: req.headers['accept-language'],
    software: req.headers['user-agent']
  });
});

// test route (optional)
app.get('/api/hello', (req, res) => {
  res.json({ greeting: 'hello API' });
});

const listener = app.listen(process.env.PORT || 3000, () => {
  console.log("Server running on port " + listener.address().port);
});