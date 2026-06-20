import express from "express";
import axios from "axios";

const app = express();
const port = 3000;

app.use(express.static("public"));

app.get("/", async (req, res) => {
    try{
        const result = await axios.get("https://fakestoreapi.com/products");
        res.render("index.ejs", {products: result.data});
        
    }catch (error) {
        console.error(error.message);
        res.status(500).send("Something is wrong!");      
  }
})

app.get("/products/:Id", async (req, res) => {
    try {
        const productId = req.params.Id;
        const result = await axios.get(`https://fakestoreapi.com/products/${productId}`);
        res.render("product_details.ejs", {product: result.data});
    } catch (error) {
        console.error(error.message);
        res.status(500).send("There are some problems in accessing the requested product information");
    }
})

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});

