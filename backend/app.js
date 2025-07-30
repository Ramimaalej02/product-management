const express = require('express');
const cors = require('cors');
const app = express();
const { sequelize } = require('./models');
require('dotenv').config();
app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/accounts', require('./routes/account.route'));
app.use('/categories', require('./routes/category.route'));
app.use('/clients', require('./routes/client.route'));
app.use('/orders', require('./routes/order.route'));
app.use('/products', require('./routes/product.route'));
sequelize.sync({ alter: true })
  .then(() => {
    const PORT = process.env.PORT || 8080;
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  })
  .catch(err => {
    console.error('Database connection error:', err);
  });

