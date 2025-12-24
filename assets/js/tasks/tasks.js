const toggleBtn = document.getElementById("toggleBtn");
const btnClose = document.getElementById("btnClose");
const sidebar = document.getElementById("aside");

// فتح السايدبار
toggleBtn.onclick = () => {
    sidebar.classList.remove("closeSidebar");
    sidebar.classList.add("openSidebar");
};

// قفل السايدبار
btnClose.onclick = () => {
    sidebar.classList.remove("openSidebar");
    sidebar.classList.add("closeSidebar");
};

// ===== وظائف عرض اسم المستخدم =====
function getFirstName() {
    const userData = JSON.parse(localStorage.getItem('user'));
    if (!userData?.name) return 'User';
    return userData.name.split(' ')[0];
}

// تحديث اسم المستخدم في الواجهة
function updateUserName() {
    const firstName = getFirstName();
    const userNameElement = document.getElementById("userName");
    if (userNameElement) {
        userNameElement.textContent = firstName;
    }
}

// تحديث التاريخ
function updateDate() {
    const dateElement = document.querySelector('.headInfo p');
    if (dateElement) {
        const today = new Date();
        const options = {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        };
        dateElement.textContent = today.toLocaleDateString('en-US', options);
    }
}

// تنفيذ عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', () => {
    updateUserName();
    updateDate();
});


// ===== Logout Function =====
function handleLogout() {
    // مسح الـ Token من Cookies
    Cookies.remove('token');

    // مسح بيانات المستخدم من localStorage
    localStorage.removeItem('userData');
    localStorage.removeItem('token');

    // رسالة تأكيد (اختياري)
    // يمكنك استخدام Toastify أو Notyf لو متوفر

    // الرجوع لصفحة تسجيل الدخول
    window.location.href = '../auth/auth.html';
}

// ربط الزرار بالدالة عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', () => {
    // باقي الكود...
    updateUserName();
    updateDate();

    // إضافة Event Listener لزرار Logout
    const logoutBtn = document.querySelector('.sidebar-controls a:last-child');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', (e) => {
            e.preventDefault(); // منع السلوك الافتراضي للرابط
            handleLogout();
        });
    }
});

// Date input Calendar Code End Here

const dateInput = document.getElementById('dateTask');
const calendarContainer = document.getElementById('calendar-container');
const calendarDays = document.getElementById('calendar-days');
const currentMonthYear = document.getElementById('current-month-year');
const prevMonthBtn = document.getElementById('prev-month');
const nextMonthBtn = document.getElementById('next-month');
const yearToggle = document.getElementById('year-toggle');
const yearList = document.getElementById('year-list');

let currentDate = new Date();
let selectedDate = null;

// إنشاء قائمة السنوات
function populateYearList() {
    const currentYear = new Date().getFullYear();
    yearList.innerHTML = '';

    for (let year = currentYear - 50; year <= currentYear + 50; year++) {
        const yearDiv = document.createElement('div');
        yearDiv.textContent = year;
        yearDiv.addEventListener('click', () => {
            currentDate.setFullYear(year);
            renderCalendar(currentDate);
            yearList.classList.remove('show');
        });
        yearList.appendChild(yearDiv);
    }
}

// فتح/إغلاق قائمة السنوات
yearToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    yearList.classList.toggle('show');

    // تحديد السنة الحالية في القائمة
    const currentYear = currentDate.getFullYear();
    const yearDivs = yearList.querySelectorAll('div');
    yearDivs.forEach(div => {
        div.classList.remove('active');
        if (parseInt(div.textContent) === currentYear) {
            div.classList.add('active');
            div.scrollIntoView({ block: 'center' });
        }
    });
});

// إغلاق قائمة السنوات عند الضغط في أي مكان
document.addEventListener('click', (e) => {
    if (!yearToggle.contains(e.target) && !yearList.contains(e.target)) {
        yearList.classList.remove('show');
    }
    if (!calendarContainer.contains(e.target) && e.target !== dateInput) {
        calendarContainer.classList.remove('show');
    }
});

// فتح/إغلاق التقويم
dateInput.addEventListener('click', (e) => {
    e.stopPropagation();
    calendarContainer.classList.toggle('show');
});

