const express = require ("express");
const connectDB = require("./config/db");
const productmodule = require("./models/product.model");

const app = express();

app.use(express.json())

connectDB();


app.get("/",(req,res) => {
    res.send("Sabh Thik Hai")
})

app.post("/new-product" , async(req,res) => {
    let{productName,price,discription} = req.body

  console.log("BODY ===>", req.body); 
    

     let newProduct = await productmodule.create({
    productName: productName,
    price: price,
    discription: discription,
  });

res.send(newProduct)




})

app.listen(3000,() =>{
    console.log("server is lisnig 3000");
    
})