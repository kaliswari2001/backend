const express = require("express");
const router = express.Router();

const orderController = require("../controllers/orderController");
const authMiddleWare = require("../middleware/authMiddleware");

router.post(
    "/save",
    authMiddleWare(),
    orderController.addOrder
);

router.get(
    "/view",
    authMiddleWare(),
    orderController.viewOrders
);

module.exports = router;