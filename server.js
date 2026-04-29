require('dotenv').config(); 
const express = require('express');
const sequelize = require('./config/db.js');
const userRoutes = require('./routes/user.routes.js');

const app = express();
app.use(express.json());

app.use('/api/users', userRoutes);

const PORT = process.env.PORT || 3000;

sequelize.sync({ alter: true })
  .then(() => {
    console.log('Database Connected');
    app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));
  })
  .catch(err => console.error('DB connection error:', err));