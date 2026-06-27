const express = require('express')
const cors = require('cors')
const app = express()

app.use(cors())
app.use(express.json())

app.get('/', (req, res) => {
    res.sendFile(__dirname + '/index.html');
});

app.get('/api/bmi', (req, res) => {
    let weight = req.query.weight;
    let height = req.query.height;
    let wN = Number(weight);
    let hN = Number(height);

    if (isNaN(wN) || isNaN(hN) || weight === '' || height === '' || wN <= 0 || hN <= 0 || weight === undefined || height === undefined) {
        return res.status(400).json({ "error": "กรุณากรอกน้ำหนักและส่วนสูงให้ถูกต้องและมากกว่า 0 คร้าา!!!" });
    }

    if (hN > 3) { hN = hN / 100; } // ดักเซนติเมตรแปลงเป็นเมตร

    let bmi = wN / (hN * hN);
    let status = "";

    if (bmi < 18.5) status = "ผอมเกิ๊น";
    else if (bmi < 23) status = "ดูดีน้า";
    else if (bmi < 25) status = "เริ่มเข้าขั้นอ้วน";
    else if (bmi < 30) status = "อ้วนน";
    else status = "โอ้โห ลดเถ้อะ อ้วนเกิ๊น";

    res.json({ "BMI": bmi.toFixed(2), "Status": status });
});

app.listen(3000, () => {
    console.log("Server Starts successfully");
    console.log("Start On : http://localhost:3000/");
})