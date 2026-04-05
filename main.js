const slides = document.querySelectorAll('.slide');
let currentSlide = 0;

function nextSlide() {
    slides[currentSlide].classList.remove('active');
    currentSlide = (currentSlide + 1) % slides.length;
    slides[currentSlide].classList.add('active');
}

setInterval(nextSlide, 5000);

function almashtir(evt, planId) {
    var i, burgut, moshina;
    burgut = document.getElementsByClassName("burgut");
    for (i = 0; i < burgut.length; i++) {
        burgut[i].classList.remove("active");
    }
    moshina = document.getElementsByClassName("moshina");
    for (i = 0; i < moshina.length; i++) {
        moshina[i].classList.remove("active");
    }
    document.getElementById(planId).classList.add("active");
    evt.currentTarget.classList.add("active");
}

const stars = document.querySelectorAll('.baho-ikona');
const ratingValueSpan = document.getElementById('rating-value');

let currentRating = 1;

stars.forEach(star => {
    star.addEventListener('mouseover', function () {
        tozalashHover();
        const qiymat = this.getAttribute('data-value');
        yoritishHover(qiymat);
    });

    star.addEventListener('mouseout', function () {
        tozalashHover();
        yoritishTanlangan(currentRating);
    });

    star.addEventListener('click', function () {
        currentRating = this.getAttribute('data-value');
        yoritishTanlangan(currentRating);
        matnniYangilash(currentRating);
    });
});

function tozalashHover() {
    stars.forEach(star => {
        star.classList.remove('ustiga-keldi');
    });
}

function yoritishHover(value) {
    for (let i = 0; i < value; i++) {
        stars[i].classList.add('ustiga-keldi');
    }
}

function yoritishTanlangan(value) {
    stars.forEach(star => {
        star.classList.remove('tanlandi');
    });
    for (let i = 0; i < value; i++) {
        stars[i].classList.add('tanlandi');
    }
}

function matnniYangilash(value) {
    ratingValueSpan.textContent = `${parseFloat(value).toFixed(1)}`;
}

yoritishTanlangan(currentRating);
matnniYangilash(currentRating);