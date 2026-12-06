const btnLeft = document.querySelector(".btn-left"),
      btnRight = document.querySelector(".btn-right"),
      slider = document.querySelector("#slider"),
      sliderSection = document.querySelectorAll(".slider-section");


btnLeft.addEventListener("click", moveToRight);   // "<" → plato anterior
btnRight.addEventListener("click", moveToLeft);   // ">" → plato siguiente

let temporizador = setInterval(moveToLeft, 6000);

let operacion = 0,
    counter = 0,
    widthImg = 100/sliderSection.length;


function moveToLeft() {
    if (counter >= sliderSection.length - 1) {
        counter = 0;
        operacion = 0;
        slider.style.transform = `translate(-${operacion}%)`;
        slider.style.transition = "none";
        return;
    }
    counter++;

    operacion = operacion + widthImg;
    slider.style.transform = `translate(-${operacion}%)`;
    slider.style.transition = "all ease .6s";
}

function moveToRight() {
    counter--;
    if (counter < 0) {
        counter = sliderSection.length - 1;
        operacion = widthImg * (sliderSection.length - 1);
        slider.style.transform = `translate(-${operacion}%)`;
        slider.style.transition = "none";
        return;
    }         
    operacion = operacion - widthImg;
    slider.style.transform = `translate(-${operacion}%)`;
    slider.style.transition = "all ease .6s";
}

function detener() {
    clearInterval(temporizador);
}

function iniciar() {
    detener();
    temporizador = setInterval(moveToLeft, 6000);
}

const contenedor = document.querySelector(".container-carousel");

contenedor.addEventListener("mouseover", detener);
contenedor.addEventListener("mouseout", iniciar);



