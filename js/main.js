console.log("Web GameZone cargada correctamente");

document.addEventListener("DOMContentLoaded", function() {
    const form = document.getElementById("form-contact");
    const mensajeConfirmacion= document.getElementById("mensaje-confirmacion");

    if(form){
        form.addEventListener("submit", function(event) {
            event.preventDefault();
            mensajeConfirmacion.textContent="¡Gracias por contactarnos!";
            form.reset();
        });
    }
});
function agregarAlCarrito(nombre.precio,imagen){
    let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

    carrito.push({nombre, precio, imagen});

    localStorage.setItem("carrito", JSON.stringify(carrito));

    const aviso = document.createElement("div");
    aviso.className = "aviso-carrito";
    aviso.textContent = `${nombre} ha sido agregado al carrito.`;

    document.body.appendChild(aviso);

    setTimeout(() => {
        aviso.remove();
    }, 2000);

}

document.addEventListener("DOMContentLoaded", function() {
    const carrito = document.getElementById("lista-carrito");

    if(contenedor){
        let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

        if(carrito.length === 0){
            carrito.innerHTML = "<p>Tu carrito está vacío.</p>";
            return;
        }

        carrito.forEach(juego => {
            contenedor.innerHTML += `
                <div class="juego">
                    <img src="${juego.imagen}" alt="${juego.nombre}">
                    <h3>${juego.nombre}</h3>
                    <p>Precio: $${juego.precio}</p>
                </div>
            `;
        });
    }
});

function vaciarCarrito(){
    localStorage.removeItem("carrito");
    alert("El carrito ha sido vaciado.");
    location.reload();
}