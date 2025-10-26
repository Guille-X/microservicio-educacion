const express = require('express');
const cors = require('cors');
const educacionRoutes = require('./routes/educacion');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/educacion', educacionRoutes);

const PORT = process.env.PORT || 4001;
app.listen(PORT, () => console.log(`Educación backend corriendo en puerto ${PORT}`));
