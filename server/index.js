require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { pool } = require("./db");
const datBanRouter = require("./routes/datBan");

const app = express();

// Middleware dùng chung
app.use(cors()); // Cho phép Frontend (từ cổng Live Server / Netlify) gọi sang
app.use(express.json()); // Tự động đọc dữ liệu JSON từ req.body của các request POST/PATCH

// Route kiểm tra server còn sống hay không
app.get("/", (req, res) => {
  res.json({
    status: "OK",
    message: "Backend Fiabesco Palace đang hoạt động!",
  });
});

// Gắn toàn bộ nhánh Đặt bàn vào tiền tố /api/dat-ban
// -> /bang-gia, /suat, /ban-trong, và POST / sẽ tự nối sau /api/dat-ban
app.use("/api/dat-ban", datBanRouter);

const PORT = process.env.PORT || 8000;

app.listen(PORT, async () => {
  console.log(`🚀 Server đang chạy tại http://localhost:${PORT}`);
  try {
    await pool.query("SELECT 1");
    console.log("✅ Kết nối Supabase PostgreSQL thành công!");
  } catch (err) {
    console.error("❌ Kết nối Supabase THẤT BẠI:", err.message);
  }
});
const { router: traCuuRouter } = require("./routes/traCuu"); // <-- THÊM
app.use("/api/tra-cuu", traCuuRouter); // <-- THÊM
