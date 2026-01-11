const mongoose = require("mongoose");
const productSchema = mongoose.Schema({
        name: {
            type: String,
            required: [true, "Please enter your name"],
        },
        quantity: {
            type: Number,
            required: true,
            default: 0,
        },
        price: {
            type: Number,
            required: true,
            default: 0,
        },
        // image: {
        //     typr: String,
        //     required: false,
        // },
    },

    {
        timestamps: true
    }

);
//allow mongodb to use this schema
const product = mongoose.model("product", productSchema);


module.exports = product;