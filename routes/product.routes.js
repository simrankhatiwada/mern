const {Router}= require("express");
const {createProductController, listAllProductController, listProductById, updateProductController, deleteProductController, uploadProductImageController } = require("../controller/product.controller");

const CreateOrderController = require("../controller/order.controller");
const isAuthenticated = require("../middleware/isAuthenticated");
const isAuthorized = require("../middleware/isAuthorized");
const productRouter= Router();
const {productUpload} = require("../lib/multer");

productRouter.post("/create",isAuthenticated, isAuthorized(["admin", "superadmin"]), createProductController);
productRouter.get("/find-all",listAllProductController );
productRouter.get("/find/:id", listProductById);
productRouter.patch("/updateProduct/:id",updateProductController);
productRouter.delete("/delete/:id", isAuthenticated, isAuthorized(["admin"]), deleteProductController);
productRouter.post("/upload/:productId", productUpload.single("files"), // files is key name
uploadProductImageController,)
module.exports= productRouter; 