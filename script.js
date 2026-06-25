// ==================================================
// 1. ENGINE BACKGROUND DINAMIS (LOVE & MATRIX TEXT)
// ==================================================
const canvas = document.getElementById("heartCanvas");
const ctx = canvas.getContext("2d");

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

// --- SAKELAR BACKGROUND ---
// "love" = Hujan Love (Default)
// "text" = Hujan Teks Matrix (Hanya untuk Foto & Video)
let currentBackgroundType = "love"; 

// --- SETUP DATA HUJAN LOVE ---
let hearts = [];
class Heart {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height - canvas.height;
        this.size = Math.random() * 8 + 5;
        this.speedY = Math.random() * 1.5 + 0.5;
        this.speedX = Math.sin(Math.random() * 2) * 0.5;
        this.opacity = Math.random() * 0.5 + 0.2;
    }
    update() {
        this.y += this.speedY;
        this.x += this.speedX;
        if (this.y > canvas.height) {
            this.y = -20;
            this.x = Math.random() * canvas.width;
        }
    }
    draw() {
        ctx.save();
        ctx.globalAlpha = this.opacity;
        ctx.fillStyle = "#ffb6c1";
        ctx.beginPath();
        ctx.moveTo(this.x, this.y + this.size / 4);
        ctx.quadraticCurveTo(this.x, this.y, this.x + this.size / 2, this.y);
        ctx.quadraticCurveTo(this.x + this.size, this.y, this.x + this.size, this.y + this.size / 4);
        ctx.quadraticCurveTo(this.x + this.size, this.y + (this.size * 3) / 4, this.x + this.size / 2, this.y + this.size);
        ctx.quadraticCurveTo(this.x, this.y + (this.size * 3) / 4, this.x, this.y + this.size / 4);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
    }
}
function initHearts() {
    hearts = [];
    for (let i = 0; i < 45; i++) { hearts.push(new Heart()); }
}
initHearts();

// --- SETUP DATA HUJAN TEKS MATRIX (DIPERBAIKI) ---
const words = ["Happy Birthday"];
const fontSize = 20;
const columns = Math.floor(canvas.width / 20);
const rainDrops = [];

// PERBAIKAN: Posisi awal diatur dekat dengan batas atas layar agar langsung muncul tanpa delay lama
for (let x = 0; x < columns; x++) {
    rainDrops[x] = Math.random() * -150; 
}

function drawHearts() {
    ctx.clearRect(0, 0, canvas.width, canvas.height); 
    hearts.forEach((heart) => { heart.update(); heart.draw(); });
}

function drawMatrixRain() {
    // 1. Bersihkan canvas dengan kepekatan trail (0.15) agar bayangan teks memudar secara halus
    ctx.fillStyle = "rgba(1, 1, 1, 0.1)"; 
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // 2. Setting ukuran dan tipe font
    ctx.font = "bold " + fontSize + "px 'Poppins', sans-serif";

    for (let i = 0; i < rainDrops.length; i++) {
        const randomWord = words[Math.floor(Math.random() * words.length)];
        
        // 3. MODIFIKASI KECERAHAN: Teks dibuat lebih redup dan tidak terlalu terang
        if (Math.random() > 0.98) {
            ctx.fillStyle = "rgba(255, 255, 255, 0.3)"; // Kilatan putih dibuat sangat samar (transparansi 40%)
        } else {
            ctx.fillStyle = "rgba(255, 182, 193, 0.10)"; // Pink pastel dibuat pudar dan redup (transparansi 35%)
        }

        const xPosition = i * 22; // Jarak antar kolom teks
        const yPosition = rainDrops[i];

        // Gambar teksnya ke atas canvas
        ctx.fillText(randomWord, xPosition, yPosition);

        // 4. Logika Reset ketika teks menyentuh bawah layar
        if (yPosition > canvas.height && Math.random() > 0.95) {
            rainDrops[i] = 0;
        }
        
        // 5. MODIFIKASI KECEPATAN: Angka diturunkan dari 14 menjadi 5 agar jatuhnya lambat dan romantis
        rainDrops[i] += 5; 
    }
}

// --- LOOP ANIMASI UTAMA ---
function animateBackground() {
    if (currentBackgroundType === "love") {
        drawHearts();
    } else if (currentBackgroundType === "text") {
        drawMatrixRain();
    }
    requestAnimationFrame(animateBackground);
}
animateBackground();

// ==================================================
// 2. LOGIKA COUNTDOWN
// ==================================================
const targetDate = new Date("June 26, 2026 00:00:00").getTime();

