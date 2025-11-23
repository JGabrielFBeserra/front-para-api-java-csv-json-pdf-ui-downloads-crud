const express = require('express');
const app = express();
const path = require('path');
const port = 3000;


app.use(express.static('public'));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(port, () => {
    console.log(`Front-end rodando em http://localhost:${port}`);
    console.log(`Certifique-se que o Java Spring está rodando na porta 8080`);
});