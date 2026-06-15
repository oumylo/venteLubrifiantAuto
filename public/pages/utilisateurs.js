import { sidebar } from "../components/sidebar.js";

export function utilisateursPage() {
    const user = JSON.parse(sessionStorage.getItem("user"));
    return `
    <div class="container">
        ${sidebar(user)}
        <main class="content">
            <header>
                <h1>Utilisateurs</h1>
                <p>Gestion des utilisateurs</p>
            </header>
            <div class="page-body">
                <p>Page en construction...</p>
            </div>
        </main>
    </div>
    `;
}