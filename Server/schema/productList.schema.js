// const mongoose  = require("mongoose");

// const exclusionSchema = new mongoose.Schema({
//   shopifyId: {type: String, required: [true, "product id is missing"], unique: true},
//   title: {type: String, required: [true, "title is missing"]},
//   featuredImageUrl: {type: String, default: null},
// },{versionKey:false, timestamps:false});

// const Exclusion = mongoose.model("Exclusion",exclusionSchema)
// module.exports = {Exclusion}

const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    shopifyIds: {type: [String],required: true,default: [], }
  },
  { versionKey: false, timestamps: false });

const Product = mongoose.model("Product", productSchema);
module.exports = { Product };
