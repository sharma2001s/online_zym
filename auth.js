// auth.js

// Password Show Hide

function togglePassword(id){

  let input =
  document.getElementById(id);

  if(input.type === "password"){

    input.type = "text";

  }
  else{

    input.type = "password";

  }

}

// Login Validation

document.getElementById("loginForm")
.addEventListener("submit", function(e){

  e.preventDefault();

  let email =
  document.getElementById("loginEmail").value;

  let password =
  document.getElementById("loginPassword").value;

  if(email === "" || password === ""){

    document.getElementById("loginMessage")
    .innerHTML = "Please fill all fields ❌";

    return;
  }

  document.getElementById("loginMessage")
  .innerHTML = "Login Successful ✅";

});

// Signup Validation

document.getElementById("signupForm")
.addEventListener("submit", function(e){

  e.preventDefault();

  let name =
  document.getElementById("signupName").value;

  let email =
  document.getElementById("signupEmail").value;

  let password =
  document.getElementById("signupPassword").value;

  if(name === "" || email === "" || password === ""){

    document.getElementById("signupMessage")
    .innerHTML = "Please fill all fields ❌";

    return;
  }

  if(password.length < 6){

    document.getElementById("signupMessage")
    .innerHTML =
    "Password must be at least 6 characters ❌";

    return;
  }

  document.getElementById("signupMessage")
  .innerHTML = "Signup Successful ✅";

});