document.getElementById('Login').addEventListener('submit', function(event) {
    event.preventDefault();  // Prevent the default form submission behavior
    
    // Get the entered username and password
    var username = document.getElementById('username').value;
    var password = document.getElementById('password').value;
  
    // Perform a simple login check (replace this with your actual login logic)
    if (username === 'rait@gmail.com' && password === '123456') {
      // If login is successful, redirect to the second page
      window.location.href = 'project1.html';
    } else {
      alert('Invalid credentials. Please try again.');
    }
  });