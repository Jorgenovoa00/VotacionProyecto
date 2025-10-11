require('dotenv').config();
const { Pool } = require('pg');

// Crear conexión al pool de PostgreSQL
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false, // necesario para Railway
  },
});

// --- PRUEBA DE CONEXIÓN ---
(async () => {
  try {
    const res = await pool.query('SELECT NOW()');
    console.log('✅ Conexión exitosa a PostgreSQL:', res.rows[0]);
  } catch (err) {
    console.error('❌ Error de conexión a la base de datos:');
    console.error(err);
  } finally {
    pool.end();
  }
})();

module.exports = {
  query: (text, params) => pool.query(text, params),
};
