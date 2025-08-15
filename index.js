import express from "express";
import bodyParser from "body-parser";

const app = express();
const port = 4000;

app.use(bodyParser.json());

let posts = [
    {
        id: 1,
        title: "The Rise of Decentralised Finance",
        content: "Decentralised finance is an emerging and rapidly evolving field in the blockchain industry.",
        author: "Mia Williams",
        date: new Date()
    }
];

// GET all posts
app.get("/posts", (req, res) => {
    res.json(posts);
});

// GET single post
app.get("/posts/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const post = posts.find(p => p.id === id);
    post ? res.json(post) : res.status(404).json({ message: "Post not found" });
});

// POST new post
app.post("/posts", (req, res) => {
    const newPost = {
        id: posts.length + 1,
        title: req.body.title,
        content: req.body.content,
        author: req.body.author,
        date: new Date()
    };
    posts.push(newPost);
    res.status(201).json(newPost);
});

// PATCH update post
app.patch("/posts/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const post = posts.find(p => p.id === id);
    if (!post) return res.status(404).json({ message: "Post not found" });

    post.title = req.body.title || post.title;
    post.content = req.body.content || post.content;
    post.author = req.body.author || post.author;
    res.json(post);
});

// DELETE post
app.delete("/posts/:id", (req, res) => {
    const id = parseInt(req.params.id);
    posts = posts.filter(p => p.id !== id);
    res.json({ message: "Post deleted" });
});

app.listen(port, () => {
    console.log(`API server running on port ${port}`);
});

