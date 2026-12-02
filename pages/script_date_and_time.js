
/* ==========================================
   ДАННЫЕ И ХРАНИЛИЩЕ
========================================== */

const STORAGE_KEY = "toolbox_reservations";

let rooms = [];
let bookings = [];

let selectedRoom = "101";

// Получаем сегодняшнюю дату
let selectedDate = new Date();

selectedDate.setHours(0, 0, 0, 0);

let selectedBookingId = null;


/* ==========================================
   ПОЛУЧЕНИЕ ЭЛЕМЕНТОВ
========================================== */

const resourceList = document.getElementById("resource-list");
const resourcesCount = document.getElementById("resources-count");

const calendarHead = document.getElementById("calendar-head");
const calendarBody = document.getElementById("calendar-body");
const currentMonth = document.getElementById("current-month");

const selectedRoomNumber = document.getElementById("selected-room-number");
const selectedRoomType = document.getElementById("selected-room-type");
const selectedRoomStatus = document.getElementById("selected-room-status");

const guestName = document.getElementById("guest-name");
const checkIn = document.getElementById("check-in");
const checkOut = document.getElementById("check-out");

const bookingDays = document.getElementById("booking-days");
const bookingMessage = document.getElementById("booking-message");
const calendarHint = document.getElementById("calendar-hint");


/* ==========================================
   РАБОТА С ДАТАМИ
========================================== */

// Преобразование даты в формат ГГГГ-ММ-ДД
function formatDate(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}


// Получение сегодняшней даты
function getToday() {
    const today = new Date();

    today.setHours(0, 0, 0, 0);

    return today;
}


// Проверка, является ли дата прошедшей
function isPastDate(date) {
    return date < getToday();
}


// Преобразование строки в дату без проблем с часовыми поясами
function parseDate(value) {
    if (!value) return null;

    const parts = value.split("-");

    return new Date(
        Number(parts[0]),
        Number(parts[1]) - 1,
        Number(parts[2])
    );
}


// Добавление дней к дате
function addDays(date, days) {
    const result = new Date(date);

    result.setDate(result.getDate() + days);

    return result;
}


// Количество дней включительно
function getDaysCount(start, end) {
    const difference = Date.UTC(
        end.getFullYear(),
        end.getMonth(),
        end.getDate()
    ) - Date.UTC(
        start.getFullYear(),
        start.getMonth(),
        start.getDate()
    );

    return difference / 86400000 + 1;
}


/* ==========================================
   ЗАГРУЗКА И СОХРАНЕНИЕ
========================================== */

function saveData() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
        rooms: rooms,
        bookings: bookings
    }));
}


function loadData() {
    const savedData = localStorage.getItem(STORAGE_KEY);

    if (savedData) {
        try {
            const data = JSON.parse(savedData);

            if (Array.isArray(data.rooms) &&
                Array.isArray(data.bookings)) {

                rooms = data.rooms;
                bookings = data.bookings;

                return;
            }

        } catch (error) {
            console.log("Ошибка загрузки данных:", error);
        }
    }

    // Если сохранённых данных нет,
    // получаем начальный список номеров из HTML

    rooms = Array.from(
        document.querySelectorAll(".resource-item")
    ).map(item => ({
        number: item.dataset.room,
        type: item.querySelector(".resource-name").textContent,
        description: item.querySelector(".resource-description").textContent
    }));

    bookings = [];

    saveData();
}


/* ==========================================
   ПОИСК НОМЕРА
========================================== */

function getRoom(number) {
    return rooms.find(room => room.number === number);
}


/* ==========================================
   ПРОВЕРКА ЗАНЯТОСТИ
========================================== */

// Проверка, занят ли номер в конкретный день
function isRoomOccupied(roomNumber, date) {
    const currentDate = formatDate(date);

    return bookings.some(booking => {
        return booking.room === roomNumber &&
            currentDate >= booking.start &&
            currentDate <= booking.end;
    });
}


// Поиск бронирования на определённую дату
function findBooking(roomNumber, date) {
    const currentDate = formatDate(date);

    return bookings.find(booking => {
        return booking.room === roomNumber &&
            currentDate >= booking.start &&
            currentDate <= booking.end;
    });
}


