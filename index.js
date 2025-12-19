// Import required modules
const express = require("express");
const fs = require("fs");

const app = express();
const PORT = 3000;

// Middleware to parse JSON body
app.use(express.json());

// Read products from JSON file
const readProducts = () => {
  const data = fs.readFileSync("products.json", "utf-8");
  return JSON.parse(data);
};

// Write products to JSON file
const writeProducts = (data) => {
  fs.writeFileSync("products.json", JSON.stringify(data, null, 2));
};

// GET METHOD – Display all products
app.get("/getProducts", (req, res) => {
  const products = readProducts();
  res.status(200).json(products);
});

// POST METHOD – Add new product
app.post("/addProduct", (req, res) => {
  const products = readProducts();
  const newProduct = req.body;
  products.push(newProduct);
  writeProducts(products);
  res.status(201).json({ message: "Product added successfully", product: newProduct });
});

// DELETE METHOD – Delete product by ID
app.delete("/deleteProduct/:id", (req, res) => {
  const productId = parseInt(req.params.id);
  let products = readProducts();
  products = products.filter(p => p.productId !== productId);
  writeProducts(products);
  res.status(200).json({ message: `Product with ID ${productId} deleted successfully` });
});

// UPDATE METHOD – Update description of productId:1
app.put("/updateProduct/:id", (req, res) => {
  const productId = parseInt(req.params.id);
  const products = readProducts();
  const product = products.find(p => p.productId === productId);

  if (product) {
    product.description = "Preferred by Both Vegetarains and Non Vegetarians";
    writeProducts(products);
    res.status(200).json({ message: "Product updated successfully", product });
  } else {
    res.status(404).json({ message: "Product not found" });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
