# Product CRUD API

A beginner-friendly REST API built with **Node.js** and **Express.js**. It manages products using an in-memory JavaScript array (no database).

## Assignment requirements covered

- Create a product
- Get a product by ID
- Get all products
- Update a product
- Delete a product
- Use in-memory storage

## Requirements

- Node.js and npm installed
- A terminal (Command Prompt, PowerShell, or the VS Code terminal)

## Run the project

1. Open a terminal in this project folder.
2. Install the dependency:

   ```bash
   npm install
   ```

3. Start the server:

   ```bash
   npm start
   ```

4. The server runs at `http://localhost:3000`.

Keep the terminal running while testing. Press `Ctrl + C` to stop the server.

## API endpoints

| Method | URL | What it does |
|---|---|---|
| GET | `/` | Shows a welcome message and endpoint list |
| GET | `/products` | Gets all products |
| GET | `/products/:id` | Gets one product by ID |
| POST | `/products` | Creates a product |
| PUT | `/products/:id` | Updates a product |
| DELETE | `/products/:id` | Deletes a product |

## Test the API

You can use Postman, Insomnia, or another API client.

### 1. Create a product

- Method: `POST`
- URL: `http://localhost:3000/products`
- Body type: raw JSON

```json
{
  "name": "Wireless Headphones",
  "price": 25000,
  "description": "Bluetooth headphones"
}
```

The response should contain the new product and its ID.

### 2. Get all products

- Method: `GET`
- URL: `http://localhost:3000/products`

### 3. Get one product

- Method: `GET`
- URL: `http://localhost:3000/products/1`

Use an ID that exists in your products array.

### 4. Update a product

- Method: `PUT`
- URL: `http://localhost:3000/products/1`
- Body type: raw JSON

```json
{
  "name": "Wireless Headphones - Updated",
  "price": 30000,
  "description": "Updated Bluetooth headphones"
}
```

This example assumes product ID `1` exists.

### 5. Delete a product

- Method: `DELETE`
- URL: `http://localhost:3000/products/1`

This example assumes product ID `1` exists.

## Important note about in-memory storage

Products are stored in the `products` array inside `server.js`. They are not saved to a database or file. When the server stops or restarts, the array becomes empty again. This is intentional because the assignment asks for in-memory storage.

## HTTP status codes used

- `200 OK`: Request succeeded.
- `201 Created`: A product was created.
- `400 Bad Request`: Required product information is invalid.
- `404 Not Found`: The requested product or route does not exist.

## Project structure

```text
product-crud-api/
├── .gitignore
├── package.json
├── README.md
└── server.js
```
