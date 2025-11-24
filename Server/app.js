const express = require("express");
const app = express();
const dotenv = require("dotenv")
dotenv.config()
const {connectToMongodb} = require("./config/db")
const PORT = process.env.PORT || 3000;
const cors = require("cors");
const {Product} = require("./schema/productList.schema")

app.use(cors({
  origin: "*", 
  methods: ["GET", "POST", "PUT", "DELETE"],
}));

app.use(express.json());

app.get("/", (req,res)=>{
    res.status(200).json({message:"API working"})
})

app.post("/create", async (req, res) => {
  try {
    const ids = Array.isArray(req.body)
      ? req.body
      : [req.body.shopifyId || req.body].flat();

    const doc = await Product.findOneAndUpdate(
      {},
      { $addToSet: { shopifyIds: { $each: ids } } },
      { new: true, upsert: true }
    );

    res.status(201).json({ message: "Updated", data: doc.shopifyIds });
  } catch (err) {
    res.status(500).json({ message: "Error", error: String(err) });
  }
});

app.get("/get", async (_req, res) => {
  try {
    const doc = await Product.findOne().lean();
    res.status(200).json({ data: doc?.shopifyIds || [] });
  } catch (err) {
    res.status(500).json({ message: "Error", error: String(err) });
  }
});

app.delete("/delete/:id", async (req, res) => {
  try {
    const numericId = req.params.id;
    const shopifyId = `gid://shopify/Product/${numericId}`;
    const doc = await Product.findOneAndUpdate(
      {},
      { $pull: { shopifyIds: shopifyId } },
      { new: true }
    );

    return res.status(200).json({ message: "Removed", data: doc?.shopifyIds || [] });
  } catch (err) {
    return res.status(500).json({ message: "Error", error: String(err) });
  }
});

app.listen(PORT, async()=>{
   try{
    await  connectToMongodb()
    console.log(`Server started on PORT: ${PORT}`)
   }catch(err){
    console.log("Fails to start server ")
   }
})
