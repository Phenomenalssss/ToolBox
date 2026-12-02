
// Словари фраз для разных тематик
const dictionaries = {
    general: {
        beginnings: ["Сегодня", "Иногда", "Каждый день", "В последнее время", "В современном мире"],
        subjects: ["люди", "студенты", "многие специалисты", "наши друзья", "исследователи"],
        actions: ["изучают новые возможности", "обсуждают интересные идеи", "создают полезные проекты", "делятся своими знаниями", "ищут необычные решения"],
        continuations: ["для достижения общей цели", "в свободное время", "вместе с единомышленниками", "с помощью современных инструментов", "и получают новые впечатления"]
    },

    study: {
        beginnings: ["На занятиях", "Каждый учебный день", "Во время подготовки", "В университете", "При изучении новых тем"],
        subjects: ["студенты", "преподаватели", "учащиеся", "молодые исследователи", "будущие специалисты"],
        actions: ["решают сложные задачи", "изучают новые материалы", "развивают логическое мышление", "выполняют практические задания", "обмениваются полезными знаниями"],
        continuations: ["для закрепления полученных знаний", "с помощью наглядных примеров", "в процессе самостоятельной работы", "и достигают хороших результатов", "вместе со своими преподавателями"]
    },

    technology: {
        beginnings: ["Сегодня", "В мире технологий", "С каждым годом", "В последние десятилетия", "Благодаря развитию науки"],
        subjects: ["разработчики", "инженеры", "современные компании", "специалисты", "исследовательские группы"],
        actions: ["создают новые приложения", "разрабатывают умные устройства", "совершенствуют компьютерные системы", "внедряют современные технологии", "автоматизируют сложные процессы"],
        continuations: ["для решения повседневных задач", "с использованием искусственного интеллекта", "и открывают новые возможности", "в различных сферах деятельности", "для повышения эффективности работы"]
    },

    travel: {
        beginnings: ["Каждое лето", "Во время путешествий", "В новых городах", "Иногда", "Во время долгожданного отпуска"],
        subjects: ["туристы", "путешественники", "любители приключений", "многие семьи", "исследователи"],
        actions: ["посещают интересные места", "знакомятся с местными традициями", "открывают необычные маршруты", "изучают культуру разных стран", "делают красивые фотографии"],
        continuations: ["вместе со своими друзьями", "и получают незабываемые впечатления", "в разных уголках мира", "далеко от привычной обстановки", "во время увлекательных поездок"]
    }
};


// Получение элементов страницы
const sentenceCount = document.getElementById("sentence-count");
const textLength = document.getElementById("text-length");
const topic = document.getElementById("topic");

const capitalLetter = document.getElementById("capital-letter");
const punctuation = document.getElementById("punctuation");

const category = document.getElementById("category");
const dictionaryInput = document.getElementById("dictionary-input");
const dictionaryList = document.getElementById("dictionary-list");

const result = document.getElementById("result");
const wordCount = document.getElementById("word-count");
const characterCount = document.getElementById("character-count");


// Получение случайного элемента массива
function getRandom(array) {
    return array[Math.floor(Math.random() * array.length)];
}


// Получение текущего словаря
function getCurrentDictionary() {
    return dictionaries[topic.value];
}


// Удаление лишних пробелов и знаков в конце фразы
function cleanPhrase(phrase) {
    return phrase.trim().replace(/[.!?,;:]+$/g, "");
}


// Обновление списка фраз
function updateDictionaryList() {
    const dictionary = getCurrentDictionary();
    const phrases = dictionary[category.value];

    dictionaryList.innerHTML = "";

    if (phrases.length === 0) {
        dictionaryList.innerHTML = "<p class='empty-message'>Словарь пока пуст</p>";
        return;
    }

    phrases.forEach((phrase, index) => {
        const item = document.createElement("div");
        item.className = "dictionary-item";

        const text = document.createElement("span");
        text.textContent = phrase;

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "×";
        deleteButton.className = "delete-phrase";

        deleteButton.addEventListener("click", function () {
            phrases.splice(index, 1);
            updateDictionaryList();
        });

        item.appendChild(text);
        item.appendChild(deleteButton);

        dictionaryList.appendChild(item);
    });
}


// Добавление новых фраз
document.getElementById("add-phrase").addEventListener("click", function () {
    const phrases = dictionaryInput.value
        .split("\n")
        .map(cleanPhrase)
        .filter(phrase => phrase.length > 0);

    if (phrases.length === 0) {
        alert("Введите хотя бы одну фразу!");
        return;
    }

    const dictionary = getCurrentDictionary();

    dictionary[category.value].push(...phrases);

    dictionaryInput.value = "";

    updateDictionaryList();
});


// Очистка выбранной категории
document.getElementById("clear-phrases").addEventListener("click", function () {
    const dictionary = getCurrentDictionary();

    dictionary[category.value] = [];

    updateDictionaryList();
});


// Обновление списка при изменении категории
category.addEventListener("change", updateDictionaryList);


// Обновление списка при изменении тематики
topic.addEventListener("change", updateDictionaryList);


// Подсчёт количества слов и символов
function updateStatistics() {
    const text = result.value.trim();

    const words = text.length > 0
        ? text.split(/\s+/).length
        : 0;

    wordCount.textContent = words;
    characterCount.textContent = result.value.length;
}


// Генерация одного предложения
function generateSentence() {
    const dictionary = getCurrentDictionary();

    const categories = [
        "beginnings",
        "subjects",
        "actions",
        "continuations"
    ];

    // Проверяем, что все категории заполнены
    for (const key of categories) {
        if (dictionary[key].length === 0) {
            alert("В одном из словарей нет фраз. Добавьте фразы перед генерацией!");
            return null;
        }
    }

    const beginning = getRandom(dictionary.beginnings);
    const subject = getRandom(dictionary.subjects);
    const action = getRandom(dictionary.actions);
    const continuation = getRandom(dictionary.continuations);

    let sentence = `${beginning} ${subject} ${action} ${continuation}`;

    // Настройка заглавной буквы
    if (capitalLetter.checked) {
        sentence = sentence.charAt(0).toUpperCase() + sentence.slice(1);
    } else {
        sentence = sentence.charAt(0).toLowerCase() + sentence.slice(1);
    }

    // Настройка пунктуации
    if (punctuation.checked) {
        sentence += ".";
    }

    return sentence;
}


// Генерация всего текста
function generateText() {
    const count = Number(sentenceCount.value);

    if (!Number.isInteger(count) || count < 1 || count > 50) {
        alert("Количество предложений должно быть от 1 до 50!");
        return;
    }

    const sentences = [];

    for (let i = 0; i < count; i++) {
        const sentence = generateSentence();

        if (sentence === null) {
            return;
        }

        sentences.push(sentence);
    }

    result.value = sentences.join(" ");
    updateStatistics();
}


// Кнопка генерации
document.getElementById("generate-text").addEventListener("click", generateText);


// Повторная генерация
document.getElementById("repeat-generation").addEventListener("click", generateText);


// Очистка результата
document.getElementById("clear-result").addEventListener("click", function () {
    result.value = "";
    updateStatistics();
});


// Копирование результата
document.getElementById("copy-result").addEventListener("click", async function () {
    if (result.value.trim() === "") {
        alert("Сначала сгенерируйте текст!");
        return;
    }

    try {
        await navigator.clipboard.writeText(result.value);
        alert("Текст успешно скопирован!");
    } catch (error) {
        result.select();
        document.execCommand("copy");
        alert("Текст скопирован!");
    }
});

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


// Первоначальное отображение словаря
updateDictionaryList();
updateStatistics();
moveCircle();
