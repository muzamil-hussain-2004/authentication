import express from 'express';
import pkg from 'pg';
import bcrypt from 'bcryptjs';
import cors from 'cors';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config();

const { Client } = pkg;

const app = express();
app.use(express.json());
app.use(cors());

const user = new Client({
    host: process.env.host,
    user: process.env.user_name,
    port: process.env.port,
    password: process.env.user_password,
    database: process.env.database_name
});

user.connect()
    .then(() => console.log("connected with data base"))
    .catch(err => console.error("connection error", err));

// Signup
app.post('/signup', async (req, res) => {
    const { id, name, lastname, email, password } = req.body;
    if (!id || !name || !lastname || !email || !password) {
        return res.status(400).send({ error: "All fields are required" });
    }
    if (!email.endsWith('@gmail.com')) {
        return res.status(400).send({ error: "Only @gmail.com emails are allowed" });
    }
    const hashed = await bcrypt.hash(password, 10);
    try {
        await user.query(
            'INSERT INTO students (id, name, lastname, email, password) VALUES ($1,$2,$3,$4,$5)',
            [id, name, lastname, email, hashed]
        );
        res.send({ message: "signup successful" });
    } catch (error) {
        res.status(400).send({ error: "username or email already exist" });
    }
});

// Login
app.post("/login", async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).send({ error: "Email and password are required" });
    }
    if (!email.endsWith('@gmail.com')) {
        return res.status(400).send({ error: "Only @gmail.com emails are allowed" });
    }

    const result = await user.query('SELECT * FROM students WHERE email=$1', [email]);
    if (result.rows.length === 0) return res.status(400).send({ error: "invalid credentials" });
    const valid = await bcrypt.compare(password, result.rows[0].password);
    if (!valid) return res.status(400).send({ error: "invalid credentials" });
    // Generate JWT Token 
    const token = jwt.sign(
        { id: result.rows[0].id, email: result.rows[0].email },
        "SECRET_KEY",
        { expiresIn: "1h" }
    );
    res.send({ message: "Login successful", token });
});

// Protected route 
app.get("/profile", (req, res) => {
    const auth = req.headers.authorization;
    if (!auth) return res.status(401).send({ error: "no token" });
    try {
        const decoded = jwt.verify(auth.split(" ")[1], "SECRET_KEY");
        res.send({ message: "profile data", user: decoded });
    } catch (error) {
        res.status(401).send({ error: "invalid token" });
    }
});

app.listen(5000, () => {
    console.log("server is running on port 5000");
});