function initCalendar() {
    populateYearList();
    renderCalendar(currentDate);

    prevMonthBtn.addEventListener('click', () => {
        currentDate.setMonth(currentDate.getMonth() - 1);
        renderCalendar(currentDate);
    });

    nextMonthBtn.addEventListener('click', () => {
        currentDate.setMonth(currentDate.getMonth() + 1);
        renderCalendar(currentDate);
    });
}

function renderCalendar(date) {
    const month = date.getMonth();
    const year = date.getFullYear();

    const monthNames = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];
    currentMonthYear.textContent = `${monthNames[month]} ${year}`;

    calendarDays.innerHTML = '';

    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const firstDayIndex = firstDay.getDay();

    const prevMonthLastDay = new Date(year, month, 0).getDate();
    for (let i = firstDayIndex; i > 0; i--) {
        const dayElement = document.createElement('div');
        dayElement.classList.add('calendar-day', 'other-month');
        dayElement.textContent = prevMonthLastDay - i + 1;
        calendarDays.appendChild(dayElement);
    }

    const today = new Date();
    for (let i = 1; i <= daysInMonth; i++) {
        const dayElement = document.createElement('div');
        dayElement.classList.add('calendar-day');
        dayElement.textContent = i;

        if (year === today.getFullYear() && month === today.getMonth() && i === today.getDate()) {
            dayElement.classList.add('today');
        }

        if (selectedDate &&
            year === selectedDate.getFullYear() &&
            month === selectedDate.getMonth() &&
            i === selectedDate.getDate()) {
            dayElement.classList.add('selected');
        }

        dayElement.addEventListener('click', () => selectDate(new Date(year, month, i)));
        calendarDays.appendChild(dayElement);
    }

    const totalCells = 42;
    const remainingCells = totalCells - (firstDayIndex + daysInMonth);
    for (let i = 1; i <= remainingCells; i++) {
        const dayElement = document.createElement('div');
        dayElement.classList.add('calendar-day', 'other-month');
        dayElement.textContent = i;
        calendarDays.appendChild(dayElement);
    }
}

function selectDate(date) {
    selectedDate = date;

    // تنسيق التاريخ: YYYY-MM-DD
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const formattedDate = `${year}-${month}-${day}`;

    // عرض التاريخ في الـ input
    dateInput.value = formattedDate;

    // إغلاق التقويم
    calendarContainer.classList.remove('show');

    renderCalendar(currentDate);
}

initCalendar();
// Date input Calendar Code End Here


// ===== CRUD =====//

var taskSecation = document.querySelector('.tasks_secation');

let tasksList = [];



// إضافة مهمة جديدة
function addTask() {
    let titleTask = document.getElementById('nameTask');
    let noteTask = document.getElementById('noteTask');
    let dateTask = document.getElementById('dateTask');

    const taskObj = {
        title: titleTask.value,
        description: noteTask.value,
        delivery_date: dateTask.value
    };
    tasksList.push(taskObj);
    console.log(tasksList);

    // sendTaskToAPI();
    clearInputs();
    displayTasks();
};


function clearInputs() {
    document.getElementById('nameTask').value = '';
    document.getElementById('noteTask').value = '';
    document.getElementById('dateTask').value = '';
}

// استبدل الـ displayTasks function الفاضية بالكود ده:

