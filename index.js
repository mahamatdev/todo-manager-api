import express from "express";

const app = express();

app.use(express.json());

const tasks = [
    {id: 1, title: "Learn node.js", status: "Completed"},
    {id: 2, title: "Going to supermarket", status: "pending"},
    {id: 3, title: "Going to gym", status: "In progress"}
];


app.get("/tasks", (req , res) => {
    res.json(tasks);
})

app.get("/tasks/:id" , (req, res) => {

    const id = Number(req.params.id);
    const task = tasks.find(task => task.id === id);

    if(!task) {
        res.status(404).json({message: "Task not found"})
    }
        res.json(task);
})

app.listen(3000 , () => {
    console.log("the server is running on port 3000")
})