document.addEventListener("DOMContentLoaded", () => {
    const form = document.querySelector(".form");

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const emailInput = document.getElementById("email");
        const email = emailInput.value.trim();

        if (!email) {
        alert("Por favor, ingresa tu correo electrónico.");
        return;
        }

        const users = JSON.parse(localStorage.getItem("users")) || [];
        const user = users.find((u) => u.email === email);

        if (!user) {
        alert("No existe una cuenta con ese correo.");
        return;
        }

        // Simulación de envío
        alert(
        `Se ha enviado un correo de recuperación a ${email}.\n(Simulado en localStorage)`
        );
    });
});
