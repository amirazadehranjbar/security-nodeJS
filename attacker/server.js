// E:\Projects\Node JS\security-nodejs\faradars\attacker\server.js
const express = require('express');
const app = express();

app.use(express.static(__dirname));

app.listen(3500);
console.log('Listening on http://localhost:3500');