// Проверка пересечения двух периодов
function hasBookingConflict(roomNumber, start, end) {
    return bookings.some(booking => {
        return booking.room === roomNumber &&
            start <= booking.end &&
            end >= booking.start;
    });
}


/* ==========================================
   СПИСОК РЕСУРСОВ
========================================== */

function renderResources() {
    resourceList.innerHTML = "";

    rooms.forEach(room => {

        const item = document.createElement("div");
        item.className = "resource-item";

        if (room.number === selectedRoom) {
            item.classList.add("selected");
        }

        item.dataset.room = room.number;

        const icon = document.createElement("div");
        icon.className = "resource-icon";
        icon.textContent = room.number;

        const info = document.createElement("div");
        info.className = "resource-info";

        const name = document.createElement("span");
        name.className = "resource-name";
        name.textContent = room.type;

        const description = document.createElement("span");
        description.className = "resource-description";
        description.textContent = room.description;

        info.append(name, description);

        const status = document.createElement("span");
        status.className = "resource-status";

        if (isRoomOccupied(room.number, selectedDate)) {
            status.classList.add("occupied");
            status.textContent = "Занят";
        } else {
            status.classList.add("free");
            status.textContent = "Свободен";
        }

        item.append(icon, info, status);

        item.addEventListener("click", () => {
            selectedRoom = room.number;
            selectedBookingId = null;

            renderResources();
            updateSelectedRoom();
            renderCalendar();
        });

        resourceList.appendChild(item);
    });

    resourcesCount.textContent = rooms.length + " номеров";
}


/* ==========================================
   ИНФОРМАЦИЯ О ВЫБРАННОМ НОМЕРЕ
========================================== */

function updateSelectedRoom() {
    const room = getRoom(selectedRoom);

    if (!room) return;

    selectedRoomNumber.textContent = room.number;
    selectedRoomType.textContent = room.type;

    selectedRoomStatus.className = "resource-status";

    if (isRoomOccupied(room.number, selectedDate)) {
        selectedRoomStatus.classList.add("occupied");
        selectedRoomStatus.textContent = "Занят";
    } else {
        selectedRoomStatus.classList.add("free");
        selectedRoomStatus.textContent = "Свободен";
    }
}


/* ==========================================
   КАЛЕНДАРЬ
========================================== */

function renderCalendar() {

    const year = selectedDate.getFullYear();
    const month = selectedDate.getMonth();

    const daysInMonth = new Date(year, month + 1, 0).getDate();

    // Название месяца
    let monthName = selectedDate.toLocaleDateString("ru-RU", {
        month: "long",
        year: "numeric"
    });

    currentMonth.textContent =
        monthName.charAt(0).toUpperCase() + monthName.slice(1);


    // Заголовок таблицы
    calendarHead.innerHTML = "";

    const roomHeader = document.createElement("th");
    roomHeader.className = "room-column";
    roomHeader.textContent = "Номер";

    calendarHead.appendChild(roomHeader);

    for (let day = 1; day <= daysInMonth; day++) {

        const th = document.createElement("th");
        th.textContent = day;

        calendarHead.appendChild(th);
    }


    // Строки номеров
    calendarBody.innerHTML = "";

    rooms.forEach(room => {

        const row = document.createElement("tr");

        const roomCell = document.createElement("td");
        roomCell.textContent = room.number;

        row.appendChild(roomCell);

        for (let day = 1; day <= daysInMonth; day++) {

            const cell = document.createElement("td");

            const date = new Date(year, month, day);

            // Прошедшие даты нельзя выбирать
            if (isPastDate(date)) {
                cell.classList.add("past-cell");
            }

            cell.dataset.room = room.number;
            cell.dataset.date = formatDate(date);

            if (isRoomOccupied(room.number, date)) {
                cell.classList.add("occupied-cell");
            } else {
                cell.classList.add("free-cell");
            }

            // Выделение выбранной даты
            if (
                room.number === selectedRoom &&
                formatDate(date) === formatDate(selectedDate)
            ) {
                cell.classList.add("selected-cell");
            }

            cell.addEventListener("click", () => {

                if (isPastDate(date)) {
                    return;
                }

                selectCalendarDate(room.number, date);
            });

            row.appendChild(cell);
        }

        calendarBody.appendChild(row);
    });

    const today = new Date();

    const isCurrentMonth =
        selectedDate.getFullYear() === today.getFullYear() &&
        selectedDate.getMonth() === today.getMonth();

    document.getElementById("prev-month").disabled = isCurrentMonth;
}


