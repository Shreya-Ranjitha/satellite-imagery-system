// public/js/auth.js
document.addEventListener('DOMContentLoaded', function() {
    console.log('Auth.js loaded on page:', window.location.pathname);

    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');

    if (loginForm) loginForm.addEventListener('submit', handleLogin);
    if (registerForm) registerForm.addEventListener('submit', handleRegister);

    checkAuth();
});

// Check if user is already logged in
async function checkAuth() {
    try {
        const response = await fetch('/api/auth/me', {
            method: 'GET',
            credentials: 'include'
        });

        if (response.ok) {
            const data = await response.json();
            console.log('Authenticated user:', data.user);

            // Redirect to dashboard if on login/register page
            if (['/login', '/register'].includes(window.location.pathname)) {
                window.location.href = '/dashboard';
            }
        } else {
            console.log('User not authenticated');
            const protectedPages = ['/dashboard', '/tasks', '/satellites', '/reports'];
            if (protectedPages.includes(window.location.pathname)) {
                window.location.href = '/login';
            }
        }
    } catch (error) {
        console.error('Auth check failed:', error);
    }
}

// LOGIN
async function handleLogin(e) {
    e.preventDefault();
    const btn = e.target.querySelector('button[type="submit"]');
    const originalText = btn.textContent;
    btn.textContent = 'Logging in...';
    btn.disabled = true;

    try {
        const formData = new FormData(e.target);
        const loginData = {
            Email: formData.get('Email'),
            Password: formData.get('Password')
        };

        const response = await fetch('/api/auth/login', {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            credentials: 'include',
            body: JSON.stringify(loginData)
        });

        const data = await response.json();
        console.log('Login response:', response.status, data);

        if (response.ok) {
            showAlert('Login successful! Redirecting...', 'success');
            setTimeout(() => window.location.href = '/dashboard', 800);
        } else {
            showAlert(data.message || 'Login failed', 'error');
        }
    } catch (error) {
        console.error('Login error:', error);
        showAlert('Network error. Please try again.', 'error');
    } finally {
        btn.textContent = originalText;
        btn.disabled = false;
    }
}

// REGISTER
async function handleRegister(e) {
    e.preventDefault();
    const btn = e.target.querySelector('button[type="submit"]');
    const originalText = btn.textContent;
    btn.textContent = 'Creating account...';
    btn.disabled = true;

    try {
        const formData = new FormData(e.target);
        const registerData = {
            Name: formData.get('Name'),
            Email: formData.get('Email'),
            Password: formData.get('Password'),
            Role: formData.get('Role'),
            Organisation: formData.get('Organisation')
        };

        // Simple validations
        if (!registerData.Name || !registerData.Email || !registerData.Password || !registerData.Role || !registerData.Organisation) {
            showAlert('Please fill all fields', 'error');
            return;
        }

        if (registerData.Password.length < 6) {
            showAlert('Password must be at least 6 characters', 'error');
            return;
        }

        if (!isValidEmail(registerData.Email)) {
            showAlert('Invalid email address', 'error');
            return;
        }

        const response = await fetch('/api/auth/register', {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            credentials: 'include',
            body: JSON.stringify(registerData)
        });

        const data = await response.json();
        console.log('Register response:', response.status, data);

        if (response.ok) {
            showAlert('Registration successful! Redirecting...', 'success');
            setTimeout(() => window.location.href = '/dashboard', 800);
        } else {
            showAlert(data.message || 'Registration failed', 'error');
        }
    } catch (error) {
        console.error('Registration error:', error);
        showAlert('Network error. Please try again.', 'error');
    } finally {
        btn.textContent = originalText;
        btn.disabled = false;
    }
}

// Utility: Email validation
function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Show alert messages
function showAlert(message, type) {
    const container = document.getElementById('alert-container');
    if (!container) return alert(message);

    const div = document.createElement('div');
    div.className = `alert alert-${type}`;
    div.textContent = message;
    container.innerHTML = '';
    container.appendChild(div);

    setTimeout(() => div.remove(), 5000);
}

// LOGOUT
async function logout() {
    try {
        await fetch('/api/auth/logout', { method: 'POST', credentials: 'include' });
    } catch (error) {
        console.error('Logout failed:', error);
    } finally {
        window.location.href = '/login';
    }
}

// Make logout global
window.logout = logout;
