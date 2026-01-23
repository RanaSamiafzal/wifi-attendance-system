// GOAL :

// get users information and  store it in local storage  and  on that information perform CRUD operation 



document.getElementById('userForm').addEventListener('submit',function(e){
    e.preventDefault();

    let userName = document.getElementById('username').value;
    let email = document.getElementById('email').value;
    let phoneNumber = document.getElementById('phone').value;
    let message = document.getElementById('message').value;
    
    let user = {
        id: Date.now(),
        username: userName,   // 👈 use consistent lowercase
        email: email,
        phone: phoneNumber,   // 👈 match naming used in render()
        message: message
    }
    
// get old users from localStorage

let users = JSON.parse(localStorage.getItem('users')) || []

// ❓ Why "|| []"? → If LocalStorage is empty (null), we fallback to empty array.


// Handle update instead of add

if(editID){
    users = users.map(u => u.id == editID ? {...user,id: editID } : u  )
    editID = null ; // reset edit mode
}
else {
    users.push(user)
}


// save back to localStorage
localStorage.setItem('users',JSON.stringify(users)) 


// reset the form
e.target.reset();


renderUser(); // show saved users when page loads

})


// now create renderUser function to show the users information directly on screen

function renderUser(){
    let users = JSON.parse(localStorage.getItem('users')) || [];
    let tbody = document.querySelector('#userTable tbody');
    tbody.innerHTML = "";  // clear old rows]


    users.forEach(user => {
        let row = `<tr>
            <td>${user.username}</td>
            <td>${user.email}</td>
            <td>${user.phone}</td>
            <td>${user.message}</td>
            <td>
                <button onclick="editUser(${user.id})">Edit</button>
                <button onclick="deleteUser(${user.id})">Delete</button>
            </td>
        </tr>`;
        // tbody.appendChild(row)
        tbody.innerHTML += row
        
    });
}


// now  create and  add  Edit or delete  function for  update and delete the users from localStorage

function deleteUser(id){
    let users = JSON.parse(localStorage.getItem('users')) || [];
    users = users.filter(u => u.id !== id)  // removing matching users 
    localStorage.setItem('users', JSON.stringify(users));
    renderUser();
}


let editID = null   // track which user is being edited 

function editUser(id){
    let users = JSON.parse(localStorage.getItem('users')) || [];
    let user = users.find(u => u.id === id);

    document.getElementById('username').value = user.username;
    document.getElementById('email').value = user.email;
    document.getElementById('phone').value = user.phone;
    document.getElementById('message').value = user.message;
    
    editID = id;  // mark which user is being edited
}

