const { Op } = require('sequelize');
const ApiService = require('./ApiService');

class ProductService extends ApiService {
  constructor(model) {
    super(model);
    this.Category = model.sequelize.models.Category;
  }

  async getAllForUser(acc_id) {
    return this.model.findAll({
      where: { acc_id },
      include: [{
        model: this.Category,
        attributes: ['id', 'name']
      }],
      order: [['name', 'ASC']]
    });
  }

  async search(acc_id, { name, category, min, max }) {
    const where = { acc_id };
    if (name) where.name = { [Op.like]: `%${name}%` };
    if (category) where.category_id = category;
    if (min && max) where.price = { [Op.between]: [min, max] };

    return this.model.findAll({
      where,
      include: [{
        model: this.Category,
        attributes: ['id', 'name']
      }]
    });
  }
}

module.exports = ProductService;