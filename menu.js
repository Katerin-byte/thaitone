document.addEventListener("DOMContentLoaded", function () {

    const items = document.querySelectorAll(".menu-item");

    function abrir(item) {
        item.querySelector(".submenu").classList.add("mostrar");
        item.querySelector(".submenu-toggle").setAttribute("aria-expanded", "true");
    }

    function cerrar(item) {
        item.querySelector(".submenu").classList.remove("mostrar");
        item.querySelector(".submenu-toggle").setAttribute("aria-expanded", "false");
    }

    items.forEach(function (item) {

        item.querySelector(".submenu-toggle").addEventListener("click", function () {
            abrir(item);
        });

        item.addEventListener("mouseover", function () {
            abrir(item);
        });

        item.addEventListener("mouseout", function (e) {
            if (!item.contains(e.relatedTarget)) {
                cerrar(item);
            }
        });

    });

});