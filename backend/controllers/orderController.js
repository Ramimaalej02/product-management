module.exports = {
  createOrder: async (req, res) => {
    try {
      const { cl_id, order_date, status, product_items } = req.body;
      const order = await req.apiService.createOrder(
        cl_id, 
        order_date, 
        status, 
        product_items,
        req.user.id
      );
      res.status(201).json(order);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  },

  getAllOrders: async (req, res) => {
    try {
      const orders = await req.apiService.getAllOrders();
      res.json(orders);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  updateStatus: async (req, res) => {
    try {
      const [updated] = await req.apiService.model.update(
        { status: req.body.status },
        { where: { id: req.params.id } }
      );
      if (!updated) return res.status(404).json({ message: 'Order not found' });
      res.json({ message: 'Status updated' });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
};