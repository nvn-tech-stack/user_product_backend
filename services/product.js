const Product = require("../models/product");
const { getProductsWithImage } = require("../wrapper/imageUtils");
const logger = require("../wrapper/logger");

const CreateProduct = async (req) => {
  if (!req.file) {
    logger.error("handleCreateProduct :: No image uploaded");
    return res.status(400).json({ message: "No image uploaded" });
  }
  const productImg = {
    name: req.file.filename,
    image: `/uploads/images/${req.file.filename}`,
  };

  const img = await getProductsWithImage(req, productImg);

  const { name, description, price, rating } = req.body;

  const newProduct = await Product({
    name,
    description,
    partner_id: req.user._id,
    image: img,
    price,
    rating,
    createdBy: req.user._id,
    updatedBy: req.user._id,
  }).save();
  // const productbase64 = await getProductsWithImage(newProduct);
  logger.info("handleCreateProduct ::: Product added Successfully ");

  return newProduct;
};

const GetAllProducts = async () => {
  const allProduct = await Product.find({}).populate("image");
  return allProduct;
};

const GetProductById = async (id) => {
  const product = await Product.findById(id).populate("image");
  return product;
};

const updateProduct = async (updateId, updateData) => {
  const updatedProduct = await Product.findByIdAndUpdate(updateId, updateData, {
    new: true,
  });
  return updatedProduct;
};

const GetAllProductsAddedByPartner = async (userId) => {
  const allProduct = await Product.find({ createdBy: userId }).populate(
    "image"
  );
  return allProduct;
};

module.exports = {
  CreateProduct,
  GetAllProducts,
  GetProductById,
  updateProduct,
  GetAllProductsAddedByPartner
};
