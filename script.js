// let users = []; // Array to store registered users

// document.getElementById('registerForm').addEventListener('submit', function(event) {
//     event.preventDefault();

//     let username = document.getElementById('username').value;
//     let email = document.getElementById('email').value;
//     let password = document.getElementById('password').value;
//     let confirmPassword = document.getElementById('confirmPassword').value;

//     if (password !== confirmPassword) {
//         alert('Passwords do not match');
//         return;
//     }

//     // Store user details in the users array
//     let user = {
//         username: username,
//         email: email,
//         password: password
//     };
//     users.push(user); // Add user to the array

//     console.log('User registered:', user);
//     alert('Registration successful!');
// });

// // Handle login form submission
// document.getElementById('loginForm').addEventListener('submit', function(event) {
//     event.preventDefault();

//     let loginEmail = document.getElementById('loginEmail').value;
//     let loginPassword = document.getElementById('loginPassword').value;

//     // Check if the email and password match any registered user
//     let foundUser = users.find(user => user.email === loginEmail && user.password === loginPassword);

//     if (foundUser) {
//         alert('Login successful!');
//         // Redirect to the recipe randomizer page
//         window.location.href = 'recipe-randomizer.html'; // Update with the actual path of your Recipe Randomizer page
//     } else {
//         alert('Invalid email or password');
//     }
// });

// // Toggle between registration and login forms
// document.getElementById('toggleFormLink').addEventListener('click', function() {
//     const registerForm = document.getElementById('registerForm');
//     const loginForm = document.getElementById('loginForm');
//     const formTitle = document.getElementById('formTitle');
//     const button = document.querySelector('button');

//     if (registerForm.style.display === 'none') {
//         // Show registration form
//         registerForm.style.display = 'block';
//         loginForm.style.display = 'none';
//         formTitle.innerText = 'User Registration';
//         button.innerText = 'Register';
//         this.innerText = 'Login here';
//     } else {
//         // Show login form
//         registerForm.style.display = 'none';
//         loginForm.style.display = 'block';
//         formTitle.innerText = 'User Login';
//         button.innerText = 'Login';
//         this.innerText = 'Register here';
//     }
// });


document.addEventListener('DOMContentLoaded', function () {
    const registerForm = document.getElementById('registerForm');
    const loginForm = document.getElementById('loginForm');
    const formTitle = document.getElementById('formTitle');
    const toggleFormLink = document.getElementById('toggleFormLink');
    const toggleFormText = document.getElementById('toggleFormText');

    // Toggle between registration and login forms
    toggleFormLink.addEventListener('click', function (e) {
        e.preventDefault();

        if (registerForm.style.display === 'none') {
            // Show registration form
            registerForm.style.display = 'block';
            loginForm.style.display = 'none';
            formTitle.textContent = 'User Registration';
            toggleFormLink.textContent = 'Login here';
            toggleFormText.textContent = "Already have an account? ";
            toggleFormText.appendChild(toggleFormLink);
        } else {
            // Show login form
            registerForm.style.display = 'none';
            loginForm.style.display = 'block';
            formTitle.textContent = 'User Login';
            toggleFormLink.textContent = 'Register here';
            toggleFormText.textContent = "Don't have an account? ";
            toggleFormText.appendChild(toggleFormLink);
        }
    });

    // Registration form submission handler
    registerForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const username = document.getElementById('username').value;
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirmPassword').value;

        if (password !== confirmPassword) {
            alert('Passwords do not match');
            return;
        }

        // Send registration data to the server (implement backend API)
        fetch('http://localhost:3000/api/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, email, password })
        })
        .then(response => response.json())
        .then(data => {
            alert(data.message || 'Registration successful!');
        })
        .catch(error => {
            console.error('Error:', error);
            alert('Registration failed');
        });
    });

    // Login form submission handler
    loginForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;

        // Send login data to the server (implement backend API)
        fetch('http://localhost:3000/api/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        })
        .then(response => response.json())
        .then(data => {
            console.log(data);
            if (data.success) {
                alert('Login successful!');

            
                // Redirect to another page (e.g., Recipe Randomizer)
                window.location.href = 'recipe-randomizer.html'; 
            } else {
                alert(data.message || 'Login failed');
            }
        })
        .catch(error => {
            console.error('Error:', error);
            alert('Login failed');
        });
    });
});


