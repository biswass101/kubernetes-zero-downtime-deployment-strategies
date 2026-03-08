require('dotenv').config();

const express = require("express");
const app = express();

const PORT = process.env.PORT || 3000;
const VERSION = process.env.APP_VERSION || "Version Unknown";

app.get("/", (req, res) => {
  res.send(`
    <html>
      <head>
        <title>${VERSION}</title>
      </head>
      <body style="font-family: Arial; text-align: center; padding-top: 50px;">
        <h1>${VERSION}</h1>
        <p>Zero Downtime Kubernetes Deployment Demo</p>
      </body>
    </html>
  `);
});

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "ok",
    version: VERSION
  });
});

app.listen(PORT, () => {
  console.log(`Server is listening on http://localhost:${PORT}`);
});
