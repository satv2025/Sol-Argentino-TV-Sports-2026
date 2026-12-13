/* Mantiene el acceso a Match Center en el dominio de entrada. */
(() => {
    "use strict";

    const hostname = window.location.hostname.toLowerCase();
    const destination = hostname === "deportes.solargentinotv.com.ar"
        ? "https://matchcenter.deportes.solargentinotv.com.ar/"
        : "https://matchcenter.sports.solargentinotv.com.ar/";

    document.querySelectorAll(".match-center-link").forEach(link => {
        link.href = destination;
    });
})();
