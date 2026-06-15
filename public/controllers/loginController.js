import { navigate } from "../router.js";

export function initLogin() {
    setTimeout(() => {
        const form = document.getElementById("loginForm");
        if (!form) return;

        form.onsubmit = async (e) => {
            e.preventDefault();

            // ✅ loginIdentifier (correspond à l'input dans login.js)
            const input    = document.getElementById("loginIdentifier").value.trim();
            const password = document.getElementById("loginPassword").value;

            if (!input || !password) {
                alert("Champs obligatoires");
                return;
            }

            // ✅ on envoie { login, password } — server.js attend "login"
            const payload = { login: input, password };

            try {
                const res = await fetch("/api/login", {
                    method:  "POST",
                    headers: { "Content-Type": "application/json" },
                    body:    JSON.stringify(payload)
                });

                const data = await res.json();

                if (!data.success) {
                    alert(data.message);
                    return;
                }

                sessionStorage.setItem("user", JSON.stringify(data.user));
                navigate("dashboard");

            } catch (err) {
                alert("Erreur serveur");
            }
        };
    }, 0);
}