// Dashboard JavaScript
let currentUser = null;

document.addEventListener('DOMContentLoaded', function() {
    checkAuthentication();
});

async function checkAuthentication() {
    try {
        const response = await fetch('/api/auth/me');
        if (response.ok) {
            const data = await response.json();
            currentUser = data.user;
            displayUserInfo(data.user);
        } else {
            window.location.href = '/login';
        }
    } catch (error) {
        window.location.href = '/login';
    }
}

function displayUserInfo(user) {
    const userInfo = document.getElementById('userInfo');
    userInfo.innerHTML = `
        <h3>Welcome, ${user.Name}</h3>
        <p><strong>ID:</strong> ${user.User_ID} | <strong>Role:</strong> ${user.Role} | <strong>Organisation:</strong> ${user.Organisation}</p>
        <button onclick="logout()" class="logout-btn">Logout</button>
    `;
}

async function logout() {
    try {
        await fetch('/api/auth/logout', { method: 'POST' });
        window.location.href = '/login';
    } catch (error) {
        console.error('Logout error:', error);
    }
}

function showSection(sectionName) {
    // Hide all sections
    const sections = ['tasks', 'satellites', 'reports', 'images', 'requests'];
    sections.forEach(section => {
        const element = document.getElementById(`${section}-section`);
        if (element) element.style.display = 'none';
    });
    
    // Show selected section
    const selectedSection = document.getElementById(`${sectionName}-section`);
    if (selectedSection) {
        selectedSection.style.display = 'block';
        
        // Load data for the section
        if (sectionName === 'tasks') {
            loadTasks();
        } else if (sectionName === 'satellites') {
            loadSatellites();
        }
    }
}

// Task Management Functions
function showCreateTaskForm() {
    document.getElementById('create-task-form').style.display = 'block';
}

function hideCreateTaskForm() {
    document.getElementById('create-task-form').style.display = 'none';
    document.getElementById('taskForm').reset();
}

async function loadTasks() {
    try {
        const response = await fetch('/api/tasks');
        if (response.ok) {
            const tasks = await response.json();
            displayTasks(tasks);
        } else {
            showAlert('Failed to load tasks', 'error');
        }
    } catch (error) {
        showAlert('Network error loading tasks', 'error');
    }
}

function displayTasks(tasks) {
    const tbody = document.getElementById('tasksTableBody');
    
    if (tasks.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" style="text-align: center;">No tasks found</td></tr>';
        return;
    }
    
    tbody.innerHTML = tasks.map(task => `
        <tr>
            <td>${task.T_ID}</td>
            <td><span style="text-transform: capitalize;">${task.Type}</span></td>
            <td><span class="status-${task.Status}">${task.Status.replace('-', ' ')}</span></td>
            <td>${task.Description}</td>
            <td>${task.Assigned_To ? task.Assigned_To.Name : 'Unassigned'}</td>
            <td>${new Date(task.createdAt).toLocaleDateString()}</td>
            <td>
                <button onclick="updateTaskStatus('${task._id}', 'completed')" class="btn" style="padding: 5px 10px; width: auto; font-size: 12px;">Complete</button>
                <button onclick="deleteTask('${task._id}')" class="btn btn-danger" style="padding: 5px 10px; width: auto; font-size: 12px; margin-left: 5px;">Delete</button>
            </td>
        </tr>
    `).join('');
}

// Handle task form submission
document.addEventListener('DOMContentLoaded', function() {
    const taskForm = document.getElementById('taskForm');
    if (taskForm) {
        taskForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const formData = new FormData(e.target);
            const taskData = {
                Type: formData.get('Type'),
                Description: formData.get('Description')
            };
            
            try {
                const response = await fetch('/api/tasks', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(taskData)
                });
                
                if (response.ok) {
                    showAlert('Task created successfully!', 'success');
                    hideCreateTaskForm();
                    loadTasks();
                } else {
                    const data = await response.json();
                    showAlert(data.message || 'Failed to create task', 'error');
                }
            } catch (error) {
                showAlert('Network error creating task', 'error');
            }
        });
    }
});