function displayTasks() {
    let tasksContainer = ``;
    
    tasksList.forEach((task, index) => {
        tasksContainer += `
            <div class="cards col-lg-4 col-md-6 col-sm-12 col-12">
                            <div class="card p-3">
                                <div class="card-header p-0 pb-3 d-flex align-items-center">
                                    <div class="card-title flex-fill">
                                        <h6>${task.title}</h6>
                                        <p>${task.description}</p>
                                    </div>
                                    <div class="d-flex flex-column pe-3">
                                        <button class="btn btn-warning btn-sm" onclick="deleteTask(${index})">Update</button>
                                        <button class="btn btn-danger btn-sm mt-2" onclick="deleteTask(${index})">Delete</button>
                                    </div>
                                </div>
                                <div class="card-body p-0 pt-3 d-flex justify-content-between align-items-center">
                                    <div class="dateAddTask">
                                        <p class="card-title">Today</p>
                                        <p class="card-text">${task.delivery_date}</p>
                                    </div>
                                    <div class="statusTask d-flex flex-column ">
                                        <p>New Task</p>
                                        <button id="changeStatus" data-bs-target="#changeStatusModel"
                                            data-bs-toggle="modal">Change Status</button>
                                    </div>
                                    <!-- Model New Task -->
                                    <div id="changeStatusModel" class="modal" tabindex="-1">
                                        <div class="modal-dialog">
                                            <div class="modal-content">
                                                <div class="modal-header border-0">
                                                    <h5 class="modal-title">Change Task Status</h5>
                                                    <button type="button" class="btn-close" data-bs-dismiss="modal"
                                                        aria-label="Close"></button>
                                                </div>
                                                <div class="modal-body">
                                                    <div class="model-status">
                                                        <!-- New Task Status -->
                                                        <div id="newTaskStatus" class="status">
                                                            <div class="header-status">
                                                                <span class="icon-wrapper icon-new">
                                                                    <svg width="16" height="16" viewBox="0 0 20 20"
                                                                        fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                        <path
                                                                            d="M13.75 15H13.3333V3.75C13.3333 1.6825 11.6508 0 9.58333 0H3.75C1.6825 0 0 1.6825 0 3.75V17.0833C0 18.6917 1.3075 19.9992 2.915 20H13.3333C14.7117 20 15.8333 18.8783 15.8333 17.5V17.0833C15.8333 15.9342 14.8992 15 13.75 15ZM4.16667 17.0833C4.16667 17.7725 3.60583 18.3333 2.91667 18.3333C2.2275 18.3333 1.66667 17.7725 1.66667 17.0833V3.75C1.66667 2.60083 2.60083 1.66667 3.75 1.66667H9.58333C10.7325 1.66667 11.6667 2.60083 11.6667 3.75V15H6.25C5.10083 15 4.16667 15.9342 4.16667 17.0833ZM14.1667 17.5C14.1667 17.96 13.7933 18.3333 13.3333 18.3333H5.55167C5.7325 17.9542 5.83333 17.53 5.83333 17.0833C5.83333 16.8542 6.02083 16.6667 6.25 16.6667H13.75C13.9792 16.6667 14.1667 16.8542 14.1667 17.0833V17.5ZM17.5 0C16.1217 0 15 1.12167 15 2.5V11.1192C15 12.2325 15.4342 13.2792 16.2208 14.0658L16.9108 14.7558C17.0733 14.9183 17.2867 15 17.5 15C17.7133 15 17.9267 14.9183 18.0892 14.7558L18.7792 14.0658C19.5658 13.2792 20 12.2325 20 11.1192V2.5C20 1.12167 18.8783 0 17.5 0ZM18.3333 11.1192C18.3333 11.7875 18.0725 12.4158 17.6008 12.8875L17.5 12.9883L17.3992 12.8875C16.9275 12.4158 16.6667 11.7875 16.6667 11.1192V2.5C16.6667 2.04 17.04 1.66667 17.5 1.66667C17.96 1.66667 18.3333 2.04 18.3333 2.5V11.1192ZM2.74417 5.91417C2.41833 5.58833 2.41833 5.06083 2.74417 4.73583C3.07 4.41 3.59667 4.41 3.9225 4.73583L4.99583 5.81C5.02333 5.8375 5.08333 5.8375 5.11167 5.81L6.9275 3.99417C7.25333 3.66833 7.78 3.66833 8.10583 3.99417C8.43167 4.32 8.43167 4.84667 8.10583 5.1725L6.29 6.98833C5.94917 7.32917 5.50167 7.49917 5.05417 7.49917C4.60667 7.49917 4.15917 7.32917 3.81833 6.98833L2.74417 5.91417ZM6.29 11.9883C5.94917 12.3292 5.50167 12.4992 5.05417 12.4992C4.60667 12.4992 4.15917 12.3292 3.81833 11.9883L2.745 10.9142C2.41917 10.5883 2.41917 10.0608 2.745 9.73583C3.07083 9.41 3.5975 9.41 3.92333 9.73583L4.99667 10.81C5.02417 10.8375 5.08417 10.8375 5.1125 10.81L6.92833 8.99417C7.25417 8.66833 7.78083 8.66833 8.10667 8.99417C8.4325 9.32 8.4325 9.84667 8.10667 10.1725L6.29 11.9883Z"
                                                                            fill="black" />
                                                                    </svg>
                                                                </span>
                                                                <span>
                                                                    <h3>New Task</h3>
                                                                    <p>12 Task</p>
                                                                </span>
                                                            </div>
                                                            <div class="footer-status">
                                                                <h3 class="card-title">last task</h3>
                                                                <p class="card-text">Today 12:30 PM</p>
                                                            </div>
                                                        </div>
                                                        <!-- Complated Status -->
                                                        <div id="completedStatus" class=" status">
                                                            <div class="header-status">
                                                                <span class="icon-wrapper icon-completed">
                                                                    <svg width="16" height="16" viewBox="0 0 20 20"
                                                                        fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                        <path
                                                                            d="M13.5817 6.90667L14.7517 8.09417L9.92417 12.85C9.60167 13.1725 9.1775 13.3333 8.75167 13.3333C8.32583 13.3333 7.8975 13.1708 7.57167 12.8458L5.25333 10.5992L6.41417 9.40167L8.74167 11.6575L13.5817 6.90667ZM20 10C20 15.5142 15.5142 20 10 20C4.48583 20 0 15.5142 0 10C0 4.48583 4.48583 0 10 0C15.5142 0 20 4.48583 20 10ZM18.3333 10C18.3333 5.405 14.595 1.66667 10 1.66667C5.405 1.66667 1.66667 5.405 1.66667 10C1.66667 14.595 5.405 18.3333 10 18.3333C14.595 18.3333 18.3333 14.595 18.3333 10Z"
                                                                            fill="black" />
                                                                    </svg>
                                                                </span>

                                                                <span>
                                                                    <h3>Completed</h3>
                                                                    <p>12 Task</p>
                                                                </span>
                                                            </div>
                                                            <div class="footer-status">
                                                                <h3 class="card-title">last task</h3>
                                                                <p class="card-text">Today 12:30 PM</p>
                                                            </div>
                                                        </div>
                                                    </div>

                                                    <div class="model-status">
                                                        <!-- In Progress Stauts -->
                                                        <div id="inProgressStatus" class=" status">
                                                            <div class="header-status">
                                                                <span class="icon-wrapper icon-progress">
                                                                    <svg width="16" height="16" viewBox="0 0 20 20"
                                                                        fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                        <path
                                                                            d="M10 20C4.48583 20 0 15.5142 0 10C0 4.48583 4.48583 0 10 0C15.5142 0 20 4.48583 20 10C20 15.5142 15.5142 20 10 20ZM10 1.66667C5.405 1.66667 1.66667 5.405 1.66667 10C1.66667 14.595 5.405 18.3333 10 18.3333C14.595 18.3333 18.3333 14.595 18.3333 10C18.3333 5.405 14.595 1.66667 10 1.66667ZM14.1667 10C14.1667 9.53917 13.7942 9.16667 13.3333 9.16667H10.8333V5C10.8333 4.53917 10.46 4.16667 10 4.16667C9.54 4.16667 9.16667 4.53917 9.16667 5V10C9.16667 10.4608 9.54 10.8333 10 10.8333H13.3333C13.7942 10.8333 14.1667 10.4608 14.1667 10Z"
                                                                            fill="black" />
                                                                    </svg>
                                                                </span>
                                                                <span>
                                                                    <h3>In Progress</h3>
                                                                    <p>12 Task</p>
                                                                </span>
                                                            </div>
                                                            <div class="footer-status">
                                                                <h3 class="card-title">last task</h3>
                                                                <p class="card-text">Today 12:30 PM</p>
                                                            </div>
                                                        </div>
                                                        <!-- Out Dated Status -->
                                                        <div id="outDatedStatus" class=" status">
                                                            <div class="header-status">
                                                                <span class="icon-wrapper icon-outdated">
                                                                    <svg width="16" height="16" viewBox="0 0 20 20"
                                                                        fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                        <g clip-path="url(#clip0_8_100)">
                                                                            <path
                                                                                d="M13.3333 6.66666C13.1771 6.51043 12.9651 6.42267 12.7442 6.42267C12.5232 6.42267 12.3113 6.51043 12.155 6.66666L10 8.82166L7.845 6.66666C7.68783 6.51486 7.47733 6.43086 7.25883 6.43276C7.04033 6.43466 6.83132 6.5223 6.67682 6.67681C6.52231 6.83132 6.43467 7.04033 6.43277 7.25882C6.43087 7.47732 6.51487 7.68782 6.66667 7.84499L8.82167 9.99999L6.66667 12.155C6.51487 12.3122 6.43087 12.5227 6.43277 12.7412C6.43467 12.9597 6.52231 13.1687 6.67682 13.3232C6.83132 13.4777 7.04033 13.5653 7.25883 13.5672C7.47733 13.5691 7.68783 13.4851 7.845 13.3333L10 11.1783L12.155 13.3333C12.3122 13.4851 12.5227 13.5691 12.7412 13.5672C12.9597 13.5653 13.1687 13.4777 13.3232 13.3232C13.4777 13.1687 13.5653 12.9597 13.5672 12.7412C13.5691 12.5227 13.4851 12.3122 13.3333 12.155L11.1783 9.99999L13.3333 7.84499C13.4896 7.68872 13.5773 7.47679 13.5773 7.25582C13.5773 7.03485 13.4896 6.82293 13.3333 6.66666Z"
                                                                                fill="black" />
                                                                            <path
                                                                                d="M10 0C8.02219 0 6.08879 0.58649 4.4443 1.6853C2.79981 2.78412 1.51809 4.3459 0.761209 6.17317C0.00433286 8.00043 -0.193701 10.0111 0.192152 11.9509C0.578004 13.8907 1.53041 15.6725 2.92894 17.0711C4.32746 18.4696 6.10929 19.422 8.0491 19.8079C9.98891 20.1937 11.9996 19.9957 13.8268 19.2388C15.6541 18.4819 17.2159 17.2002 18.3147 15.5557C19.4135 13.9112 20 11.9778 20 10C19.9971 7.34872 18.9426 4.80684 17.0679 2.9321C15.1932 1.05736 12.6513 0.00286757 10 0ZM10 18.3333C8.35183 18.3333 6.74066 17.8446 5.37025 16.9289C3.99984 16.0132 2.93174 14.7117 2.30101 13.189C1.67028 11.6663 1.50525 9.99076 1.82679 8.37425C2.14834 6.75774 2.94201 5.27288 4.10745 4.10744C5.27289 2.94201 6.75774 2.14833 8.37425 1.82679C9.99076 1.50525 11.6663 1.67027 13.189 2.301C14.7118 2.93173 16.0132 3.99984 16.9289 5.37025C17.8446 6.74066 18.3333 8.35182 18.3333 10C18.3309 12.2094 17.4522 14.3276 15.8899 15.8899C14.3276 17.4522 12.2094 18.3309 10 18.3333Z"
                                                                                fill="black" />
                                                                        </g>
                                                                        <defs>
                                                                            <clipPath id="clip0_8_100">
                                                                                <rect width="20" height="20"
                                                                                    fill="white" />
                                                                            </clipPath>
                                                                        </defs>
                                                                    </svg>
                                                                </span>

                                                                <span>
                                                                    <h3>Out Dated</h3>
                                                                    <p>12 Task</p>
                                                                </span>
                                                            </div>
                                                            <div class="footer-status">
                                                                <h3 class="card-title">last task</h3>
                                                                <p class="card-text">Today 12:30 PM</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
        `;
    });
    
    taskSecation.innerHTML = tasksContainer;
}


// دالة حذف المهمة (اختياري)
function deleteTask(index) {
    tasksList.splice(index, 1);
    displayTasks();
}


    // function sendTaskToAPI() {
    //     tasksList.forEach(taskObj => {
    //         fetch('https://api.gosorsolutions.com/api/tasks', {
    //             method: 'POST',
    //             headers: {
    //                 'Content-Type': 'application/json',
    //                 'Authorization': `Bearer ${localStorage.getItem('token')}`
    //             },
    //             body: JSON.stringify(taskObj)
    //         })
    //             .then(response => response.json())
    //             .then(data => {
    //                 console.log('Success:', data);
    //                 // تحديث الواجهة أو إعادة تحميل المهام
    //             })
    //             .catch((error) => {
    //                 console.error('Error:', error);
    //             });
    //     });
    // }
    
    // function checkResponseAPI(response) {
    //     if (response.ok) {
    //         return response.json();
    //     } else {
    //         throw new Error('Network response was not ok');
    //     }   
    // };