// Se ejecuta al cuando apenas se cargue el DOM, llamando la función principal main()
import { toggleForms, loginUser, registerUser, abrirModal, cerrarModal } from "./listeners.js";
import { getUsuario, setUsuario, logout } from "./auth.js";
import { renderTareas } from "./render.js";


async function main() {
    const page = document.body.dataset.page;
    // const usuarioStorage = sessionStorage.getItem("usuario");
    // const usuario = usuarioStorage ? JSON.parse(usuarioStorage) : null;
    const usuario = getUsuario();

    if (page === "login") {
        loginUser();
        toggleForms();
        registerUser();
        return;
    }
    if (!usuario) {
        if (page !== "login") {
            window.location.href = "index.html";
        }
        return;
    }
    if (page === "menu") {
        if (usuario.is_admin != false) {
            alert("No tiene permisos para esta página")
            window.location.href = "../pages/dashboard.html";
        } else {
            renderTareas();
            abrirModal();
            cerrarModal();
            // mainMenu.style.display = "block";
        }
    }
    if (page === "dashboard") {
        if (usuario.is_admin != true) {
            alert("No tiene permisos para esta página")
            window.location.href = "../pages/menu.html";
        } else {
            mainDashboard.style.display = "block";
        }
    }
}
document.addEventListener("DOMContentLoaded", main);