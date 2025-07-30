module.exports = (sequelize, DataTypes) => {
  const Order = sequelize.define('Order', {
    cl_id: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    order_date: {
      type: DataTypes.DATE,
      allowNull: false
    },
    product_items: {
      type: DataTypes.JSON,
      allowNull: false
    },
    status: DataTypes.STRING,
    price: DataTypes.FLOAT
  }, {
    tableName: 'orders',
    timestamps: true
  });
  
  return Order;
};