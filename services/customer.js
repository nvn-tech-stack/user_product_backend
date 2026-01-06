const Partner = require("../models/partner");
const bcryptjs = require("bcryptjs");
const User = require("../models/user");
const Address = require("../models/address");
const CustomerProduct = require("../models/customerProduct");

const createCustomer = async (userData) => {
  const hashedPassword = await bcryptjs.hash(userData.password, 10);
  const newUser = new User({
    ...userData,
    password: hashedPassword,
  });
  return await newUser.save();
};

const getAllCustomer = async () => {
  return await User.find({}).populate("role");
};

const addAddress = async (addressData, customerId) => {
  // Create a new address
  const newAddress = await Address.create({
    ...addressData,
    customer_id: customerId,
  });

  await newAddress.save();

  // Fetch all addresses for the customer
  const customerAddresses = await Address.find({
    customer_id: customerId,
  }).populate("customer_id");

  return {
    message: "Address added successfully.",
    address: customerAddresses,
  };
};

const Purchase = async (products, customerId) => {
  //get address by customer id
  const address = await Address.findOne({
    customer_id: customerId,
  }).populate("customer_id");
  const purchase = await CustomerProduct.create({
    products: products,
    customer_id: customerId,
    address_id: address._id,
  });
  await purchase.save();

  return {
    message: "Order Successful....",
    purchase: purchase,
    address: address,
  };
};

const GetAllOrderDetailsByCustomer = async (customerId) => {
  const getAllOrderDetails = await CustomerProduct.find({
    customer_id: customerId,
  }).populate("address_id");

  return getAllOrderDetails;
};

module.exports = {
  createCustomer,
  getAllCustomer,
  addAddress,
  Purchase,
  GetAllOrderDetailsByCustomer,
};
