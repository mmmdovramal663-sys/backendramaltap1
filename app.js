const express = require("express");
const app = express();

const employees = [
  { id: 1, name: "Elvin", age: 28 },
  { id: 2, name: "Aysel", age: 32 },
  { id: 3, name: "Kamran", age: 25 },
];

app.get('/', function (req, res) {
  res.send('Your name is Ramal');
});

app.get('/card', function (req, res) {
  res.send('Bu route kartlar üçün cavabdehdir');
});

app.get('/employees', function (req, res) {
  res.json(employees); 
});

app.listen(3000, function () {
  console.log('Server 3000 portunda işləyir');
});
