import { prisma } from "../config/db.js";

export const createTask = async (req, res) => {
  try {
    const task = await prisma.task.create({
      data: {
        title: req.body.title,
        description: req.body.description,
        status: req.body.status,
        createdBy: req.user.id
      }
    });

    res.status(201).json({
      message: "Task created successfully",
      task
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

export const getAllTasks = async (req, res) => {
  try {
    const tasks = await prisma.task.findMany({
      where: {
        createdBy: req.user.id
      },
      include: {
        creator: {
          select: {
            id: true,
            name: true,
            email: true,
            createdAt: true
          }
        }
      }
    });

    res.json(tasks);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

export const getTaskById = async (req, res) => {
  try {
    const id = Number(req.params.id);

    const task = await prisma.task.findFirst({
      where: {
        id,
        createdBy: req.user.id
      },
      include: {
        creator: {
          select: {
            id: true,
            name: true,
            email: true,
            createdAt: true
          }
        }
      }
    });

    if (!task) {
      return res.status(404).json({
        message: "Task not found"
      });
    }

    res.json(task);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

export const updateTask = async (req, res) => {
  try {
    const id = Number(req.params.id);

    const existingTask = await prisma.task.findFirst({
      where: {
        id,
        createdBy: req.user.id
      }
    });

    if (!existingTask) {
      return res.status(404).json({
        message: "Task not found"
      });
    }

    const task = await prisma.task.update({
      where: {
        id
      },
      data: req.body
    });

    res.json({
      message: "Task updated successfully",
      task
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

export const deleteTask = async (req, res) => {
  try {
    const id = Number(req.params.id);

    const existingTask = await prisma.task.findFirst({
      where: {
        id,
        createdBy: req.user.id
      }
    });

    if (!existingTask) {
      return res.status(404).json({
        message: "Task not found"
      });
    }

    await prisma.task.delete({
      where: {
        id
      }
    });

    res.json({
      message: "Task deleted successfully"
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};