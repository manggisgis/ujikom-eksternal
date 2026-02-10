const express = require("express");
const cors = require("cors");
require("dotenv").config();
const db = require("./config/db");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use("/api/products", require("./routes/products"));
app.use("/api/cart", require("./routes/cart"));
app.use("/api/transactions", require("./routes/invoices"));

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
