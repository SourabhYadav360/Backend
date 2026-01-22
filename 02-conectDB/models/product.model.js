const mongoose = require("mongoose")

const productSchema = mongoose.Schema(
    {
        productName: {
            type: String,
            require: true
        },
        price: {
            type: Number,
            require: true
        },
        currency: {
            type: String,
            default: "INR"
        },
        discription: {
            type: Number,
            require: true
        },
    },

    {
        timestamps: true,
    }
)

const productmodule = mongoose.model("person" ,productSchema)

module.exports =  productmodule;