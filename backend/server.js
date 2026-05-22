const express = require("express");
const path = require("path");
const cors = require("cors");
const menuRoutes = require("./routes/menuRoutes");
const dotenv = require("dotenv");

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use("/api/menu", menuRoutes);

const clientBuildPath = path.join(__dirname, "..", "client", "dist");
app.use(express.static(clientBuildPath));

app.get("/api/ping", (req, res) => {
  res.json({ status: "ok", message: "C Square Cafe backend is ready." });
});

app.get("*", (req, res) => {
  res.sendFile(path.join(clientBuildPath, "index.html"));
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
