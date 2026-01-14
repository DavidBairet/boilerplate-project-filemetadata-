var express = require("express");
var cors = require("cors");
var multer = require("multer");
var fs = require("fs");
var path = require("path");
require("dotenv").config();

var app = express();

app.use(cors());

// ✅ LOGS REQUÊTES (DOIT ÊTRE AVANT LES ROUTES)
app.use((req, res, next) => {
  console.log(`[REQ] ${req.method} ${req.path}`);
  next();
});

app.use("/public", express.static(process.cwd() + "/public"));

app.get("/", function (req, res) {
  res.sendFile(process.cwd() + "/views/index.html");
});

// ===============================
// ✅ Dossier d'upload fiable sur Render (écriture autorisée)
const uploadDir = path.join("/tmp", "uploads");
try {
  fs.mkdirSync(uploadDir, { recursive: true });
} catch (e) {
  // fallback local si /tmp indispo
  const local = path.join(process.cwd(), "uploads");
  fs.mkdirSync(local, { recursive: true });
}

const finalUploadDir = fs.existsSync(uploadDir)
  ? uploadDir
  : path.join(process.cwd(), "uploads");

const upload = multer({ dest: finalUploadDir });
// ===============================

// ✅ Handler commun (FCC)
function fileAnalyseHandler(req, res) {
  const f = req.file;

  res.json({
    name: f ? f.originalname : "",
    type: f ? f.mimetype : "",
    size: f ? f.size : 0,
  });
}

// ✅ FCC peut appeler avec ou sans slash final
app.post("/api/fileanalyse", upload.single("upfile"), fileAnalyseHandler);
app.post("/api/fileanalyse/", upload.single("upfile"), fileAnalyseHandler);

// ✅ Handler d’erreurs multer/express (au cas où)
app.use((err, req, res, next) => {
  console.error("[ERR]", err);
  res.status(200).json({ name: "", type: "", size: 0 });
});

const port = process.env.PORT || 3000;
app.listen(port, function () {
  console.log("Your app is listening on port " + port);
});
