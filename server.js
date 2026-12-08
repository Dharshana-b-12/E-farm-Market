const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const routes = require('./routes');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(__dirname)); // Serves index.html, style.css, app.js, auth.js, ui.js automatically!

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch((err) => console.error('MongoDB error:', err));

app.use('/api', routes); // Check routes.js to see if this should be '/api' or '/'

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
