import mongoose from "mongoose";



const orderItemSchema = new mongoose.Schema({
    productId : {
        type : mongoose.Schema.Types.ObjectId,
        ref : 'Product'
    },
    quantity : {
        type : Number ,
        required : true
    }
})

// ---------------------------------------

const orderSchema = new mongoose.Schema({
    orderPrice : {
        type : Number,
        required : true
    },
    customer : {
        type : mongoose.Schema.Types.ObjectId,
        ref : 'User'
    },
    // SO we create an mini schema for orderItem because most of the time user 
    // orders multiple products  so every time when user add the product for different category 
    // then it will store in an array in  orderItems 
    orderItems : {
        type : [orderItemSchema]
    },
    address : {
        type : String ,
        required : true,
    },
    // at this time in status we gave restricted options to the user for 
    // selecting the order status 
    status : {
        type : String,
        enum : ["PENDING","CANCELLED","DELIVERED"],
        default : "PENDING"
    }


},{timestamps:true})

export const Order = mongoose.model('Order',orderSchema)