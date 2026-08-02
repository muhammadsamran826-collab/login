const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", function(e){

    e.preventDefault();


    // Jo username aur password tum set karna chaho yahan likho

    let correctUsername = "samran";
    let correctPassword = "12345";


    // User ki input value

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;


    let error = document.getElementById("error");


    // Check Login

    if(username === correctUsername && password === correctPassword){

        error.style.color = "lightgreen";
        error.innerHTML = "Login Successful...";


        setTimeout(function(){

            window.location.href = "welcome.html";

        },1000);


    }

    else{

        error.style.color = "red";
        error.innerHTML = "Wrong Username or Password!";

    }


});