
import express from "express";
import bodyParser from "body-parser";
import axios from "axios";
import path from "path";

const app = express();
const port = 3000;
const API_URL = "http://localhost:4000";

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));
app.set("view engine", "ejs");
app.set("views", path.join(process.cwd(), "views"));

// Home Page
app.get("/", async (req, res) => {
    try {
        const response = await axios.get(`${API_URL}/posts`);
        res.render("index", { posts: response.data });
    } catch (err) {
        res.status(500).send("Error fetching posts");
    }
});

// Modify Page
app.get("/modify/:id", async (req, res) => {
    try {
        const response = await axios.get(`${API_URL}/posts/${req.params.id}`);
        res.render("modify", { post: response.data });
    } catch (err) {
        res.status(500).send("Error fetching post");
    }
});

// Add Post
app.post("/posts", async (req, res) => {
    try {
        await axios.post(`${API_URL}/posts`, req.body);
        res.redirect("/");
    } catch (err) {
        res.status(500).send("Error creating post");
    }
});

// Update Post
app.post("/posts/:id/update", async (req, res) => {
    try {
        await axios.patch(`${API_URL}/posts/${req.params.id}`, req.body);
        res.redirect("/");
    } catch (err) {
        res.status(500).send("Error updating post");
    }
});

// Delete Post
app.post("/posts/:id/delete", async (req, res) => {
    try {
        await axios.delete(`${API_URL}/posts/${req.params.id}`);
        res.redirect("/");
    } catch (err) {
        res.status(500).send("Error deleting post");
    }
});

app.listen(port, () => {
    console.log(`Web server running on port ${port}`);
});
