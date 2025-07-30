const ApiService = require('./ApiService');

class OrderService extends ApiService {
  constructor(model) {
    super(model);
    this.Product = model.sequelize.models.Product;
    this.Client = model.sequelize.models.Client;
  }

  async createOrder(cl_id, order_date, status, product_items, acc_id) {
    let totalPrice = 0;
    for (const item of product_items) {
      const product = await this.Product.findByPk(item.id);
      if (!product) throw new Error(`Product ${item.id} not found`);
      totalPrice += product.price * item.quantity;
    }

    return this.model.create({
      acc_id,
      cl_id,
      order_date,
      product_items,
      status,
      price: totalPrice
    });
  }

  async getAllOrders() {
    const orders = await this.model.findAll({
      include: [{ model: this.Client, attributes: ['name', 'email'] }]
    });

    return Promise.all(orders.map(async order => {
      let items = order.product_items;
      if (typeof items === 'string') {
        try { items = JSON.parse(items); } catch { items = []; }
      }
      
      const productIds = items.map(item => item.id);
      const products = await this.Product.findAll({
        where: { id: productIds },
        attributes: ['id', 'name', 'price']
      });

      const productsWithQty = products.map(prod => {
        const qtyObj = items.find(i => i.id === prod.id);
        return {
          ...prod.toJSON(),
          quantityOrdered: qtyObj?.quantity || 0
        };
      });

      return {
        ...order.toJSON(),
        products: productsWithQty
      };
    }));
  }
}

module.exports = OrderService;