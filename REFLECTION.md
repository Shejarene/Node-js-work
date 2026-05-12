# Reflection Questions

### 1. What was harder when using the http module?
Using the `http` module was harder because it required manual effort for things that frameworks usually handle. Specifically:
- **Routing:** I had to manually check `req.url` and `req.method` to direct the request to the right logic.
- **Parsing:** I had to use the `url` module to parse query parameters from the URL string.
- **Response Handling:** I had to manually set the `Content-Type` header and stringify the JSON for every response.

### 2. What advantages did Express provide?
Express provided several advantages:
- **Simplified Routing:** Defining routes is much cleaner with `app.get()`.
- **Automatic Parsing:** Query parameters are automatically available in `req.query`.
- **Helper Methods:** `res.json()` and `res.status()` make sending responses much more intuitive.
- **Middleware Support:** The ability to plug in functions to handle specific tasks (like validation) before the main route handler.

### 3. Why is middleware useful?
Middleware is useful because it allows for **separation of concerns**. In this project, I could separate the validation logic from the conversion logic. This makes the code more modular, easier to read, and allows the validation logic to be reused for other routes if needed.

### 4. Which version was easier to maintain?
The **Express version** was significantly easier to maintain. The code is more declarative and structured. If I wanted to add ten more endpoints, the Express code would remain organized, whereas the `http` module version would quickly become a giant, nested `if-else` block.
