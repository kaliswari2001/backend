const orderModel = require("../models/order.model");
const productModel = require("../models/product.model");

const addOrder = async (req, res) => {
    try {
        const { products, customerName, phone, address } = req.body;

        if (!products || products.length === 0 || !customerName || !phone || !address) {
            return res.status(400).json({
                success: false,
                message: "Order details missing"
            });
        }

        let totalPrice = 0;
        let orderProducts = [];

        for (const item of products) {
            const product = await productModel.findById(item.productId);

            if (!product) {
                return res.status(404).json({
                    success: false,
                    message: "Product not found"
                });
            }

            const quantity = Number(item.quantity);

            if (!Number.isInteger(quantity) || quantity <= 0) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid product quantity"
                });
            }

            totalPrice += product.price * quantity;

            orderProducts.push({
                productId: product._id,
                pname: product.pname,
                price: product.price,
                quantity: quantity
            });
        }

        const addorder = await orderModel.create({
            userId: req.userid,
            products: orderProducts,
            totalPrice,
            customerName,
            phone,
            address
        });

        return res.status(201).json({
            success: true,
            message: "Order placed successfully",
            addorder
        });
    }
    catch (err) {
        console.log(err);
        return res.status(500).json({
            success: false,
            message: "Order operation failed"
        });
    }
};

const viewOrders = async (req, res) => {
    try {
        const vorders = await orderModel.find({
            userId: req.userid
        });

        if (!vorders || vorders.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Orders not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Order details",
            vorders
        });
    }
    catch (err) {
        console.log(err);
        return res.status(500).json({
            success: false,
            message: "Display order operation failed"
        });
    }
};

module.exports = { addOrder, viewOrders };