
document.addEventListener("DOMContentLoaded", function () {

    const filtros = document.querySelectorAll(".filtro");
    const tarjetas = document.querySelectorAll(".tarjeta-receta");

    function filtrarRecetas(sabor) {

        tarjetas.forEach(function (tarjeta) {

            const categoria = tarjeta.dataset.sabor;

            if (categoria === sabor) {
                tarjeta.hidden = false;
            } else {
                tarjeta.hidden = true;
            }

        });

    }

    filtros.forEach(function (boton) {

        boton.addEventListener("click", function () {

            const saborSeleccionado = boton.dataset.filtro;

            filtros.forEach(function (filtro) {
                filtro.classList.remove("activo");
            });

            boton.classList.add("activo");

            filtrarRecetas(saborSeleccionado);

        });

    });

    filtrarRecetas("picante");

    const filtroDelEnlace = location.hash.replace("#", "");
    const botonInicial = document.querySelector(`.filtro[data-filtro="${filtroDelEnlace}"]`);

        if (botonInicial) {
        botonInicial.click();
    }
});