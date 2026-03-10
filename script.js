// 1. FECHA DE INICIO (Ajusta el año, mes -1, y día)
// Enero es 0, Febrero es 1, etc.
const startDate = new Date(2026, 1, 1); 

function updateTimer() {
    const now = new Date();
    const diff = now - startDate;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / 1000 / 60) % 60);
    document.getElementById("timer").innerText = `Llevamos ${days} días, ${hours} h y ${mins} m amándonos`;
}
setInterval(updateTimer, 1000);

// 2. LAS 40 FRASES PARA MARIA
const phrases = [
    "Eres mi pensamiento favorito. ❤️", "La doctora más linda del mundo.", "Amo tu forma de ver la vida.",
    "Eres mi lugar seguro, Maria.", "Todo es más bonito si estás conmigo.", "Gracias por existir.",
    "Amo cada detalle de ti.", "Eres el mejor regalo de mi vida.", "Mi corazón late por ti. 🫀",
    "Eres increíble, nunca lo olvides.", "Tu felicidad es la mía.", "Te amo más que ayer.",
    "Eres la persona más especial.", "Me encantas por completo.", "Tu sonrisa ilumina mi día.",
    "Eres mi motivación diaria.", "Amo nuestras risas juntos.", "Eres mi mejor capítulo. 📚",
    "Contigo el mundo es mejor.", "Eres mi doctora favorita.", "No te cambio por nada.",
    "Eres pura magia, Maria.", "Te elegiría mil veces más.", "Amo tu inteligencia.",
    "Eres mi sueño hecho realidad.", "Tu amor me hace bien.", "Eres única y especial.",
    "Gracias por hacerme tan feliz.", "Amo todo de ti.", "Eres mi persona favorita.",
    "Juntos somos el mejor equipo.", "Eres mi sol en días nublados.", "Te admiro muchísimo.",
    "Eres la dueña de mi corazón.", "Eres mi inspiración.", "No puedo dejar de pensarte.",
    "Eres lo mejor de mis días.", "Te amo de aquí al infinito.", "Eres mi razón de sonreír.",
    "¡Eres perfecta para mí! ❤️"
];

function changePhrase() {
    const p = document.getElementById("phrase");
    const random = phrases[Math.floor(Math.random() * phrases.length)];
    p.style.opacity = 0;
    setTimeout(() => {
        p.innerText = random;
        p.style.opacity = 1;
    }, 300);
}

// 3. FUNCIONES DE LOS LIBROS
function openBook(title, message) {
    document.getElementById("modal-title").innerText = title;
    document.getElementById("modal-text").innerText = message;
    document.getElementById("book-modal").style.display = "block";
    
    // Lanzar corazones extra al abrir
    for(let i=0; i<10; i++) setTimeout(createHeart, i * 150);
}

function closeBook() {
    document.getElementById("book-modal").style.display = "none";
}

// 4. CORAZONES FLOTANTES
function createHeart() {
    const container = document.getElementById("hearts-container");
    const heart = document.createElement("div");
    heart.innerHTML = "❤️";
    heart.style.position = "fixed";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.top = "100vh";
    heart.style.fontSize = Math.random() * 20 + 10 + "px";
    heart.style.opacity = Math.random();
    heart.style.zIndex = "0";
    heart.style.transition = "transform 5s linear, opacity 5s";
    
    container.appendChild(heart);

    setTimeout(() => {
        heart.style.transform = "translateY(-110vh)";
        heart.style.opacity = 0;
    }, 100);

    setTimeout(() => { heart.remove(); }, 6000);
}
setInterval(createHeart, 600);

// Cerrar modal al hacer clic fuera
window.onclick = function(e) {
    if (e.target == document.getElementById("book-modal")) closeBook();
}