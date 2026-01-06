const CustomerProduct = require("../models/customerProduct");
const {
  addAddress,
  Purchase,
  GetAllOrderDetailsByCustomer,
} = require("../services/customer");
const logger = require("../wrapper/logger");

const handleAddAddress = async (req, res) => {
  try {
    const { street, city, state, pinCode, country } = req.body;
    if (!street || !city || !state || !pinCode || !country) {
      return res.status(400).json({ message: "Invalid input please check" });
    }

    // Call service to add address
    const { address, message } = await addAddress(
      { street, city, state, pinCode, country },
      req.user._id
    );

    return res.status(201).json({ message: message, address: address });
  } catch (error) {
    logger.error("handleAddAddress", error.message);
    return res.status(500).json({ message: "server error", error: error });
  }
};

const handlePurchase = async (req, res) => {
  try {
    const { products } = req.body;

    if (!products) {
      return res.status(400).json({ message: "products are required" });
    }

    const { message, address, purchase } = await Purchase(
      products,
      req.user._id
    );

    return res.status(201).json({
      message: message,
      address: address,
      products: purchase,
    });
  } catch (error) {
    logger.error("handlePurchase", error.message);
    return res.status(500).json({ message: "server error", error: error });
  }
};

const handleGetAllOrderDetailsByCustomer = async (req, res) => {
  try {
    const getAllOrderDetails = await GetAllOrderDetailsByCustomer(req.user._id);

    return res.status(200).json({ getAllOrderDetails });
  } catch (error) {
    logger.error("handleGetAllOrderDetailsByCustomer", error.message);
    return res.status(500).json({
      message: "handleGetAllOrderDetailsByCustomer  ::: server error",
      error: error,
    });
  }
};

module.exports = {
  handleAddAddress,
  handlePurchase,
  handleGetAllOrderDetailsByCustomer,
};
