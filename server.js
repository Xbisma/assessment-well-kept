const express = require('express');
const app = express();
app.get('/api/menu', (req, res) => res.json([]));
app.listen(3000);
