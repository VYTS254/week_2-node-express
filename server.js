require('dotenv').config();
const express = require('express');
const app = express();
const port = process.env.PORT;

app.use(express.json());

app.get('/', (req, res) => {
    res.send('My Week 2 API');
});

app.post('/user', (req, res) => {
    const { name, email } = req.body;
    if (!name || !email) return res.status(400).json({error: 'Missing fields'});
    res.status(201).json({ message: `Hello, ${name}!`});

});

app.get('/user/:id', (req, res) => {
    const id = req.params.id;
    res.json({userId: id, profile: 'User profile data'});
});

app.listen(port, () => console.log('Server running'));