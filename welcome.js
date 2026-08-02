let button = document.getElementById("magicBtn");

let music = document.getElementById("music");


button.addEventListener("click", function(){


    // Music Play

    music.play();



    // Add animation effect

    document.body.classList.add("active");



    // Button text change

    button.innerHTML = "Magic Started ✨";



    // Create floating circles

    for(let i = 0; i < 40; i++){


        let circle = document.createElement("span");


        circle.className = "circle";


        circle.style.left = Math.random() * 100 + "%";

        circle.style.animationDuration =
        (Math.random()*3 + 2) + "s";


        document.body.appendChild(circle);


    }


});