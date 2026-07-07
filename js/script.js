        const showcase = document.querySelector(".showcase img");

        const observer = new IntersectionObserver((entries) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    showcase.style.opacity = "1";

                    showcase.style.transform = "translateY(0px) scale(1)";

                    showcase.style.filter = "blur(0px)";

                }

            });

        }, {
            threshold: 0.25
        });

        observer.observe(showcase);
        /* COLLECTION CARDS */

        const cards = document.querySelectorAll(".collection-card");

        const cardObserver = new IntersectionObserver((entries) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                }

            });

        }, {
            threshold: 0.15
        });

        cards.forEach(card => {

            cardObserver.observe(card);

        });

        /* ==========================================
            PAGE LOADER
========================================== */

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    setTimeout(() => {

        loader.classList.add("loader-hide");

    }, 2800);

});

/* ==========================================
        CURSOR GLOW
========================================== */

const glow = document.getElementById("cursor-glow");

document.addEventListener("mousemove",(e)=>{

glow.style.left=e.clientX+"px";

glow.style.top=e.clientY+"px";

});

/* ==========================================
        SCROLL REVEAL
========================================== */

const reveals=document.querySelectorAll(".reveal");

function revealSections(){

reveals.forEach(section=>{

const top=section.getBoundingClientRect().top;

const windowHeight=window.innerHeight;

if(top<windowHeight-120){

section.classList.add("active");

}

});

}

window.addEventListener("scroll",revealSections);

revealSections();

/* ==========================================
        NAVBAR SCROLL
========================================== */

const navbar=document.querySelector("nav");

window.addEventListener("scroll",()=>{

if(window.scrollY>80){

navbar.classList.add("scrolled");

}else{

navbar.classList.remove("scrolled");

}

});