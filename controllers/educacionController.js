const db = require('../config/db');

const getCamposEducacion = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT nombre FROM educacion;');
    res.json(rows);
  } catch (error) {
    console.error('Error al obtener educación:', error);
    res.status(500).json({ error: 'Error al consultar la base de datos' });
  }
};

module.exports = { getCamposEducacion };
