class ApiService {
  constructor(model) {
    this.model = model;
  }

  async getAll(options = {}) {
    return this.model.findAll(options);
  }

  async getOne(id, options = {}) {
    return this.model.findByPk(id, options);
  }

  async create(data) {
    return this.model.create(data);
  }

  async update(id, data) {
    const record = await this.model.findByPk(id);
    if (!record) throw new Error(`${this.model.name} not found`);
    return record.update(data);
  }

  async delete(id) {
    const record = await this.model.findByPk(id);
    if (!record) throw new Error(`${this.model.name} not found`);
    await record.destroy();
    return { success: true };
  }
}

module.exports = ApiService;