const botaoPython = document.getElementById("python")
const infoPython = document.getElementById("infoPython");

botaoPython.addEventListener ("click",()=>{
    if (infoPython.style.display === "none") {
        infoPython.style.display = "block";
    } else{
        infoPython.style.display = "none"
    }
});

const botaoHtml = document.getElementById("html");
const infoHTML = document.getElementById("infohtml");

botaoHtml.addEventListener("click", () => {
    if (infohtml.style.display === "none" || infoHTML.style.display === "") {
        infohtml.style.display = "block";
    } else {
        infohtml.style.display = "none";
    }
});

const botaocss = document.getElementById("css");
const infocss = document.getElementById("infocss");

botaocss.addEventListener("click", () => {
    if (infocss.style.display === "none" || infocss.style.display === "") {
        infocss.style.display = "block";
    } else {
        infocss.style.display = "none";
    }
});

const botaojs = document.getElementById("js");
const infojs = document.getElementById("infojs");

botaojs.addEventListener("click", () => {
    if (infojs.style.display === "none" || infojs.style.display === "") {
        infojs.style.display = "block";
    } else {
        infojs.style.display = "none";
    }
});

const github = document.getElementById("github");
const whatsapp = document.getElementById('whatsapp');

github.addEventListener("click", ()=> {
    window.open('https://github.com/MatheusHenriqueSilvaDosReis')
});

whatsapp.addEventListener("click", () => {
    window.open('https://wa.me/5519997932204')
})