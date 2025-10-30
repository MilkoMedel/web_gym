document.addEventListener("DOMContentLoaded", () => {
    const user = JSON.parse(localStorage.getItem("loggedUser"));
    const form = document.getElementById("reservaForm");
    const mensaje = document.getElementById("mensaje");
    const listaReservas = document.getElementById("listaReservas");
    const logoutBtn = document.getElementById("logout");

    if (!user) {
        alert("Debes iniciar sesión primero.");
        // Desde cliente/ -> subir un nivel para apuntar al index en la raíz
        window.location.href = "../index.html";
        return;
    }


    // Mostrar reservas previas
    mostrarReservas();

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const servicio = document.getElementById("servicio").value;
        const fecha = document.getElementById("fecha").value;
        const hora = document.getElementById("hora").value;

        if (!servicio || !fecha || !hora) {
        mensaje.textContent = "Por favor completa todos los campos.";
        mensaje.style.color = "yellow";
        return;
        }

        const reservas = JSON.parse(localStorage.getItem("reservas")) || [];

        const nuevaReserva = {
        usuario: user.email,
        servicio,
        fecha,
        hora,
        id: Date.now()
        };

        reservas.push(nuevaReserva);
        localStorage.setItem("reservas", JSON.stringify(reservas));

        mensaje.textContent = "✅ Reserva confirmada con éxito.";
        mensaje.style.color = "#00ffb3";

        form.reset();
        mostrarReservas();
    });

    function mostrarReservas() {
        const reservas = JSON.parse(localStorage.getItem("reservas")) || [];
        const misReservas = reservas.filter((r) => r.usuario === user.email);
        listaReservas.innerHTML = "";

        if (misReservas.length === 0) {
        listaReservas.innerHTML = "<li>No tienes reservas aún.</li>";
        return;
        }

        misReservas.forEach((r) => {
        const li = document.createElement("li");
        li.textContent = `${r.servicio} - ${r.fecha} a las ${r.hora}`;
        listaReservas.appendChild(li);
        });
    }

    logoutBtn.addEventListener("click", () => {
        localStorage.removeItem("loggedUser");
        // Redirigir al index en la raíz
        window.location.href = "../index.html";
    });
});
