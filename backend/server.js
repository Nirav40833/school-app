const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();

// React (Port 3000) થી ડેટા સ્વીકારવા માટે CORS જરૂરી છે
app.use(cors());
app.use(bodyParser.json());

// 1. MongoDB Connection (Localhost)
mongoose.connect('mongodb://127.0.0.1:27017/schoolData')
    .then(() => console.log("✅ Connected to MongoDB"))
    .catch(err => console.error("❌ MongoDB Connection Error:", err));
// 2. Schema (ડેટા કેવો દેખાશે)
const studentSchema = new mongoose.Schema({
    role: String,
    name: String,
    age: Number,
    schoolName: String,
    std: String,
    dob: String,
    phone: String,
    gender: String,
    googleEmail: String,
    date: { type: Date, default: Date.now } 
});

const Student = mongoose.model('Student', studentSchema);

// 3. API Route
app.post('/add-student', async (req, res) => {
    try {
        console.log("Received Data:", req.body); 
        const newStudent = new Student(req.body);
        await newStudent.save();
        res.status(200).json({ message: "Data Saved Successfully!" });
    } catch (error) {
        console.error("Save Error:", error);
        res.status(500).json({ error: "Failed to save data" });
    }
});

// --- આ નવો કોડ ઉમેરો (ડેટા જોવા માટે) ---
app.get('/student/:email', async (req, res) => {
    try {
        const email = req.params.email;
        const student = await Student.findOne({ googleEmail: email });
        if (student) {
            res.status(200).json(student);
        } else {
            res.status(404).json({ message: "User not found" });
        }
    } catch (error) {
        res.status(500).json({ error: "Error fetching data" });
    }
});

// 4. Server Start (Port 5000 પર)
const PORT = 5000;
app.listen(PORT, () => {
    console.log(`🚀 Server is running on port ${PORT}`);
});