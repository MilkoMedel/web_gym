document.addEventListener("DOMContentLoaded", () => {
    const loginForm = document.querySelector(".form_main");
    const usernameInput = document.getElementById("username");
    const passwordInput = document.getElementById("password");

    loginForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const username = usernameInput.value.trim();
        const password = passwordInput.value.trim();

        if (!username || !password) {
        alert("Por favor, completa todos los campos.");
        return;
        }

        // Obtener usuarios guardados
        const users = JSON.parse(localStorage.getItem("users")) || [];

        const user = users.find(
        (u) => u.email === username || u.username === username
        );

        if (user && user.password === password) {
        alert(`Bienvenido, ${user.nombre}!`);
        localStorage.setItem("loggedUser", JSON.stringify(user));
        window.location.href = "cliente/reservas.html"; // Redirigir a otra página si tienes una
        } else {
        alert("Usuario o contraseña incorrectos.");
        }
    });
});
