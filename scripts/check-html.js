// A very small test that runs in the pipeline before deploying.
const fs = require("fs");
const file = "public/index.html";

if (!fs.existsSync(file)) {
  console.error("FAIL: " + file + " not found");
  process.exit(1);
}
const html = fs.readFileSync(file, "utf8");
if (!/<title>.+<\/title>/i.test(html) || !/<h1>.+<\/h1>/i.test(html)) {
  console.error("FAIL: index.html needs a <title> and an <h1>");
  process.exit(1);
}
console.log("PASS: index.html looks fine");
