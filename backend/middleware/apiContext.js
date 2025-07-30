const { Account, Product, Order, Client, Category } = require("../models");
const ApiService = require("../services/ApiService");
const AccountService = require("../services/AccountService");
const OrderService = require("../services/OrderService");
const ProductService = require("../services/ProductService");

const serviceMap = {
  "/accounts": { model: Account, service: AccountService },
  "/products": { model: Product, service: ProductService },
  "/orders": { model: Order, service: OrderService },
  "/clients": { model: Client, service: ApiService },
  "/categories": { model: Category, service: ApiService }
};

module.exports = (req, res, next) => {
  const path = req.baseUrl;
  const config = serviceMap[path];

  if (!config) {
    return res.status(404).json({ error: "Invalid API path" });
  }

  req.apiService = new config.service(config.model);
  next();
};