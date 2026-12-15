const express = require('express');
const app = express();
app.use(express.json());
app.get('/', (req, res) => {
res.json({ message: 'Repair API พร้อมใช้งาน', version: 'v1' });
});
module.exports = app;