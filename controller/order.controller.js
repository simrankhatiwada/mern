const orderModel = require("../model/order.model");

const CreateOrderController = async (req, res) => {
try {
    const data = req.body;
    const result = await orderModel.create(data);
    res.status(201).json({
        success: true,
        message: "Order created successfully",
        data: result
    });
} catch (error) {
    res.status(400).json({ 
        sucess: false,
        message: "Internal Server Error",
        error: error.message
    });
}
};

const listAllOrderController = async (req, res) => {
    try {
        const data = await orderModel.findAll();
        res.status(200).json({
            message: "Order fetched Successfully",
            data: data
        });
    } catch (error) {
        res.status(500).json({
            message:"Internal Server Error",
            error: error.message,
        })
    }
}

const listOrderByID = async(req, res) => {
    try {
        const id = req.params.id;
        const data = await orderModel.findByPk(id);

        res.status(200).json({
            message: `Detail of product $(data.name)`,
            data: data
        })
    } catch (error) {
        res.status(500).json({
        message:"Internal Server Error",
        error: error.message,
    })
}
};

module.exports = CreateOrderController;
