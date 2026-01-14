var express = require("express");
var cors = require("cors");
var multer = require("multer");
require("dotenv").config();

var app = express();

// ===============================
// ✅ Multer (DISK STORAGE) : le plus fiable sur Render + tests FCC
const upload = multer({ dest: "uploads/" });
// ===============================

app.use(cors());
app.use("/public", express.static(process.cwd() + "/public"));

app.get("/", function (req, res) {
  res.sendFile(process.cwd() + "/views/index.html");
});

// ✅ POST /api/fileanalyse
// le champ du formulaire DOIT s'appeler "upfile"
app.post("/api/fileanalyse", upload.single("upfile"), (req, res) => {
  const file = req.file || {};

  // ✅ FCC attend exactement ces clés
  res.json({
    name: file.originalname || "",
    type: file.mimetype || "",
    size: file.size || 0,
  });
});

const port = process.env.PORT || 3000;
app.listen(port, function () {
  console.log("Your app is listening on port " + port);
});
