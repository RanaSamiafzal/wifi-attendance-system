import mongoose, { mongo } from "mongoose";

const productSchema = new mongoose.Schema({
    description : {
        required : true,
        type : String
    },
    name : {
        type : String ,
        required : true
    },
    // 1. for image we can store images in our server than get an public URL 
    //       OR we can store third party services for storing image or file like in  Cloudinary services 
    // 2. also we can direct store image in mondoDB in buffer form  BUT! not recommended 
    //     because it can heavy your database 
    productImage : {
        type : String
    },
    price : {
        type : String,
        required : true
    },
    stock : {
        type : Number ,
        default : 0 
    },
    // gave the reference of a product category 
    category : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "Category",
        required : true
    },
    owner : {
        type : mongoose.Schema.Types.ObjectId,
        ref : 'User'
    },

},{timestamps:true})

export const Product = mongoose.model('Product',productSchema)