/* ==========================================
   ВЫБОР ДАТЫ В КАЛЕНДАРЕ
========================================== */

function selectCalendarDate(roomNumber, date) {

    selectedRoom = roomNumber;
    selectedDate = new Date(date);

    const booking = findBooking(roomNumber, date);

    selectedBookingId = null;

    if (booking) {

        // Если дата занята, показываем
        // существующее бронирование

        selectedBookingId = booking.id;

        checkIn.value = booking.start;
        checkOut.value = booking.end;

        guestName.value = booking.guest;

        calendarHint.textContent =
            "Занято: " + booking.guest;

        showMessage(
            "Этот номер занят в выбранную дату.",
            "error"
        );

    } else {

        // Если дата свободна,
        // выбираем её как дату заезда и выезда

        checkIn.value = formatDate(date);
        checkOut.value = formatDate(date);

        calendarHint.textContent =
            "Выбрана дата: " + formatDate(date);

        showMessage(
            "Выбрана свободная дата.",
            "success"
        );
    }

    updateBookingDays();
    renderResources();
    updateSelectedRoom();
    renderCalendar();
}


/* ==========================================
   ПЕРЕКЛЮЧЕНИЕ МЕСЯЦЕВ
========================================== */

document.getElementById("prev-month").addEventListener("click", () => {

    const today = new Date();

    // Проверяем, не является ли выбранный месяц текущим
    if (
        selectedDate.getFullYear() < today.getFullYear() ||
        (selectedDate.getFullYear() === today.getFullYear() &&
         selectedDate.getMonth() <= today.getMonth())
    ) {
        return;
    }

    selectedDate.setDate(1);
    selectedDate.setMonth(selectedDate.getMonth() - 1);

    renderCalendar();
});


document.getElementById("next-month").addEventListener("click", () => {

    selectedDate.setMonth(selectedDate.getMonth() + 1);

    renderCalendar();
});


/* ==========================================
   ПРОДОЛЖИТЕЛЬНОСТЬ БРОНИРОВАНИЯ
========================================== */

function updateBookingDays() {

    const start = parseDate(checkIn.value);
    const end = parseDate(checkOut.value);

    if (!start || !end || end < start) {
        bookingDays.textContent = "— суток";
        return;
    }

    const count = getDaysCount(start, end);

    bookingDays.textContent = count + " суток";
}


checkIn.addEventListener("change", () => {

    selectedBookingId = null;

    const date = parseDate(checkIn.value);

    if (date) {
        selectedDate = date;
    }

    updateBookingDays();
    renderCalendar();
    renderResources();
    updateSelectedRoom();
});


checkOut.addEventListener("change", () => {

    selectedBookingId = null;

    updateBookingDays();
});


/* ==========================================
   СООБЩЕНИЯ
========================================== */

function showMessage(message, type) {

    bookingMessage.textContent = message;

    if (type === "success") {
        bookingMessage.style.color = "#70e2ad";
    } else if (type === "error") {
        bookingMessage.style.color = "#ff8585";
    } else {
        bookingMessage.style.color = "rgba(255,255,255,0.55)";
    }
}


/* ==========================================
   ДОБАВЛЕНИЕ БРОНИРОВАНИЯ
========================================== */

