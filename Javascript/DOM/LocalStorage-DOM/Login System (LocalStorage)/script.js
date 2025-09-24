const username = document.getElementById('username');
const password = document.getElementById('password');
const loginBtn = document.getElementById('btn');
const signupBtn = document.getElementById('signup-btn');
const msg = document.getElementById('msg');

// Initially hide the message
msg.style.display = 'none';

signupBtn.addEventListener('click', () => {
    const user = username.value.trim();
    const pass = password.value.trim();
    if (user && pass) {
        localStorage.setItem('username', user);
        localStorage.setItem('password', pass);
        msg.textContent = 'Signup successful!';
        msg.style.display = 'block';
        msg.style.backgroundColor = '#28a745';
        // Clear inputs
        username.value = '';
        password.value = '';
    } else {
        msg.textContent = 'Please enter username and password';
        msg.style.display = 'block';
        msg.style.backgroundColor = '#f44336';
    }
});

loginBtn.addEventListener('click', () => {
    const user = username.value.trim();
    const pass = password.value.trim();
    const storedUser = localStorage.getItem('username');
    const storedPass = localStorage.getItem('password');
    if (user === storedUser && pass === storedPass) {
        msg.textContent = 'Login successful!';
        msg.style.display = 'block';
        msg.style.backgroundColor = '#28a745';
        // Clear inputs
        username.value = '';
        password.value = '';
    } else {
        msg.textContent = 'Invalid username or password';
        msg.style.display = 'block';
        msg.style.backgroundColor = '#f44336';
    }
});
