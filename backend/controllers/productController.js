module.exports = {
  addProduct: async (req, res) => {
    try {
      const product = await req.apiService.create({
        ...req.body,
      });
      res.status(201).json(product);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  getAllProducts: async (req, res) => {
    try {
      const products = await req.apiService.getAll();
      res.json(products);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  searchProducts: async (req, res) => {
    try {
      const products = await req.apiService.search(req.query);
      res.json(products);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
};