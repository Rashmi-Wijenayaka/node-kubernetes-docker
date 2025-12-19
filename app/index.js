const express = require('express');
const app = express();
app.get('/', (req, res) => res.send('Hello World!'));
app.listen(80, '0.0.0.0', ()=> console.log('App is listening on port 80!'));