import express from "express";

const app = express();

app.use(express.json());

const tasks = [
    { id: 1, title: "Learn node.js", status: "Completed" },
    { id: 2, title: "Going to supermarket", status: "pending" },
    { id: 3, title: "Going to gym", status: "In progress" }
];


app.get("/tasks", (req, res) => {
    res.json(tasks);
})

app.get("/tasks/:id", (req, res) => {

    const id = Number(req.params.id);
    const task = tasks.find(task => task.id === id);

    if (!task) {
        res.status(404).json({ message: "Task not found" })
    }
    res.json(task);
})


app.post("/tasks", (req, res) => {
    const newTask = {
        id: tasks.length > 0 ? Math.max(...tasks.map(task => task.id)) + 1 : 1,
        title: req.body.title,
        status: req.body.status
    }

    tasks.push(newTask);

    res.status(201).json({
        message: "new task added successfully",
        task: newTask
    })
})



app.patch("/tasks/:id", (req, res) => {
    const id = Number(req.params.id);

    const task = tasks.find(task => task.id === id);

    if (!task) {
        return res.status(404).json({ message: "Task not found" });

    }

    Object.assign(task, req.body);

    res.json({
        message: "Task updated successfully",
        task: task

    });

});



app.put("/tasks/:id", (req, res) => {
    const id = Number(req.params.id);

    const taskIndex = tasks.findIndex(task => task.id === id);

    if (taskIndex === -1) {
        return res.status(404).json({ message: "Task not found" });
    }
    const updatedTask = {
        id: id,
        title: req.body.title,
        status: req.body.status
    }
    tasks[taskIndex] = updatedTask;

    res.status(200).json({
        message: "Task updated successfully",
        task: updatedTask
    });
});



app.delete("/tasks/: id", (req, res) => {
    const id = Number(req.params.id);

    const taskIndex = tasks.findIndex(task => task.id === id);

    if (taskIndex === -1) {
        return res.status(404).json({ message: "Task not found" });

    }

    const deletedTask = tasks.splice(taskIndex, 1);
    res.json({
        message: "Task deleted successfully",
        task: deletedTask[0]

    });
});

app.listen(3000, () => {
    console.log("the server is running on port 3000")
})