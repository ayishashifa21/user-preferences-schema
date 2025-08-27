const mongoose = require('mongoose');
const productSchema = new mongoose.Schema({
    name : {
        type : String,
        required : true,
    },
    category : {
        type : String,
        required : true,
        enum : ['Electronics', 'fashion', 'home', 'books'],
    },
    price : {
        type : Number,
        required : true,
        minimum : 1,
    },
    instock : {
        type : Boolean,
        required : true,
    },
    releaseDate : {
        type : Date,
    },
    reviews : {
        type : mongoose.Schema.Types.ObjectId,
        ref : 'Review',
    },
});

const reviewSchema = new mongoose.Schema({
    reviewerName : {
        type : String,
        required : true,
    },
    rating : {
        type : Number,
        required : true,
        minimum : 1,
        maximum : 5,
    },
    comment : {
        type : String,
    },
    createdAt : {
        type : Date,
        default : Date.now,
    },
    product : {
        type : mongoose.Schema.Types.ObjectId,
        ref : 'Product',
        required : true,
    },
});

const Product = mongoose.model('Product', productSchema);
const Review = mongoose.model('Review', reviewSchema);

module.exports = { Product, Review};