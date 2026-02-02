// Este documento escucha los eventos del DOM
import { loginForm, registerForm, title, toggleText, toggleForm, toggleTextLink, emailLogin, passwordLogin, btnCerrarSesion, nameRegister, emailRegister, passwordRegister, openModal, modal } from "./elements.js"
import { setUsuario, logout } from "./auth.js";
import { serviceLoginUser, serviceRegisterUser } from "../services/serviceUsuario.js";
import { serviceMisTareas } from "../services/serviceTareas.js";

// Esta función cambia entre formularios para evitar un archivo de más
export function toggleForms() {
    toggleForm.addEventListener("click", async (e) => {
        loginForm.classList.toggle("hidden");
        registerForm.classList.toggle("hidden");
        if (loginForm.classList.contains("hidden")) {
            title.textContent = "Crear Cuenta";
            toggleText.textContent = "¿Ya tienes cuenta?";
            toggleTextLink.textContent = "Inicia sesión"
        } else {
            title.textContent = "Iniciar Sesión";
            toggleText.textContent = "¿No tienes cuenta?";
            toggleTextLink.textContent = "Regístrate"
        }
    })
}

export async function loginUser() {
    const form = loginForm;
    if (!form) return;

    form.addEventListener("submit", async (e) => {
        e.preventDefault();
        const loginEmail = emailLogin.value;
        const LoginPassword = passwordLogin.value;
        try {
            const usuario = await serviceLoginUser(loginEmail, LoginPassword);
            setUsuario(usuario)
            // sessionStorage.setItem("usuario", JSON.stringify(usuario));

            window.location.href =
                usuario.is_admin === true ? "pages/dashboard.html" : "pages/menu.html";
        } catch (error) {
            alert(error.message || "Usuario o contraseña incorrectos");
        }
    });
}



export async function registerUser() {
    if (!registerForm) return;

    registerForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const registerName = nameRegister.value;
        const registerEmail = emailRegister.value;
        const registerPassword = passwordRegister.value;
        try {
            const registarUsuario = await serviceRegisterUser(registerName, registerEmail, registerPassword);

            alert("Usuario registrado con exito")
            console.log(registarUsuario)

        } catch (error) {
            alert(error.message);
        }
    });
}

export async function misTareas() {
    const tareas = await serviceMisTareas();
}

// Modal functions
export function abrirModal() {
    openModal.addEventListener("click", () => {
        modal.classList.add('active');
    });
}

export function cerrarModal() {
    document.getElementById('taskModal').classList.remove('active');
    document.getElementById('taskForm').reset();
}


if (btnCerrarSesion) {
    btnCerrarSesion.addEventListener("click", () => {
        logout();
    });
}
