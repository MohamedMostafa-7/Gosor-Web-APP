document.querySelectorAll(".toggle-password").forEach((eye) => {
    eye.addEventListener("click", () => {
        const inputId = eye.getAttribute("data-target");
        const input = document.getElementById(password);

        if (input.type === "password") {
            input.type = "text";
            eye.innerHTML = `<i class="fa-regular fa-eye-slash"></i>`;
        } else {
            input.type = "password";
            eye.innerHTML = `<i class="fa-regular fa-eye"></i>`;
        }
    });
});



const loginForm = document.querySelector("#loginForm");

loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    // التحقق من الحقول الفارغة
    if (!email || !password) {
        alert("يرجى ملء جميع الحقول");
        return;
    }

    // التحقق من صحة البريد الإلكتروني
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert("يرجى إدخال بريد إلكتروني صحيح");
        return;
    }

    const logindata = { email, password };

    try {
        const res = await fetch("https://api.gosorsolutions.com/api/login", {
            method: "POST",
            headers: {
                Accept: "application/json",
                "Content-Type": "application/json",
            },
            body: JSON.stringify(logindata),
        });

        // التحقق من حالة HTTP أولاً
        if (!res.ok) {
            let errorData;
            try {
                errorData = await res.json();
            } catch {
                throw new Error(`HTTP error! status: ${res.status}`);
            }

            // معالجة أخطاء تسجيل الدخول
            handleLoginErrors(errorData, res.status);
            return;
        }

        // محاولة تحويل الاستجابة إلى JSON
        let data;
        try {
            data = await res.json();
        } catch (jsonError) {
            console.error("Invalid JSON response:", jsonError);
            alert("استجابة غير صحيحة من السيرفر");
            return;
        }

        console.log("Login Response:", data);

        // التحقق من نجاح تسجيل الدخول
        if (data.success || (data.data && data.data.token)) {
            // حفظ بيانات المستخدم
            if (typeof Cookies !== 'undefined') {
                Cookies.set("token", data.data.token, { expires: 7 }); // ينتهي خلال 7 أيام
            }

            if (typeof (Storage) !== "undefined") {
                localStorage.setItem("user", JSON.stringify(data.data.user));
                localStorage.setItem("isLoggedIn", "true");
            }

            alert("تم تسجيل الدخول بنجاح");

            // التوجيه للصفحة الرئيسية
            try {
                setTimeout(() => {
                    // جرب مسارات مختلفة للصفحة الرئيسية
                    const homePage = "../tasks/tasks.html"; // غير هذا حسب بنية مشروعك
                    window.location.replace(homePage);
                }, 1000);
            } catch (redirectError) {
                console.error("Redirect error:", redirectError);
                window.location.replace("/"); // صفحة افتراضية
            }

        } else {
            // معالجة حالات فشل تسجيل الدخول
            handleLoginErrors(data);
        }

    } catch (error) {
        console.error("Network Error:", error);
        alert("حدث خطأ في الاتصال، يرجى المحاولة مرة أخرى");
    }
});

// دالة معالجة أخطاء تسجيل الدخول
function handleLoginErrors(data, statusCode = null) {
    if (statusCode === 401) {
        // بيانات تسجيل دخول خاطئة
        alert("البريد الإلكتروني أو كلمة المرور غير صحيحة");
        return;
    }

    if (statusCode === 404) {
        // المستخدم غير موجود
        alert("هذا الحساب غير موجود، يرجى التسجيل أولاً");
        // توجيه للتسجيل بعد 2 ثانية
        setTimeout(() => {
            window.location.replace("../auth/register.html");
        }, 2000);
        return;
    }

    if (data.errors) {
        if (data.errors.email) {
            const emailError = Array.isArray(data.errors.email)
                ? data.errors.email[0]
                : data.errors.email;
            alert(`خطأ في البريد الإلكتروني: ${emailError}`);
        } else if (data.errors.password) {
            const passwordError = Array.isArray(data.errors.password)
                ? data.errors.password[0]
                : data.errors.password;
            alert(`خطأ في كلمة المرور: ${passwordError}`);
        } else {
            const firstErrorKey = Object.keys(data.errors)[0];
            const firstError = data.errors[firstErrorKey];
            const errorMessage = Array.isArray(firstError) ? firstError[0] : firstError;
            alert(`خطأ: ${errorMessage}`);
        }
    } else if (data.message) {
        alert(data.message);
    } else {
        alert("فشل في تسجيل الدخول، يرجى التحقق من بياناتك");
    }
}

// دالة إظهار/إخفاء كلمة المرور
document.querySelectorAll(".toggle-password").forEach((eye) => {
    eye.addEventListener("click", () => {
        const inputId = eye.getAttribute("data-target");
        const input = document.getElementById(inputId);

        if (input) {
            if (input.type === "password") {
                input.type = "text";
                eye.innerHTML = `<i class="fa-regular fa-eye-slash"></i>`;
            } else {
                input.type = "password";
                eye.innerHTML = `<i class="fa-regular fa-eye"></i>`;
            }
        }
    });
});

// فحص إذا كان المستخدم مسجل دخول بالفعل (عند تحميل الصفحة)
document.addEventListener("DOMContentLoaded", () => {
    checkIfAlreadyLoggedIn();
});

function checkIfAlreadyLoggedIn() {
    try {
        // التحقق من وجود token في الكوكيز
        const token = typeof Cookies !== 'undefined' ? Cookies.get("token") : null;
        const isLoggedIn = localStorage.getItem("isLoggedIn");

        if (token && isLoggedIn === "true") {
            // المستخدم مسجل دخول بالفعل، وجهه للصفحة الرئيسية
            alert("أنت مسجل دخول بالفعل");
            setTimeout(() => {
                window.location.replace("/home.html");
            }, 1000);
        }
    } catch (error) {
        console.error("Error checking login status:", error);
    }
}


