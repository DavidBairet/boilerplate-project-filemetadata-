var express = require("express");
var cors = require("cors");
var multer = require("multer");
var fs = require("fs");
var path = require("path");
require("dotenv").config();

var app = express();

app.use(cors());
app.use("/public", express.static(process.cwd() + "/public"));

app.get("/", function (req, res) {
  res.sendFile(process.cwd() + "/views/index.html");
});

// ===============================
// ✅ Assure que /uploads existe (important sur Render)
const uploadDir = path.join(process.cwd(), "uploads");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// ✅ Multer config (disk storage fiable)
const upload = multer({ dest: uploadDir });
// ===============================

// ✅ POST /api/fileanalyse
app.post("/api/fileanalyse", upload.single("upfile"), (req, res) => {
  // FCC attend exactement ces clés
  res.json({
    name: req.file.originalname,
    type: req.file.mimetype,
    size: req.file.size,
  });
});

// ✅ Handler d’erreurs (si multer échoue)
app.use((err, req, res, next) => {
  res.status(500).json({ error: "upload failed" });
});

const port = process.env.PORT || 3000;
app.listen(port, function () {
  console.log("Your app is listening on port " + port);
});
