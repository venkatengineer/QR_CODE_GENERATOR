// server.js
const express = require("express");
const bodyParser = require("body-parser");
const QRCode = require("qrcode");

const app = express();
app.use(bodyParser.json());
app.use(express.static("public")); // serve frontend files

// Endpoint to generate QR
app.post("/generate", async (req, res) => {
  const { name, regno, designation, department, year } = req.body;
  const memberData = { name, regno, designation, department, year };

  try {
    const qr = await QRCode.toDataURL(JSON.stringify(memberData));
    res.json({ qr });
  } catch (err) {
    res.status(500).json({ error: "QR generation failed" });
  }
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));
