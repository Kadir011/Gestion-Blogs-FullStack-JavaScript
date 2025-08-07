import express from 'express'; 
import cors from 'cors';
import BlogRouter from './routes/routes.js';
import db from './database/db.js';

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Rutas
app.use('/blogs', BlogRouter);

// Conexión a la base de datos y arranque del servidor
const PORT = process.env.PORT || 8000;

// Conectar la BD e iniciar el servidor
db.authenticate()
  .then(() => {
    console.log('Conexión exitosa a la base de datos');
    // Sincroniza los modelos con la base de datos
    return db.sync(); 
  })
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Servidor corriendo en http://localhost:${PORT}`);
    });
  })
  .catch(error => {
    console.error('Error al conectar a la base de datos:', error);
  });







