const circle = document.querySelector('.glow-circle');
const input = document.querySelector('.input-text');

function moveCircle() {
    const width = window.innerWidth;
    const height = window.innerHeight;

    const x = Math.random() * (width - 300) + 150;
    const y = Math.random() * (height - 300) + 150;

    circle.style.left = x + 'px';
    circle.style.top = y + 'px';

    setTimeout(moveCircle, 3000);
}

function fromSpaceToTab() {
    let tabSize = Number(document.querySelector('input[name="tab-size"]:checked').value);
    let inputText = input.value.split("\n");
    let result = "";
    for (let line of inputText) {
        let column = 0;
        let words = line.split(/( +)/);
        for (let element of words) {
            if (/^ +$/.test(element)) {
                let countSpace = element.length;
                while (countSpace > 0) {
                    let spacesToTab = tabSize - (column % tabSize);
                    if (countSpace >= spacesToTab && spacesToTab > 1) {
                        result += "\t";
                        column += spacesToTab;
                        countSpace -= spacesToTab;
                    }
                    else {
                        result += " ";
                        column++;
                        countSpace--;
                    }
                }
            }
            else {
                result += element;
                column += element.length;
            }
        }
        result += "\n";
    }
    input.value = result.slice(0, -1);
}


function fromTabToSpace() {
    let tabSize = Number(document.querySelector('input[name="tab-size"]:checked').value);
    let inputText = input.value.split("\n");
    let result = "";

    for (let line of inputText) {
        let column = 0;

        for (let element of line) {
            if (element === "\t") {
                let countSpace = tabSize - (column % tabSize);

                result += " ".repeat(countSpace);
                column += countSpace;
            }
            else {
                result += element;
                column++;
            }
        }

        result += "\n";
    }

    input.value = result.slice(0, -1);
}


moveCircle();