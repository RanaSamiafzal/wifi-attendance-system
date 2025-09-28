/* The commented code you provided is a JavaScript form validation script. It listens for the submit
event on a form with the id 'ValidationForm'. When the form is submitted, it prevents the default
form submission behavior, retrieves the values of the username and email input fields, and performs
validation checks on them. */

let valid = false ;

document.getElementById('ValidationForm').addEventListener('submit',function(e){

    e.preventDefault();
    

    let username = document.querySelector('#username').value.trim()
    let email = document.querySelector('#email').value.trim()
    let msg = document.querySelector('#msg');
    let btn = document.querySelector('#submit-btn')

  // check username
  if (username === "" || username.length < 3) {
    msg.textContent = "❌ Please enter a valid username (at least 3 characters)";
    msg.style.color = "red";
    return;
}

// check email
if (!isProfessionalEmail(email)) {
    msg.textContent = "❌ Please enter a valid professional email";
    msg.style.color = "red";
    return;
}

// if everything is valid
msg.textContent = "✅ Form submitted successfully!";
msg.style.color = "green";


})


function isProfessionalEmail(email) {
    if (!email.includes("@")) return false;
  
    let parts = email.split("@");
    if (parts.length !== 2) return false;
  
    let username = parts[0];
    let domain = parts[1].toLowerCase();
  
    // must not be empty
    if (!username || !domain) return false;
  
    // must contain a dot in domain
    if (!domain.includes(".")) return false;
  
    // reject free domains
    let freeDomains = ["gmail.com", "yahoo.com", "hotmail.com", "outlook.com"];
    if (freeDomains.includes(domain)) return false;
  
    return true;
  }

  





