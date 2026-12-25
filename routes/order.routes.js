const { Router } = require("express");
const CreateOrderController = require("../controller/order.controller");


const orderRouter = Router();

orderRouter.post("/create", CreateOrderController);

// product list garda price panii aauna paryo 

module.exports = orderRouter;