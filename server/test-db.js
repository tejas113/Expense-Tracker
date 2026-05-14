const pool = require('./src/db');

pool.query('SELECT NOW()', (err, res) => {
  if (err) {
    console.error('Database connection FAILED:', err.message);
  } else {
    console.log('Database connected! Server time:', res.rows[0].now);
  }
  pool.end();
});
