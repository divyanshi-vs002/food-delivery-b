import orderModel from "../models/orderModel.js";
import userModel from "../models/userModel.js";



const currency = "usd";
const deliveryCharge = 2;

// Place Order
const placeOrder = async (req, res) => {
  const frontend_url = "http://localhost:5173";


  try {
    const newOrder = new orderModel({
      userId: req.body.userId,
      items: req.body.items,
      amount: req.body.amount,
      address: req.body.address,
    });

    console.log("New Order:", newOrder);

    await newOrder.save();

    console.log("✅ Order Saved Successfully");

    await userModel.findByIdAndUpdate(
      req.body.userId,
      { cartData: {} }
    );

    res.json({
      success: true,
      message: "Order Placed",
    });

  } catch (error) {
    console.log("❌ PLACE ORDER ERROR");
    console.log(error);

    res.json({
      success: false,
      message: error.message,
    });
  }
};
// Verify Order

const verifyOrder = async (req, res) => {
  const { orderId, success } = req.body;

  try {
    if (success === "true") {
      await orderModel.findByIdAndUpdate(
        orderId,
        { payment: true }
      );

      res.json({
        success: true,
        message: "Paid",
      });
    } else {
      await orderModel.findByIdAndDelete(
        orderId
      );

      res.json({
        success: false,
        message: "Not Paid",
      });
    }
  } catch (error) {
    console.log(error);
    res.json({
      success: false,
      message: "Error",
    });
  }
};

// User Orders

const userOrders = async (req, res) => {
  try {
    const orders = await orderModel.find({
      userId: req.body.userId,
    });

    res.json({
      success: true,
      data: orders,
    });
  } catch (error) {
    console.log(error);
    res.json({
      success: false,
      message: "Error",
    });
  }
};

// Admin - List Orders

const listOrders = async (req, res) => {
  try {
    const orders = await orderModel.find({});

    res.json({
      success: true,
      data: orders,
    });
  } catch (error) {
    console.log(error);
    res.json({
      success: false,
      message: "Error",
    });
  }
};

// Update Status

const updateStatus = async (req, res) => {
  try {
    await orderModel.findByIdAndUpdate(
      req.body.orderId,
      {
        status: req.body.status,
      }
    );

    res.json({
      success: true,
      message: "Status Updated",
    });
  } catch (error) {
    console.log(error);
    res.json({
      success: false,
      message: "Error",
    });
  }
};

export {
  placeOrder,
  verifyOrder,
  userOrders,
  listOrders,
  updateStatus,
};