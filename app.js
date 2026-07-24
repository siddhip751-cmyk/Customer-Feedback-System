const express = require("express");
const mongoose = require("mongoose");
const User = require("./models/User");
const Feedback = require("./models/Feedback");

const app = express();
const PORT = 3000;

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/customerFeedbackDB")
.then(() => console.log("✅ MongoDB Connected"))
.catch((err) => console.log(err));

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static("public"));

app.set("view engine", "ejs");


app.get("/", (req, res) => {
    res.render("index");
});


app.get("/login", (req, res) => {
    res.render("login");
});

app.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.send("Email not found!");
        }

        if (user.password !== password) {
            return res.send("Wrong Password!");
        }

        res.redirect("/dashboard");

    } catch (err) {
        console.log(err);
        res.send("Login Failed!");
    }
});


app.get("/register", (req, res) => {
    res.render("register");
});

app.post("/register", async (req, res) => {
    try {
        const user = new User({
            name: req.body.name,
            email: req.body.email,
            password: req.body.password
        });

        await user.save();

        res.send("Registration Successful!");
    } catch (err) {
        console.log(err);
        res.send(err.message);
    }
});


app.get("/dashboard", (req, res) => {
    res.render("dashboard");
});


app.get("/feedback", (req, res) => {
    res.render("feedback");
});

// Save Feedback
app.post("/feedback", async (req, res) => {
    try {

        const feedback = new Feedback({
            customerName: req.body.customerName,
            dishName: req.body.dishName,
            category: req.body.category,
            price: req.body.price,
            email: req.body.email,
            rating: req.body.rating,
            review: req.body.review
        });

        await feedback.save();

        res.send("Feedback Submitted Successfully!");

    } catch (err) {
        console.log(err);
        res.send("Failed to Submit Feedback");
    }
});


app.get("/view-feedback", async (req, res) => {
    try {
        const feedbacks = await Feedback.find();
        res.render("view-feedback", { feedbacks });
    } catch (err) {
        console.log(err);
        res.send("Error Loading Feedback");
    }
});


app.get("/edit-feedback/:id", async (req, res) => {
    try {
        const feedback = await Feedback.findById(req.params.id);
        res.render("edit-feedback", { feedback });
    } catch (err) {
        console.log(err);
        res.send("Error");
    }
});

app.post("/edit-feedback/:id", async (req, res) => {
    try {

        await Feedback.findByIdAndUpdate(req.params.id, {
            customerName: req.body.customerName,
            dishName: req.body.dishName,
            category: req.body.category,
            price: req.body.price,
            email: req.body.email,
            rating: req.body.rating,
            review: req.body.review
        });

        res.redirect("/view-feedback");

    } catch (err) {
        console.log(err);
        res.send("Update Failed");
    }
});


app.get("/delete-feedback/:id", async (req, res) => {
    try {
        await Feedback.findByIdAndDelete(req.params.id);
        res.redirect("/view-feedback");
    } catch (err) {
        console.log(err);
        res.send("Delete Failed");
    }
});


app.get("/test", (req, res) => {
    res.send("Test Route Working");
});


app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});