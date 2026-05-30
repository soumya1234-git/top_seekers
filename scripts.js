let header = document.querySelector('header');
window.addEventListener('scroll', () => {
    header.classList.toggle('active',window.scrollY > 0);
});
document.addEventListener("DOMContentLoaded", function () {

    const yearElement = document.getElementById("year");
    if(yearElement){
        yearElement.textContent = new Date().getFullYear();
    }

    const subscribeBtn = document.querySelector(".footer-newsletter button");

    if(subscribeBtn){
        subscribeBtn.addEventListener("click", function() {
            let email = document.querySelector(".footer-newsletter input").value;

        if(email) {
            alert("Thank you for subscribing!");
        } else {
            alert("Please enter a valid email.");
        }
    });
    }
});

const menuIcon = document.querySelector('#menu-icon');
const navbar = document.querySelector('.navbar');

menuIcon.addEventListener('click', () => {
    navbar.classList.toggle('open');
});
