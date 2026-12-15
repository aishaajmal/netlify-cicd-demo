// Small Node.js server, used only to run the page on your own computer.
// On Netlify the folder "public" is published automatically.
const express = require("express");
const path = require("path");

const app = express();
app.use(express.static(path.join(__dirname, "public")));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Open http://localhost:${PORT}`));
