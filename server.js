const express = require('express');
const app = express();
const PORT = 3000;
app.use(express.json());
app.use((req, res, next) => {
    const currentTime = new Date().toLocaleString();
    console.log(`Request received at: ${currentTime}`);
    console.log(`${req.method} ${req.url}`);
    next();
});
let users = [];
app.get('/', (req, res) => {
    res.status(200).json({
        message: "Server Running",
        data: null,
        time: new Date().toLocaleString()
    });
});
app.get('/users', (req, res) => {
    res.status(200).json({
        message: "Users fetched successfully",
        data: users,
        time: new Date().toLocaleString()
    });
});
app.post('/users', (req, res) => {
    const { name, email } = req.body;

    if (!name || !email) {
        return res.status(400).json({
            message: "Name and email required",
            data: null,
            time: new Date().toLocaleString()
        });
    }
    const exists = users.find(user => user.email === email);
    if (exists) {
        return res.status(400).json({
            message: "Email already exists",
            data: null,
            time: new Date().toLocaleString()
        });
    }
    const newUser = {
        id: Date.now(),name,email
    };
    users.push(newUser);
    res.status(201).json({
        message: "User added successfully",
        data: newUser,
        time: new Date().toLocaleString()
    });
});
app.delete('/users/:id', (req, res) => {
    const id = Number(req.params.id);
    if (isNaN(id)) {
        return res.status(400).json({
            message: "Invalid ID",
            data: null,
            time: new Date().toLocaleString()
        });
    }
    const index = users.findIndex(user => user.id === id);
    if (index === -1) {
        return res.status(404).json({
            message: "User not found",
            data: null,
            time: new Date().toLocaleString()
        });
    }
    users.splice(index, 1);
    res.status(200).json({
        message: "User deleted successfully",
        data: null,
        time: new Date().toLocaleString()
    });
});
app.get('/users/:id', (req, res) => {
    const id = Number(req.params.id);
    if (isNaN(id)) {
        return res.status(400).json({
            message: "Invalid ID",
            data: null,
            time: new Date().toLocaleString()
        });
    }
    const user = users.find(user => user.id === id);
    if (!user) {
        return res.status(404).json({
            message: "User not found",
            data: null,
            time: new Date().toLocaleString()
        });
    }
    res.status(200).json({
        message: "User fetched successfully",
        data: user,
        time: new Date().toLocaleString()
    });
});
app.post('/login', (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(400).json({
            message: "All fields required",
            data: null,
            time: new Date().toLocaleString()
        });
    }
    if (email === "admin@gmail.com" && password === "1234") {
        return res.status(200).json({
            message: "Login Success",
            data: null,
            time: new Date().toLocaleString()
        });
    }

    res.status(401).json({
        message: "Invalid Credentials",
        data: null,
        time: new Date().toLocaleString()
    });
});
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});