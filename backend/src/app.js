const express = require('express');

const app = express();

const PORT = 3000;

const db = require('./config/db.js');

const heroRoutes = require('./routes/heroRoutes.js');
const projectRoutes = require('./routes/projectRoute.js');
const messageRoutes = require('./routes/messageRoute.js');

app.use(express.json());

app.use(heroRoutes);
app.use(projectRoutes);
app.use(messageRoutes);

app.get('/', (req, res) => {
    res.send('Welcome to the Portfolio API');
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});