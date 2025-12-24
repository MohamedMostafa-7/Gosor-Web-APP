
// document.getElementById("registerForm").addEventListener("submit", async (e) => {
//     e.preventDefault();


//     // التحقق من الحقول الفارغة
//     if (!userName || !email || !password || !confirmPassword) {
//         alert("Please fill in all fields");
//         return;
//     }

//     // التحقق من صحة البريد الإلكتروني
//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//     if (!emailRegex.test(email)) {
//         alert("Please enter a valid email address");
//         return;
//     }

//     // التحقق من قوة كلمة المرور
//     if (password.length < 8) {
//         alert("The password must be at least 8 characters long.");
//         return;
//     }

//     // التحقق من تطابق كلمات المرور
//     if (password !== confirmPassword) {
//         alert("Passwords do not match");
//         return;
//     }

//     const user = {
//         name: userName,
//         email: email,
//         password: password,
//         password_confirmation: confirmPassword
//     };

//     try {

//         // التحقق من حالة HTTP أولاً
//         if (!res.ok) {
//             // محاولة قراءة رسالة الخطأ من السيرفر
//             let errorData;
//             try {
//                 errorData = await res.json();
//             } catch {
//                 throw new Error(`HTTP error! status: ${res.status}`);
//             }

//             // معالجة أخطاء HTTP مع رسائل السيرفر
//             handleServerErrors(errorData);
//             return;
//         }

//         // محاولة تحويل الاستجابة إلى JSON
//         let data;
//         try {
//             data = await res.json();
//         } catch (jsonError) {
//             console.error("Invalid JSON response:", jsonError);
//             alert("Invalid response from server");
//             return;
//         }

//         console.log("Response:", data);

//         // التحقق من نجاح العملية
//         if (data.success || (data.data && data.data.token)) {
//             // حفظ البيانات
//             if (typeof Cookies !== 'undefined') {
//                 Cookies.set("token", data.data.token);
//             }

//             // التحقق من دعم localStorage
//             if (typeof (Storage) !== "undefined") {
//                 localStorage.setItem("user", JSON.stringify(data.data.user));
//             }

//             alert("You have been successfully registered.");
//             window.location.replace("../tasks/tasks.html");
//         } else {
//             // معالجة حالات الفشل
//             handleServerErrors(data);
//         }
//     } 
    
//     catch (error) {
//         console.error("Network Error:", error);
//         alert("A connection error has occurred. Please check your connection. ");
//     }
// });

// // دالة منفصلة لمعالجة أخطاء السيرفر
// function handleServerErrors(data) {
//     if (data.errors) {
//         // معالجة أخطاء التحقق
//         if (data.errors.email) {
//             const emailError = Array.isArray(data.errors.email)
//                 ? data.errors.email[0]
//                 : data.errors.email;
//             alert(`Email error: ${emailError}`);
//         } else if (data.errors.password) {
//             const passwordError = Array.isArray(data.errors.password)
//                 ? data.errors.password[0]
//                 : data.errors.password;
//             alert(`Password error: ${passwordError}`);
//         } else if (data.errors.name) {
//             const nameError = Array.isArray(data.errors.name)
//                 ? data.errors.name[0]
//                 : data.errors.name;
//             alert(`Name error: ${nameError}`);
//         } else {
//             // عرض أول خطأ متاح
//             const firstErrorKey = Object.keys(data.errors)[0];
//             const firstError = data.errors[firstErrorKey];
//             const errorMessage = Array.isArray(firstError) ? firstError[0] : firstError;
//             alert(`خطأ: ${errorMessage}`);
//         }
//     } else if (data.message) {
//         alert(data.message);
//     } else {
//         alert("Failed to register, please try again.");
//     }
// }



