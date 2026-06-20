const hiddenElements = document.querySelectorAll(".hidden");

const observer = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
        if(entry.isIntersecting){
            entry.target.classList.add("show");
        }
    });
});

hiddenElements.forEach(el=>observer.observe(el));

const message = `Happy Father’s Day, Pitashri 💙

Thank you for always working so hard for us and for turning our dreams into your own.

I promise that my brother and I will do everything we can to fulfill all your dreams and give you every happiness you deserve and expect from us.

We will make you proud, always. Love you so much, Papa ✨`;

const typingText = document.getElementById("typingText");
let index = 0;

function typeLetter(){
    if(index < message.length){
        typingText.textContent += message.charAt(index);
        index++;
        setTimeout(typeLetter, 20);
    }
}

setTimeout(typeLetter, 1000);

const images = [
    "dad1.jpeg",
    "dad2.jpeg",
    "dad3.jpeg",
    "dad4.jpeg"
];

let slideIndex = 0;
const slideImage = document.getElementById("slideImage");

setInterval(()=>{
    slideIndex = (slideIndex + 1) % images.length;

    slideImage.style.opacity = 0;

    setTimeout(()=>{
        slideImage.src = images[slideIndex];
        slideImage.style.opacity = 1;
    },300);

},3000);