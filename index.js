const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send('Backend del gestor de tareas funcionando');
});

const pool = require('./db');
const authRoutes = require('./routes/auth');
app.use('/api/auth', authRoutes);

const tareasRoutes = require('./routes/tareas');
app.use('/api/tareas', tareasRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
console.log(`Servidor corriendo en el puerto ${PORT}`);
});