
document.addEventListener("DOMContentLoaded", function () {

    const saludo = document.getElementById("saludo");
    if (!saludo) return;

    const idioma = document.documentElement.lang;
    const hora = new Date().getHours();

    const mensajes = {
        es: {
            manana: "¡Buenos días! Bienvenido a la gastronomía tailandesa.",
            tarde: "¡Buenas tardes! Descubre los sabores de Tailandia.",
            noche: "¡Buenas noches! Explora nuestra gastronomía tailandesa."
        },

        en: {
            manana: "Good morning! Welcome to Thai gastronomy.",
            tarde: "Good afternoon! Discover the flavors of Thailand.",
            noche: "Good evening! Explore our Thai gastronomy."
        }
    };

    let momento;

    if (hora >= 5 && hora < 12) {
        momento = "manana";

    } else if (hora >= 12 && hora < 18) {
        momento = "tarde";

    } else {
        momento = "noche";
    }

    saludo.textContent = (mensajes[idioma] || mensajes.es)[momento];

});
