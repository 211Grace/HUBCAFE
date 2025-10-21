document.addEventListener('DOMContentLoaded', function () {

    // // Welcome button
    document.getElementById("WelcomeBtn").addEventListener("click", function () {
        alert("Welcome to Rewind Hub Café! ☕ Enjoy your stay");
    });
        WelcomeBtn.innerText = "Hi There"
    // back to top button
    let topBtn = document.getElementById("topBtn");
    
    window.onscroll = function () {
        if (this.document.body.scrollTop > 200 || this.document.documentElement.scrollTop > 200) {
            topBtn.style.display = "block";
        } else {
            topBtn.style.display = "none";
        }
    }

    topBtn.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

        topBtn.innerText = "Scroll Up"
    // this section makes the back to top button appear only when the user scrolls down the page
    // It first gets the button element using its ID 
    // When the user scrolls, the function checks how far they have scrolled
    // If the scroll position is more than 200px, it shows the button
    // Otherwise it hides the button again
    

    // Today's special changing daily
    const specials = [
        "Caramel Cappuccino",
        "Hazelnut Cappuccino",
        "Vanilla iced Coffe",
        "Mocha Delight",
        "Espresso Macchiato",
        "Pumpkin Spice Latte",
        "Classic Americano"
    ];
    const today = new Date().getDay();
    function todaysSpecial(){
        document.getElementById("todaysSpecial").textContent = `Todays Special is :${specials[today]}!`;
    };
   todaysSpecial()

    function changeBg() {
       document.getElementById("change-background").style.display = "flex";

           const body = document.body;
    const color1 = document.getElementById("ivory")
    color1.addEventListener("click",()=>{
        body.style.backgroundColor = "#f8f3ed"
    });
    const color2 = document.getElementById("wheat")
    color2.addEventListener("click",()=>{
        body.style.backgroundColor = "#f5deb3"
    });
    const color3 = document.getElementById("taupe")
    color3.addEventListener("click",()=>{
        body.style.backgroundColor = "#d7ccc8"
    });
    const color4 = document.getElementById("sandyBrwn")
    color4.addEventListener("click", ()=>{
        body.style.backgroundColor = "#c8b6a6ff"
    })
    }

    changeBg()

 
});

