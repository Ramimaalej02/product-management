const config = require('../config/database').development;

const { Sequelize, DataTypes } = require('sequelize'); 
const sequelize = new Sequelize(config);

const Account = require('./Account')(sequelize, DataTypes);
const Category = require('./Category')(sequelize, DataTypes);
const Client = require('./Client')(sequelize, DataTypes);
const Product = require('./Product')(sequelize, DataTypes);
const Order = require('./Order')(sequelize, DataTypes);

Category.hasMany(Product, { foreignKey: 'category_id' });
Product.belongsTo(Category, { foreignKey: 'category_id' });

Client.hasMany(Order, { foreignKey: 'cl_id' });
Order.belongsTo(Client, { foreignKey: 'cl_id' });

module.exports = {
  sequelize,
  Account,
  Category,
  Client,
  Product,
  Order
};