document.getElementById("book-button").addEventListener("click", () => {

    const guest = guestName.value.trim();

    const start = checkIn.value;
    const end = checkOut.value;

    if (!guest || !start || !end) {
        showMessage(
            "Заполните имя гостя и обе даты.",
            "error"
        );
        return;
    }

    if (start > end) {
        showMessage(
            "Дата выезда не может быть раньше даты заезда.",
            "error"
        );
        return;
    }

    if (start < formatDate(getToday())) {
        showMessage(
            "Нельзя бронировать номер на прошедшие даты!",
            "error"
        );
        return;
    }

    if (hasBookingConflict(selectedRoom, start, end)) {
        showMessage(
            "Этот номер уже занят в выбранный период!",
            "error"
        );
        return;
    }

    const booking = {
        id: Date.now().toString(),
        room: selectedRoom,
        guest: guest,
        start: start,
        end: end
    };

    bookings.push(booking);

    saveData();

    selectedDate = parseDate(start);
    selectedBookingId = booking.id;

    renderResources();
    updateSelectedRoom();
    renderCalendar();
    updateBookingDays();

    showMessage(
        "Бронирование успешно добавлено!",
        "success"
    );

    calendarHint.textContent =
        "Забронировано: " + guest;
});


/* ==========================================
   ОТМЕНА БРОНИРОВАНИЯ
========================================== */

document.getElementById("cancel-button").addEventListener("click", () => {

    let bookingIndex = -1;

    // Сначала ищем выбранное в календаре бронирование
    if (selectedBookingId) {
        bookingIndex = bookings.findIndex(
            booking => booking.id === selectedBookingId
        );
    }

    // Если оно не выбрано, ищем по номеру и датам
    if (bookingIndex === -1) {

        bookingIndex = bookings.findIndex(booking => {

            return booking.room === selectedRoom &&
                booking.start === checkIn.value &&
                booking.end === checkOut.value;
        });
    }

    if (bookingIndex === -1) {
        showMessage(
            "Не найдено бронирование для отмены.",
            "error"
        );
        return;
    }

    const confirmation = confirm(
        "Вы действительно хотите отменить бронирование?"
    );

    if (!confirmation) return;

    bookings.splice(bookingIndex, 1);

    saveData();

    selectedBookingId = null;

    guestName.value = "";

    renderResources();
    updateSelectedRoom();
    renderCalendar();

    showMessage(
        "Бронирование отменено.",
        "success"
    );

    calendarHint.textContent =
        "Выберите дату в календаре";
});


/* ==========================================
   ДОБАВЛЕНИЕ НОВОГО НОМЕРА
========================================== */

document.getElementById("add-resource").addEventListener("click", () => {

    const number = prompt("Введите номер комнаты:");

    if (!number || !number.trim()) return;

    const roomNumber = number.trim();

    if (getRoom(roomNumber)) {
        alert("Номер с таким обозначением уже существует!");
        return;
    }

    const type = prompt("Введите тип номера:");

    if (!type || !type.trim()) return;

    const description = prompt(
        "Введите описание номера (например: 2 места · 1 этаж):"
    );

    if (!description || !description.trim()) return;

    rooms.push({
        number: roomNumber,
        type: type.trim(),
        description: description.trim()
    });

    selectedRoom = roomNumber;
    selectedBookingId = null;

    saveData();

    renderResources();
    updateSelectedRoom();
    renderCalendar();

    showMessage(
        "Новый номер успешно добавлен!",
        "success"
    );
});


// Устанавливаем минимальную дату в полях бронирования
function updateDateLimits() {

    const today = formatDate(getToday());

    checkIn.min = today;

    if (checkIn.value && checkIn.value >= today) {
        checkOut.min = checkIn.value;
    } else {
        checkOut.min = today;
    }
}

checkIn.addEventListener("change", updateDateLimits);
checkOut.addEventListener("change", updateDateLimits);

updateDateLimits();

// ==========================================
// ДВИЖЕНИЕ СИНЕГО СВЕЧЕНИЯ
// ==========================================

const circle = document.querySelector(".glow-circle");

function moveCircle() {
    const width = window.innerWidth;
    const height = window.innerHeight;

    const x = Math.random() * (width - 300) + 150;
    const y = Math.random() * (height - 300) + 150;

    circle.style.left = x + 'px';
    circle.style.top = y + 'px';

    setTimeout(moveCircle, 3000);
}

/* ==========================================
   НАЧАЛЬНЫЙ ЗАПУСК
========================================== */

loadData();

renderResources();
updateSelectedRoom();
renderCalendar();
updateBookingDays();
moveCircle();