async function updateTaskStatus(taskId, status) {
    try {
        const response = await fetch(`/api/tasks/${taskId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ Status: status })
        });
        
        if (response.ok) {
            showAlert('Task updated successfully!', 'success');
            loadTasks();
        } else {
            showAlert('Failed to update task', 'error');
        }
    } catch (error) {
        showAlert('Network error updating task', 'error');
    }
}

async function deleteTask(taskId) {
    if (confirm('Are you sure you want to delete this task?')) {
        try {
            const response = await fetch(`/api/tasks/${taskId}`, {
                method: 'DELETE'
            });
            
            if (response.ok) {
                showAlert('Task deleted successfully!', 'success');
                loadTasks();
            } else {
                showAlert('Failed to delete task', 'error');
            }
        } catch (error) {
            showAlert('Network error deleting task', 'error');
        }
    }
}

// Satellite Management Functions
function showCreateSatelliteForm() {
    document.getElementById('create-satellite-form').style.display = 'block';
}

function hideCreateSatelliteForm() {
    document.getElementById('create-satellite-form').style.display = 'none';
    document.getElementById('satelliteForm').reset();
}

async function loadSatellites() {
    try {
        const response = await fetch('/api/satellites');
        if (response.ok) {
            const satellites = await response.json();
            displaySatellites(satellites);
        } else {
            showAlert('Failed to load satellites', 'error');
        }
    } catch (error) {
        showAlert('Network error loading satellites', 'error');
    }
}

function displaySatellites(satellites) {
    const tbody = document.getElementById('satellitesTableBody');
    
    if (satellites.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" style="text-align: center;">No satellites found</td></tr>';
        return;
    }
    
    tbody.innerHTML = satellites.map(satellite => `
        <tr>
            <td>${satellite.S_ID}</td>
            <td>${satellite.S_Name}</td>
            <td><span style="text-transform: capitalize;">${satellite.Type}</span></td>
            <td>${satellite.Operator}</td>
            <td>${satellite.Resolution}m</td>
            <td>
                <button onclick="deleteSatellite('${satellite._id}')" class="btn btn-danger" style="padding: 5px 10px; width: auto; font-size: 12px;">Delete</button>
            </td>
        </tr>
    `).join('');
}

async function deleteSatellite(satelliteId) {
    if (confirm('Are you sure you want to delete this satellite?')) {
        try {
            const response = await fetch(`/api/satellites/${satelliteId}`, {
                method: 'DELETE'
            });
            
            if (response.ok) {
                showAlert('Satellite deleted successfully!', 'success');
                loadSatellites();
            } else {
                showAlert('Failed to delete satellite', 'error');
            }
        } catch (error) {
            showAlert('Network error deleting satellite', 'error');
        }
    }
}

function showAlert(message, type) {
    const alertContainer = document.getElementById('alert-container');
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type}`;
    alertDiv.textContent = message;
    
    alertContainer.innerHTML = '';
    alertContainer.appendChild(alertDiv);
    
    setTimeout(() => {
        alertDiv.remove();
    }, 5000);
}


// Handle satellite form submission
document.addEventListener('DOMContentLoaded', function() {
    const satelliteForm = document.getElementById('satelliteForm');
    if (satelliteForm) {
        satelliteForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const formData = new FormData(e.target);
            const satelliteData = {
                S_Name: formData.get('S_Name'),
                Type: formData.get('Type'),
                Operator: formData.get('Operator'),
                Resolution: parseFloat(formData.get('Resolution'))
            };
            
            try {
                const response = await fetch('/api/satellites', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(satelliteData)
                });
                
                if (response.ok) {
                    showAlert('Satellite added successfully!', 'success');
                    hideCreateSatelliteForm();
                    loadSatellites();
                } else {
                    const data = await response.json();
                    showAlert(data.message || 'Failed to add satellite', 'error');
                }
            } catch (error) {
                showAlert('Network error adding satellite', 'error');
            }
        });
    }
});
function initializeDashboard() {
    // Add smooth scrolling to sections
    document.querySelectorAll('.dashboard-card .btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const section = this.onclick.toString().match(/'([^']+)'/)[1];
            const targetSection = document.getElementById(`${section}-section`);
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
    
    // Add keyboard shortcuts
    document.addEventListener('keydown', function(e) {
        if (e.altKey) {
            switch(e.key) {
                case '1':
                    e.preventDefault();
                    showSection('tasks');
                    break;
                case '2':
                    e.preventDefault();
                    showSection('satellites');
                    break;
                case '3':
                    e.preventDefault();
                    showSection('reports');
                    break;
                case '4':
                    e.preventDefault();
                    showSection('images');
                    break;
                case '5':
                    e.preventDefault();
                    showSection('requests');
                    break;
            }
        }
    });
}

// Enhanced error handling
function handleApiError(error, customMessage = 'An error occurred') {
    console.error('API Error:', error);
    
    let message = customMessage;
    if (error.response) {
        // Server responded with error status
        message = error.response.data?.message || `Server error: ${error.response.status}`;
    } else if (error.request) {
        // Network error
        message = 'Network error. Please check your connection.';
    }
    
    showAlert(message, 'error');
}

// Data refresh functionality
function setupAutoRefresh() {
    // Refresh data every 30 seconds if user is active
    let refreshInterval;
    let isUserActive = true;
    
    function refreshCurrentSection() {
        if (!isUserActive) return;
        
        const visibleSection = document.querySelector('[id$="-section"]:not([style*="display: none"])');
        if (visibleSection) {
            const sectionName = visibleSection.id.replace('-section', '');
            if (sectionName === 'tasks') {
                loadTasks();
            } else if (sectionName === 'satellites') {
                loadSatellites();
            }
        }
    }
    
    // Track user activity
    ['mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart'].forEach(event => {
        document.addEventListener(event, () => {
            isUserActive = true;
        });
    });
    
    // Set user as inactive after 5 minutes
    setInterval(() => {
        isUserActive = false;
    }, 5 * 60 * 1000);
    
    // Start auto-refresh
    refreshInterval = setInterval(refreshCurrentSection, 30000);
    
    // Clear interval on page unload
    window.addEventListener('beforeunload', () => {
        clearInterval(refreshInterval);
    });
}

// Initialize enhanced functionality when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeDashboard();
    setupAutoRefresh();
});