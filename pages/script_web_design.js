
const table = document.getElementById("editor-table");

const rowsInput = document.getElementById("rows");
const columnsInput = document.getElementById("columns");

const borderColor = document.getElementById("border-color");
const headerColor = document.getElementById("header-color");
const cellColor = document.getElementById("cell-color");
const borderWidth = document.getElementById("border-width");
const textAlign = document.getElementById("text-align");

const htmlCode = document.getElementById("html-code");


// Создание таблицы
function createTable() {
    let rows = Number(rowsInput.value);
    let columns = Number(columnsInput.value);

    if (rows < 1 || rows > 30 || columns < 1 || columns > 15) {
        alert("Введите количество строк от 1 до 30 и столбцов от 1 до 15.");
        return;
    }

    table.innerHTML = "";

    for (let i = 0; i < rows; i++) {
        let row = table.insertRow();

        for (let j = 0; j < columns; j++) {
            let cell = row.insertCell();

            cell.contentEditable = true;
            cell.textContent = i === 0 ? "Заголовок" : "Ячейка";
        }
    }

    updateStyles();
    updateSize();
}


// Обновление размеров
function updateSize() {
    rowsInput.value = table.rows.length;
    columnsInput.value = table.rows[0]?.cells.length || 0;
}


// Добавление строки
function addRow() {
    let row = table.insertRow();

    let columns = table.rows[0]?.cells.length || 0;

    for (let i = 0; i < columns; i++) {
        let cell = row.insertCell();

        cell.contentEditable = true;
        cell.textContent = "Ячейка";
    }

    updateStyles();
    updateSize();
}


// Добавление столбца
function addColumn() {
    for (let row of table.rows) {
        let cell = row.insertCell();

        cell.contentEditable = true;
        cell.textContent = "Ячейка";
    }

    updateStyles();
    updateSize();
}


// Удаление строки
function removeRow() {
    if (table.rows.length > 1) {
        table.deleteRow(-1);
    }

    updateSize();
}


// Удаление столбца
function removeColumn() {
    if (table.rows[0]?.cells.length > 1) {
        for (let row of table.rows) {
            row.deleteCell(-1);
        }
    }

    updateSize();
}


// Очистка таблицы
function clearTable() {
    for (let row of table.rows) {
        for (let cell of row.cells) {
            cell.textContent = "";
        }
    }
}


// Обновление оформления
function updateStyles() {
    for (let i = 0; i < table.rows.length; i++) {
        for (let cell of table.rows[i].cells) {
            cell.style.border =
                `${borderWidth.value}px solid ${borderColor.value}`;

            cell.style.backgroundColor =
                i === 0 ? headerColor.value : cellColor.value;

            cell.style.textAlign = textAlign.value;
            cell.style.color = "white";
        }
    }
}


// Генерация HTML
function generateHTML() {
    let html = table.outerHTML;

    htmlCode.value = html;
}


// Копирование HTML
async function copyHTML() {
    if (!htmlCode.value) {
        generateHTML();
    }

    try {
        await navigator.clipboard.writeText(htmlCode.value);
        alert("HTML-код скопирован!");
    } catch (error) {
        htmlCode.select();
        document.execCommand("copy");
        alert("HTML-код скопирован!");
    }
}


// Скачивание HTML
function downloadHTML() {
    if (!htmlCode.value) {
        generateHTML();
    }

    let content = `<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="UTF-8">
<title>Моя таблица</title>
</head>
<body>
${htmlCode.value}
</body>
</html>`;

    let blob = new Blob([content], {
        type: "text/html;charset=utf-8"
    });

    let link = document.createElement("a");

    link.href = URL.createObjectURL(blob);
    link.download = "my_table.html";
    link.click();

    URL.revokeObjectURL(link.href);
}


// Экспорт Excel
function exportExcel() {
    if (!table.rows.length) {
        alert("Сначала создайте таблицу!");
        return;
    }

    let data = [];

    for (let row of table.rows) {
        let rowData = [];

        for (let cell of row.cells) {
            rowData.push(cell.innerText);
        }

        data.push(rowData);
    }

    let worksheet = XLSX.utils.aoa_to_sheet(data);

    // Оформление ячеек Excel
    for (let i = 0; i < table.rows.length; i++) {
        for (let j = 0; j < table.rows[i].cells.length; j++) {
            let address = XLSX.utils.encode_cell({
                r: i,
                c: j
            });

            worksheet[address].s = {
                fill: {
                    fgColor: {
                        rgb: (i === 0
                            ? headerColor.value
                            : cellColor.value).replace("#", "")
                    }
                },
                font: {
                    color: { rgb: "FFFFFF" }
                },
                alignment: {
                    horizontal: textAlign.value,
                    vertical: "center"
                },
                border: {
                    top: {
                        style: "thin",
                        color: { rgb: borderColor.value.replace("#", "") }
                    },
                    bottom: {
                        style: "thin",
                        color: { rgb: borderColor.value.replace("#", "") }
                    },
                    left: {
                        style: "thin",
                        color: { rgb: borderColor.value.replace("#", "") }
                    },
                    right: {
                        style: "thin",
                        color: { rgb: borderColor.value.replace("#", "") }
                    }
                }
            };
        }
    }

    let workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(
        workbook,
        worksheet,
        "Таблица"
    );

    XLSX.writeFile(workbook, "my_table.xlsx");
}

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


// События кнопок
document.getElementById("create-table")
    .addEventListener("click", createTable);

document.getElementById("add-row")
    .addEventListener("click", addRow);

document.getElementById("add-column")
    .addEventListener("click", addColumn);

document.getElementById("remove-row")
    .addEventListener("click", removeRow);

document.getElementById("remove-column")
    .addEventListener("click", removeColumn);

document.getElementById("clear-table")
    .addEventListener("click", clearTable);

document.getElementById("generate-html")
    .addEventListener("click", generateHTML);

document.getElementById("copy-html")
    .addEventListener("click", copyHTML);

document.getElementById("download-html")
    .addEventListener("click", downloadHTML);

document.getElementById("export-excel")
    .addEventListener("click", exportExcel);


// События оформления
borderColor.addEventListener("input", updateStyles);
headerColor.addEventListener("input", updateStyles);
cellColor.addEventListener("input", updateStyles);
borderWidth.addEventListener("input", updateStyles);
textAlign.addEventListener("change", updateStyles);


// Начальная таблица
createTable();
moveCircle();