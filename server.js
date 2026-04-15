const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let todos = [];


app.get("/todos", (req, res) => {
    console.log("request --recived");
    res.send(todos);
});
app.post("/todos", (req, res) => {
    console.log(req.body);

    const { text } = req.body;

    if (!text) {
        return res.status(400).json({ error: "text is required" });
    }

    todos.push(text);
    res.status(201).json({ message: "todo added successfully" });
});
app.delete("/todos/:index", (req, res) => {
    const index = req.params.index;
    if (index < 0 || index >= todos.length) {
        return res.status(400).json({ error: "index is out of bounds" });
    }
    todos.splice(index, 1);
    res.status(200).json({ message: "todo deleted successfully" });
});
app.listen(5000, () => {
    console.log("server is running on port 5000");
});
