const productModel = require("../model/product.model")
const authModel = require("../model/auth.model");
const productImagesModel = require("../model/productImages.model");

const createProductController =async(req, res)=>{
    try {
        let data= req.body;     // Use req.params to get the data from the request body

        const createdBy = res.id;

        data = {
            createdBy: createdBy,
            ...data,
        }
        console.log(data)

        const result= await productModel.create(data, {
            include: {
                model: authModel,
                as: "createdByUser",
                attributes: ["name", "email"]
            }
        } );

        res.status(201).json({
            success:true,
            message:"Product created successfully",
            data:result

        })
    } catch (error) {
        res.status(500).json({
            success:false,
            message:"Internal server error",
            error: error.message
        })
    }
}


const listAllProductController =async(req,res)=>{
    try {
        const data = await productModel.findAll({
            include: {
                model: productImagesModel,
                as: "productImages",
                attributes: ["id", "imageURL"]
            }
        }
        );



        res.status(200).json({
            message: "Product fetched Successfully",
            data: data
        });
            
        
    } catch (error) {

        res.status(500).json({
        message:"Internal Server Error",
        error: error.message,
        })
    }
}


const listProductById =async(req,res)=>{
    try {

        const id = req.params.id;
        const data = await productModel.findByPk(id);

        res.status(200).json({
            message: `Detail of product ${data.name}`,
            data: data
        });
            
        
    } catch (error) {

        res.status(500).json({
        message:"Internal Server Error",
        error: error.message,
        })
    }
}



const updateProductController = async(req, res)=>{
    try {
        const id = req.params.id;
        const data= req.body;

        const result = await productModel.update(data, {where:{id:id}});
        res.status(200).json({
            message:"product updated successfully",
            data: result
        })
    } catch (error) {
        res.status(500).json({
            message: "Internal Server Update",
            error: error.message,
        })
    }
}

const deleteProductController = async(req, res)=>{
    try{
        const id = req.body.id;

        const result = await productModel.destroy({where:{id:id}});

        res.status(200).json({
            message:"Product deleted successfully",
            data: result,
        })
        
    } catch (error) {
        res.status(500).json({
            message: "Internal Server Error",
            error: error.message
        })
    }
}

const uploadProductImageController = async(req, res) => {
    try {
        const productId = req.params.productId
        const file = req.file

        const result = await productImagesModel.create({
            productId: productId, 
            imageUrl: `http://localhost:9000/${file.path}`});

            res.status(200).json({
                message: "Product image uploaded successfully",
                data: result,
            })
    } catch (error) {
        res.status(500).json({
            error: error.message,
        })
    }
}

module.exports= {createProductController,
    listAllProductController, 
    listProductById, 
    updateProductController, 
    deleteProductController,
    uploadProductImageController };