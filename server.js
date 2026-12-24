// 1. Import the Express package so we can build an HTTP server.
const express = require("express");

// 2. Create an Express application.
const app = express();

// 3. Choose the port our server will listen on.
const PORT = process.env.PORT || 3000;

// 4. Allow Express to read JSON data sent in request bodies.
app.use(express.json());

// 5. This array is our temporary, in-memory database.
//    The data will reset whenever the server restarts.
let products = [];

// 6. This variable gives each new product a unique ID.
let nextId = 1;

// A simple home route to confirm that the API is running.
app.get("/", (req, res) => {
  res.status(200).json({
    message: "Welcome to the Product CRUD API",
    endpoints: {
      getAllProducts: "GET /products",
      getOneProduct: "GET /products/:id",
      createProduct: "POST /products",
      updateProduct: "PUT /products/:id",
      deleteProduct: "DELETE /products/:id"
    }
  });
});

// REQUIREMENT 1: Get all products.
app.get("/products", (req, res) => {
  res.status(200).json({
    count: products.length,
    products: products
  });
});

// REQUIREMENT 2: Get one product by its ID.
app.get("/products/:id", (req, res) => {
  const id = Number(req.params.id);

  // Find the product whose ID matches the ID in the URL.
  const product = products.find((item) => item.id === id);

  // If no matching product exists, return a 404 response.
  if (!product) {
    return res.status(404).json({
      message: "Product not found"
    });
  }

  res.status(200).json(product);
});

// REQUIREMENT 3: Create a product.
app.post("/products", (req, res) => {
  const { name, price, description } = req.body;

  // Check that name is a non-empty string and price is a valid number.
  if (
    typeof name !== "string" ||
    name.trim() === "" ||
    typeof price !== "number" ||
    !Number.isFinite(price) ||
    price < 0
  ) {
    return res.status(400).json({
      message: "Please provide a non-empty name and a valid price (zero or more)."
    });
  }

  // Build the new product and give it a unique ID.
  const newProduct = {
    id: nextId,
    name: name.trim(),
    price: price,
    description: typeof description === "string" ? description.trim() : ""
  };

  // Save the product in our in-memory array.
  products.push(newProduct);

  // Increase the ID so the next product gets a different one.
  nextId += 1;

  res.status(201).json({
    message: "Product created successfully",
    product: newProduct
  });
});

// REQUIREMENT 4: Update a product by its ID.
app.put("/products/:id", (req, res) => {
  const id = Number(req.params.id);
  const { name, price, description } = req.body;

  // Look for the product we want to update.
  const product = products.find((item) => item.id === id);

  if (!product) {
    return res.status(404).json({
      message: "Product not found"
    });
  }

  // Validate the new information before changing the product.
  if (
    typeof name !== "string" ||
    name.trim() === "" ||
    typeof price !== "number" ||
    !Number.isFinite(price) ||
    price < 0
  ) {
    return res.status(400).json({
      message: "Please provide a non-empty name and a valid price (zero or more)."
    });
  }

  // Replace the product's details with the new details.
  product.name = name.trim();
  product.price = price;
  product.description =
    typeof description === "string" ? description.trim() : "";

  res.status(200).json({
    message: "Product updated successfully",
    product: product
  });
});

// REQUIREMENT 5: Delete a product by its ID.
app.delete("/products/:id", (req, res) => {
  const id = Number(req.params.id);

  // Find the position (index) of the product in the array.
  const productIndex = products.findIndex((item) => item.id === id);

  if (productIndex === -1) {
    return res.status(404).json({
      message: "Product not found"
    });
  }

  // Remove one product from the array at the position we found.
  const deletedProduct = products.splice(productIndex, 1)[0];

  res.status(200).json({
    message: "Product deleted successfully",
    product: deletedProduct
  });
});

// Handle requests to routes that do not exist.
app.use((req, res) => {
  res.status(404).json({
    message: "Route not found"
  });
});

// Start the server.
app.listen(PORT, () => {
  console.log(`Product CRUD API is running at http://localhost:${PORT}`);
});
