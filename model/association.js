const productModel = require("./product.model");
const authModel = require("./auth.model");
const productImagesModel = require("./productImages.model");


productModel.hasMany(authModel, {
    foreignKey: "createdBy",
    as: "products"
})

productModel.belongsTo(authModel, {
    foreignKey: "createdBy",
    as: "createdByUser"
});

productModel.hasMany(productImagesModel, {
    foreignKey: "productId",
    as: "productImages",
});

productImagesModel.belongsTo(productModel, {
    foreignKey: "productId",
    as: "product",
})