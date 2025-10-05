// ✅ Cargar variables de entorno (.env)
require('dotenv').config();

const express = require('express');
const cors = require('cors'); // ← útil para permitir que el frontend (React) haga peticiones
const app = express();
const port = process.env.PORT || 3000; // ← permite usar un puerto definido en .env
const apiRoutes = require('./routes/api');

// ✅ Middleware
app.use(cors()); // ← habilita CORS (necesario si el frontend corre en otro puerto)
app.use(express.json());

// ✅ Rutas API
app.use('/api', apiRoutes);

// ✅ Servidor activo
app.listen(port, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${port}`);
});
