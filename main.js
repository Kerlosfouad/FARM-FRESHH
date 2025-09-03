let toggle = document.querySelector(".toggle");
let nav = document.querySelector(".menu");
let close = document.querySelector(".toggle-close");

toggle.addEventListener("click", function(e){
    e.preventDefault(); 
    nav.classList.add("active");  
});

close.addEventListener("click", function(e){
    e.preventDefault(); 
    nav.classList.remove("active");
});
