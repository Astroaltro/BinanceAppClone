const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const fileRoutes = require('./routes/fileRoutes');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static('uploads'));

// Routes
app.use('/api/files', fileRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'Share Files API is running' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});