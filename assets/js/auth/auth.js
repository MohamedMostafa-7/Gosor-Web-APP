
// Icons 
document.querySelectorAll(".toggle-password").forEach((eye) => {
    eye.addEventListener("click", () => {
        const inputId = eye.getAttribute("data-target");
        const input = document.getElementById(inputId);

        if (input.type === "password") {
            input.type = "text";
            eye.innerHTML = `<i class="fa-regular fa-eye-slash"></i>`;
        } else {
            input.type = "password";
            eye.innerHTML = `<i class="fa-regular fa-eye"></i>`;
        }
    });
});


// ======== إدارة الصفحات ========
function showRegister() {
    document.getElementById("registerPage").classList.remove("hiddenForm");
    document.getElementById("loginPage").classList.add("hiddenForm");
}

function showLogin() {
    document.getElementById("registerPage").classList.add("hiddenForm");
    document.getElementById("loginPage").classList.remove("hiddenForm");
}


function showPageTasks() {
    window.location.href = "/tasks/tasks.html";
    notyf.success("Home page should appear here");
}

// Verify Data Entered
function validateFields(fields) {
    if (!userName.value || !emailRegister.value || !passwordRegister.value || !confirmPassword.value) {
        notyf.error("اكمل ادخال باقى الحقول");
        return false; // ضيف return false
    }

    if (passwordRegister.value !== confirmPassword.value) {
        notyf.error("كلمات المرور غير متطابقة");
        return false; // ضيف return false
    }

    if (passwordRegister.value.length < 8) {
        notyf.error("كلمة المرور يجب ان تكون 8 احرف على الاقل");
        return false; // ضيف return false
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailRegister.value)) {
        notyf.error("ادخل بريد الكترونى صحيح");
        return false; // ضيف return false
    }

    return true; // لو كل حاجة تمام
}

function handleServerErrors(data) {
    if (data.errors) {
        // معالجة أخطاء التحقق
        if (data.errors.email) {
            const emailError = Array.isArray(data.errors.email)
                ? data.errors.email[0]
                : data.errors.email;
            notyf.error(`Email error: ${emailError}`);
        } else if (data.errors.password) {
            const passwordError = Array.isArray(data.errors.password)
                ? data.errors.password[0]
                : data.errors.password;
            notyf.error(`Password error: ${passwordError}`);
        } else if (data.errors.name) {
            const nameError = Array.isArray(data.errors.name)
                ? data.errors.name[0]
                : data.errors.name;
            notyf.error(`Name error: ${nameError}`);
        } else {
            // عرض أول خطأ متاح
            const firstErrorKey = Object.keys(data.errors)[0];
            const firstError = data.errors[firstErrorKey];
            const errorMessage = Array.isArray(firstError) ? firstError[0] : firstError;
            notyf.error(`خطأ: ${errorMessage}`);
        }
    } else if (data.message) {
        notyf.error(data.message);
    } else {
        notyf.error("Failed to register, please try again.");
    }
}


// ========== Register Form ==========
// Notification Library 

const notyf = new Notyf({
    position: {
        x: 'right',
        y: 'top',
        dismissible: true
    }
});  // لازم ييجي بعد الـ script بتاع المكتبة


async function handleRegister(e) {
    e.preventDefault();

    const userName = document.getElementById("userName");
    const emailRegister = document.getElementById("emailRegister");
    const passwordRegister = document.getElementById("passwordRegister");
    const confirmPassword = document.getElementById("confirmPassword");

    const registerObj = {
        name: userName.value.trim(),
        email: emailRegister.value.trim(),
        password: passwordRegister.value.trim(),
        password_confirmation: confirmPassword.value.trim()
    };

    // Validate fields - لو فشل، متكملش
    if (!validateFields(registerObj)) {
        return;
    }

    try {
        let res = await fetch("https://api.gosorsolutions.com/api/register", {
            method: "POST",
            headers: {
                "Accept": "application/json",
                "Content-Type": "application/json"
            },
            body: JSON.stringify(registerObj)
        });

        let data = await res.json();
        console.log("Response status:", res.status);
        console.log("Response data:", data);

        if (res.ok) {
            notyf.success("تم التسجيل بنجاح");
            if (data.data?.token) {
                Cookies.set("token", data.data.token, { expires: 7 });
                localStorage.setItem("token", data.data.token);
            }
            showLogin(); // هنا هيحول للـ Login
        } else {
            handleServerErrors(data); // هنا بس
        }

    } catch (err) {
        notyf.error("Network Error. Please try again.");
        console.error("Error:", err);
    }
}

// غير Event Listener لـ submit
document.getElementById("registerForm").addEventListener("submit", handleRegister);
// ========== Register Form ==========


// ========== Login Form ==========
async function handleLogin(e) {
    e.preventDefault();
    const emailLogin = document.getElementById("emailLogin");
    const passwordLogin = document.getElementById("passwordLogin");

    const loginObj = {
        email: emailLogin.value.trim(),
        password: passwordLogin.value.trim()
    };

    // Verify Data Entered
    if (!loginObj.email || !loginObj.password) {
        notyf.error("اكمل ادخال باقى الحقول");
        return;
    }

    // Validate Email Format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(loginObj.email)) {
        notyf.error("ادخل بريد الكترونى صحيح");
        return;
    }

    try {
        let res = await fetch("https://api.gosorsolutions.com/api/login", {
            method: "POST",
            headers: {
                "Accept": "application/json",
                "Content-Type": "application/json"
            },
            body: JSON.stringify(loginObj)
        });

        let data = await res.json();
        console.log("Response status:", res.status);
        console.log("Response data:", data);

        if (res.ok) {
            notyf.success("تم تسجيل الدخول بنجاح");
            if (data.data?.token) {
                Cookies.set("token", data.data.token, { expires: 7 });

                // delay بسيط قبل التحويل عشان المستخدم يشوف الـ success message
                setTimeout(() => {
                    showPageTasks();
                }, 500);
            }
        } else {
            // استخدم نفس function الـ error handling
            handleServerErrors(data);
        }
    } catch (err) {
        notyf.error("Network Error. Please try again.");
        console.error("Error:", err);
    }
}

document.getElementById("loginForm").addEventListener("submit", handleLogin);