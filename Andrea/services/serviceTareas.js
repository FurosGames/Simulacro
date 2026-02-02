import { getUsuario } from "../js/auth.js";
const url = "http://localhost:3000/"

export async function serviceMisTareas() {

    const usuario = getUsuario();
    try {
        const response = await fetch(`${url}tareas?id=${usuario.id}`);
        if (!response.ok) {
            throw new Error("Error de servidor");
        }
        const tareas = await response.json();

        if (!tareas || tareas.length === 0) {
            throw new Error("No hay tareas registradas");
        }
        return tareas
    } catch (error) {
        console.error(error);
        throw error;
    }
}