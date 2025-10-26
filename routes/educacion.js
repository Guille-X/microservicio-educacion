const express = require('express');
const router = express.Router();
const { getCamposEducacion } = require('../controllers/educacionController');

router.get('/', getCamposEducacion);

module.exports = router;
