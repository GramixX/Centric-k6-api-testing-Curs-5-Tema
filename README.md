# k6 API Testing

## About the project

This repository contains a collection of API tests developed using **k6** to practice API testing and performance testing.

The tests cover different HTTP methods and API operations, including:
- GET – retrieving data
- POST – creating resources and performing authentication
- PUT – updating existing resources

The project uses [Fake Store API](https://fakestoreapi.com/) as a testing environment.

## Main Test – `entireflow.js`

The most important test in this repository is `entireflow.js`, which combines multiple API operations into a single end-to-end workflow.

The test follows these steps:

1. **User Authentication (POST)** – Logs in using user credentials and receives an authentication token.
2. **Token Extraction** – Extracts the JWT token from the login response and uses it in subsequent requests through the Authorization header.
3. **Add Product (POST)** – Creates a new product and retrieves its generated ID.
4. **Update Product (PUT)** – Updates the newly created product using its ID.
5. **Get Product (GET)** – Retrieves the product by ID and checks the server response.

The script includes:
- HTTP status code validations.
- Response body checks.
- Product ID, title and price validations.
- Console logs for tracking each step of the execution.
- A complete workflow executed sequentially using a single Virtual User (VU).

## Technologies

- **k6** – API and performance testing
- **JavaScript** – Test scripting
- **Visual Studio Code** – Development environment
- **Fake Store API** – API testing environment
- **Git & GitHub** – Version control

## How to Run

Make sure k6 is installed on your machine.

Run a test using:

```bash
k6 run entireflow.js
```

## Notes

Fake Store API is a simulated testing environment. Product creation and update operations return simulated responses and do not permanently persist changes in the database.

This project was created for learning and practicing API testing concepts, request handling, response validation, authentication flows and basic performance testing with k6.
