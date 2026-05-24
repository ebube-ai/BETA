const sections = document.querySelectorAll(".section");

const startBtn = document.getElementById("startBtn");

const nextBtns = document.querySelectorAll(".next-btn");

const questionBtn = document.getElementById("questionBtn");

const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

const questionSection = document.getElementById("questionSection");

const yesPage = document.getElementById("yesPage");

const goBackBtn = document.getElementById("goBackBtn");

const music = document.getElementById("bgMusic");

/* ================= IMPORTANT ================= */

let currentSection = 0;

let yesCount = 0;

/* ================= START BUTTON ================= */

startBtn.addEventListener("click", () => {

    music.play();

    sections[currentSection].classList.add("hidden");

    currentSection++;

    sections[currentSection].classList.remove("hidden");

});

/* ================= NEXT BUTTONS ================= */

nextBtns.forEach((btn) => {

    btn.addEventListener("click", () => {

        sections[currentSection].classList.add("hidden");

        currentSection++;

        sections[currentSection].classList.remove("hidden");

    });

});

/* ================= QUESTION BUTTON ================= */

questionBtn.addEventListener("click", () => {

    sections[currentSection].classList.add("hidden");

    questionSection.classList.remove("hidden");

});

/* ================= YES BUTTON ================= */

yesBtn.addEventListener("click", () => {

    yesCount++;

    questionSection.classList.add("hidden");

    yesPage.classList.remove("hidden");

    const title = document.querySelector(".success-title");

    const text = document.querySelector(".success-text");

    /* FIRST YES */

    if (yesCount === 1) {

        title.innerHTML = "WELL THAT WAS EASY 😭💖";

        text.innerHTML =
            "You really said yes that fast huh...";

        goBackBtn.style.display = "inline-block";

        goBackBtn.textContent = "Go Back";

        /* REMOVE CONTINUE IF EXISTS */

        const existingContinue =
            document.getElementById("continueBtn");

        if (existingContinue) {
            existingContinue.remove();
        }
    }

    /* SECOND YES */

    else if (yesCount >= 2) {

        title.innerHTML =
            "Yeah... I thought so 😏💖";

        text.innerHTML =
            ".";

        goBackBtn.style.display = "none";

        let continueBtn =
            document.getElementById("continueBtn");

        if (!continueBtn) {

            continueBtn =
                document.createElement("button");

            continueBtn.id = "continueBtn";

            continueBtn.className = "main-btn";

            continueBtn.textContent =
                "Continue 💖";

            document.querySelector(".success-card")
                .appendChild(continueBtn);

            continueBtn.addEventListener("click", () => {

                yesPage.classList.add("hidden");

                document.getElementById("finalPage")
                    .classList.remove("hidden");

            });

        }

    }

    createConfetti();

});

/* ================= GO BACK ================= */

goBackBtn.addEventListener("click", () => {

    yesPage.classList.add("hidden");

    questionSection.classList.remove("hidden");

});

/* ================= RUNAWAY NO BUTTON ================= */

noBtn.addEventListener("mouseover", () => {

    const x = Math.random() * 300 - 150;

    const y = Math.random() * 200 - 100;

    noBtn.style.transform =
        `translate(${x}px, ${y}px)`;

});

/* ================= FLOATING HEARTS ================= */

const heartsContainer =
    document.querySelector(".hearts-container");

function createHeart() {

    const heart = document.createElement("div");

    heart.classList.add("heart");

    heart.innerHTML = "💖";

    heart.style.left =
        Math.random() * 100 + "vw";

    heart.style.fontSize =
        Math.random() * 20 + 10 + "px";

    heart.style.animationDuration =
        Math.random() * 5 + 5 + "s";

    heartsContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 10000);
}

setInterval(createHeart, 400);

/* ================= CONFETTI ================= */

function createConfetti() {

    for (let i = 0; i < 120; i++) {

        const confetti =
            document.createElement("div");

        confetti.innerHTML = "💖";

        confetti.style.position = "fixed";

        confetti.style.left =
            Math.random() * 100 + "vw";

        confetti.style.top = "-20px";

        confetti.style.fontSize =
            Math.random() * 20 + 10 + "px";

        confetti.style.zIndex = "999";

        confetti.style.animation =
            `floatUp ${Math.random() * 3 + 2}s linear forwards`;

        document.body.appendChild(confetti);

        setTimeout(() => {
            confetti.remove();
        }, 5000);
    }
}

/* ================= IMAGE UPLOAD ================= */

document.getElementById("imageInput")
.addEventListener("change", function (e) {

    const file = e.target.files[0];

    if (file) {

        const reader = new FileReader();

        reader.onload = function () {

            document.getElementById("finalImage")
                .src = reader.result;

        };

        reader.readAsDataURL(file);

    }

});