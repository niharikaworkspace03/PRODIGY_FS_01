/* =========================================
   SECURE AUTH FRONTEND JAVASCRIPT
   ========================================= */

const API_URL = "http://localhost:5000/api/auth";


/* =========================================
   SHOW MESSAGE
   ========================================= */

function showMessage(message, type = "error") {

    const messageBox = document.getElementById("message");

    if (!messageBox) {
        return;
    }

    messageBox.textContent = message;

    messageBox.className = "message " + type;

}


/* =========================================
   REGISTER
   ========================================= */

const registerForm = document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;

        if (!name || !email || !password) {

            showMessage(
                "Please fill in all fields.",
                "error"
            );

            return;
        }

        try {

            const response = await fetch(
                `${API_URL}/register`,
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({
                        name,
                        email,
                        password
                    })
                }
            );


            const data = await response.json();


            if (!response.ok) {

                showMessage(
                    data.message || "Registration failed.",
                    "error"
                );

                return;
            }


            showMessage(
                "Account created successfully! Redirecting...",
                "success"
            );


            setTimeout(() => {

                window.location.href = "login.html";

            }, 1500);


        } catch (error) {

            console.error("Registration Error:", error);

            showMessage(
                "Could not connect to the backend. Make sure the server is running.",
                "error"
            );

        }

    });

}


/* =========================================
   LOGIN
   ========================================= */

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", async function (event) {

        event.preventDefault();


        const email =
            document.getElementById("email").value.trim();

        const password =
            document.getElementById("password").value;


        if (!email || !password) {

            showMessage(
                "Please enter your email and password.",
                "error"
            );

            return;
        }


        try {

            const response = await fetch(
                `${API_URL}/login`,
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({
                        email,
                        password
                    })
                }
            );


            const data = await response.json();


            if (!response.ok) {

                showMessage(
                    data.message || "Invalid email or password.",
                    "error"
                );

                return;
            }


            /* Save JWT */

            if (data.token) {

                localStorage.setItem(
                    "token",
                    data.token
                );

            }


            /* Save user information */

            if (data.user) {

                localStorage.setItem(
                    "user",
                    JSON.stringify(data.user)
                );

            } else {

                localStorage.setItem(
                    "user",
                    JSON.stringify({
                        name: data.name || "User",
                        email: email
                    })
                );

            }


            showMessage(
                "Login successful! Opening dashboard...",
                "success"
            );


            setTimeout(() => {

                window.location.href = "dashboard.html";

            }, 1000);


        } catch (error) {

            console.error("Login Error:", error);

            showMessage(
                "Could not connect to the backend. Make sure the server is running.",
                "error"
            );

        }

    });

}


/* =========================================
   DASHBOARD
   ========================================= */

const userNameElement =
    document.getElementById("userName");


if (userNameElement) {

    const token =
        localStorage.getItem("token");

    const savedUser =
        localStorage.getItem("user");


    /* User is not logged in */

    if (!token) {

        window.location.href = "login.html";

    }


    /* Display user's name */

    if (savedUser) {

        try {

            const user =
                JSON.parse(savedUser);


            userNameElement.textContent =
                user.name || "User";


        } catch (error) {

            console.error(
                "User data error:",
                error
            );

            userNameElement.textContent =
                "User";
        }

    }

}


/* =========================================
   LOGOUT
   ========================================= */

const logoutBtn =
    document.getElementById("logoutBtn");


if (logoutBtn) {

    logoutBtn.addEventListener("click", function () {

        localStorage.removeItem("token");

        localStorage.removeItem("user");

        window.location.href =
            "login.html";

    });

}