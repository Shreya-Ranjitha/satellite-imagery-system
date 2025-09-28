const express = require('express');
const Task = require('../../models/Task');
const auth = require('../../middleware/auth');
const router = express.Router();

// Tasks list page
router.get('/', auth, async (req, res) => {
    try {
        const tasks = await Task.find().populate('Assigned_To', 'Name Email Role').sort({ createdAt: -1 });
        res.render('tasks/index', { 
            tasks,
            user: req.user,
            title: 'Tasks Management',
            currentPage: 'tasks'
        });
    } catch (error) {
        console.error('Error fetching tasks:', error);
        res.status(500).render('error', { 
            message: 'Failed to load tasks',
            error: error.message 
        });
    }
});

// Individual task view
router.get('/:id', auth, async (req, res) => {
    try {
        const task = await Task.findById(req.params.id).populate('Assigned_To', 'Name Email Role');
        if (!task) {
            return res.status(404).render('error', { 
                message: 'Task not found' 
            });
        }
        res.render('tasks/detail', { 
            task,
            user: req.user,
            title: `Task: ${task.T_ID}`,
            currentPage: 'tasks'
        });
    } catch (error) {
        console.error('Error fetching task:', error);
        res.status(500).render('error', { 
            message: 'Failed to load task',
            error: error.message 
        });
    }
});

// Create task form
router.get('/create', auth, async (req, res) => {
    try {
        // Get users for assignment dropdown
        const User = require('../../models/User'); // Adjust path as needed
        const users = await User.find().select('Name Email Role');
        res.render('tasks/create', {
            users,
            user: req.user,
            title: 'Create New Task',
            currentPage: 'tasks'
        });
    } catch (error) {
        res.status(500).render('error', { 
            message: 'Failed to load create form',
            error: error.message 
        });
    }
});

module.exports = router;