const countdownInterval = setInterval(function() {
    const now = new Date().getTime();
    const difference = targetDate - now;

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((difference % (1000 * 60)) / 1000);

    document.getElementById("days").innerText = days < 10 ? "0" + days : days;
    document.getElementById("hours").innerText = hours < 10 ? "0" + hours : hours;
    document.getElementById("minutes").innerText = minutes < 10 ? "0" + minutes : minutes;
    document.getElementById("seconds").innerText = seconds < 10 ? "0" + seconds : seconds;

    if (difference <= 0) {
        clearInterval(countdownInterval);
        document.getElementById("days").innerText = "00";
        document.getElementById("hours").innerText = "00";
        document.getElementById("minutes").innerText = "00";
        document.getElementById("seconds").innerText = "00";

        document.getElementById("btn-open-gift").classList.remove("hidden");
    }
}, 1000);


// ==================================================
// 3. ANIMASI MESIN KETIK SURAT (TYPEWRITER EFFECT)
// ==================================================
const titleText = "HAPPY BIRTHDAY AIRELL!!!🤍";
const letterText = `Selamat ulang tahun yang ke-22 yaa! Hari ini mungkin kamu bakal sibuk banget, tapi habis baca ini kamu harus semangat yakk. Aku disini selalu nungguin kamuu.

Makasii ya kamu selalu kasi aku semangat, selalu sharing tentang kehidupan kamu, jadinya aku yang intropet ini bisa rasain dunia luar wkwkwk. Aku bersyukur banget bisa kenal dan sedekat ini sama kamu sampai sekarang, ya walaupun beda pulau.

Di umur yang baru ini, aku doain semoga semua hal baik selalu datang ke hidup kamu. Semoga sehat selalu, panjang umur, dan semua impian atau target kamu bisa tercapai satu per satu.

Kamu harus tetap jadi orang yang kuat, baik, dan lucu kayak yang aku kenal sekarang yaa. Jangan lupa kalau aku bakal selalu ada buat kamu dalam keadaan apa pun.

Mungkin aku bukan tipe orang yang sering ngomong kata-kata romantis, atau bales ucapan kamu waktu kamu bilang "i love you" atau kamu tanya kangen apa ga sama aku, tapi aku udah cukupp ngerasain semua itu walaupun aku ga bilang ke kamuu.

Sorry juga ya, mungkin kadang aku buat kamu ga nyaman sama sikap aku yang tiba-tiba sering berubah, karena jyujyurr kadang aku gabut gatau mau ngapain tapi kamu lagi gaada. Tapi sebisa mungkin aku ga badmood dan paham situasinya. DAN JUGA KURANG-KURANGIN MAEN VALOO NYAA!!. 

Sekali lagi, happy birthday yaa, so proud of youu! Semoga hari ini penuh kebahagiaan dan tahun ini jadi salah satu tahun yang terbaik buat kamu karena ada aku wkwkwk walaupun kita belum ketemu. GOD BLESS YOUU AND SAFE FLIGHT YAA🫶


_Janefer Aryati_`;

let titleIndex = 0;
let letterIndex = 0;
const speed = 40; 

function startTypewriter() {
    const titleContainer = document.getElementById("letter-title");
    const textContainer = document.getElementById("typewriter-text");
    const letterBox = document.querySelector(".letter-box");

    if (titleIndex < titleText.length) {
        titleContainer.innerHTML += titleText.charAt(titleIndex);
        titleIndex++;
        setTimeout(startTypewriter, speed);
    } 
    else if (letterIndex < letterText.length) {
        textContainer.innerHTML += letterText.charAt(letterIndex);
        letterIndex++;
        
        letterBox.scrollTop = letterBox.scrollHeight;
        
        setTimeout(startTypewriter, speed);
    } 
    else {
        document.getElementById("btn-to-memories").classList.remove("hidden");
    }
}


// ==================================================
// 4. NAVIGASI SCREEN & LOGIKA AUDIO (PERBAIKAN SAKELAR)
// ==================================================
function nextScreen(currentId, nextId) {
    const currentScreen = document.getElementById(currentId);
    const nextScreen = document.getElementById(nextId);
    const music = document.getElementById("bg-music");

    if (currentId === 'screen-countdown') {
        music.play().catch(() => console.log("Autoplay ditahan browser"));
    }

    currentScreen.classList.remove("section-active");
    
    setTimeout(() => {
        currentScreen.classList.add("hidden");
        nextScreen.classList.remove("hidden");
        
        void nextScreen.offsetWidth; 
        nextScreen.classList.add("section-active");

        // PERBAIKAN UTAMA: Mengatur pergantian jenis background otomatis berdasarkan screen yang dituju
        if (nextId === 'screen-memories' || nextId === 'screen-video') {
            currentBackgroundType = "text"; // Aktifkan Hujan Teks Matrix di halaman memori & video
        } else {
            currentBackgroundType = "love"; // Kembalikan ke Hujan Love di halaman lainnya
        }

        // JIKA MASUK KE SCREEN SURAT, TRIGGER ANIMASI KETIK
        if (nextId === 'screen-letter') {
            setTimeout(startTypewriter, 500);
        }
    }, 400);

    if (nextId === 'screen-video') {
        music.pause();
    } else if (currentId === 'screen-video') {
        music.play();
        document.getElementById("main-video").pause();
    }
}

function replay() {
    window.location.reload();
}

