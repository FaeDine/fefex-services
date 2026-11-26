const express = require('express');
const cors = require('cors');
const customerRoute = require('./routers/customer');

const app = express();

app.use(express.json());

// The Angular app (localhost:4200) and this API (localhost:1337) are different origins.
// Without these CORS headers the browser blocks the Angular app from reading our responses.
app.use(cors());

app.use('/api/customers', customerRoute);

// anything else is a 404
app.use((req, res) => {
    res.status(404).json({ error: { message: 'Not found' } });
});

module.exports = app;
