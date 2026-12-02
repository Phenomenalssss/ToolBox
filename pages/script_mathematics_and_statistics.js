const circle = document.querySelector('.glow-circle');
const radios = document.querySelectorAll('input[name="operation"]');
const signMain = document.querySelector(".symbol-main");
const sign = document.querySelector(".symbol");
const fraction = document.querySelector(".fraction");
const fractionTwo = document.querySelector(".fraction-two");
const fractionResult = document.querySelector(".fraction-result");
const fractionResultTwo = document.querySelector(".fraction-result-two");
const signTwo = document.querySelector(".symbol-two");
const numeratorOne = document.querySelector("#numerator-one");
const numeratorTwo = document.querySelector("#numerator-two");
const numeratorOneTwo = document.getElementById('numerator-one-two');
const numeratorTwoTwo = document.getElementById('numerator-two-two');
const line = document.querySelector("#line");
const wholeNumber = document.getElementById('number');
const number = document.getElementById('number-container');
const fracOneUp = document.querySelector("#fraction-one-up");
const fracOneDown = document.querySelector("#fraction-one-down");
const fracTwoUp = document.querySelector("#fraction-two-up");
const fracTwoDown = document.querySelector("#fraction-two-down");
const inputs = document.querySelectorAll('input[name="numerator"]');
const lines = document.querySelectorAll('.line');

// НОД
function gcd(a, b) {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b !== 0) {
    const temp = b;
    b = a % b;
    a = temp;
  }
  return a;
}

// НОК
function lcm(a, b) {
  if (a === 0 || b === 0) return 0;
  return Math.abs(a / gcd(a, b) * b);
}

function moveCircle() {
    const width = window.innerWidth;
    const height = window.innerHeight;

    const x = Math.random() * (width - 300) + 150;
    const y = Math.random() * (height - 300) + 150;

    circle.style.left = x + 'px';
    circle.style.top = y + 'px';

    setTimeout(moveCircle, 3000);
}

function toIntegerFraction(up, down) {
  const upDecimals = (up.toString().split('.')[1] || '').length;
  const downDecimals = (down.toString().split('.')[1] || '').length;
  const factor = Math.pow(10, Math.max(upDecimals, downDecimals));

  return {
    up: Math.round(up * factor),
    down: Math.round(down * factor)
  };
}

function action() {
    const selected = document.querySelector('input[name="operation"]:checked');
    if (!selected) return;

    const raw1Up = parseFloat(fracOneUp.value);
    const raw1Down = parseFloat(fracOneDown.value);
    if (isNaN(raw1Up) || isNaN(raw1Down) || raw1Down === 0) {
        return;
    }

    const f1 = toIntegerFraction(raw1Up, raw1Down);
    if (selected.value === 'reduction') {
        let up = f1.up;
        let down = f1.down;

        if (down < 0) {
            up = -up;
            down = -down;
        }

        const divisor = gcd(Math.abs(up), Math.abs(down));
        numeratorOne.value = up / divisor;
        numeratorTwo.value = down / divisor;
        return;
    } else if (selected.value === 'into decimal') {
        const decimalResult = raw1Up / raw1Down;
        numeratorOne.value = Number(decimalResult.toFixed(6));
        return;
    } else if (selected.value === 'into mixed number') {
        let up = f1.up;
        let down = f1.down;
        if (down < 0) {
            up = -up;
            down = -down;
        }
        const divisor = gcd(Math.abs(up), Math.abs(down));
        up = up / divisor;
        down = down / divisor;
        const wholePart = Math.trunc(up / down);
        const remainder = Math.abs(up % down);
        if (wholePart === 0) {
            wholeNumber.value = '';
            numeratorOne.value = up;
            numeratorTwo.value = down;
        } else if (remainder === 0) {
            wholeNumber.value = wholePart;
            numeratorOne.value = '';
            numeratorTwo.value = '';
        } else {
            wholeNumber.value = wholePart;
            numeratorOne.value = remainder;
            numeratorTwo.value = down;
        }

        return;
    } else if (selected.value === 'rounding') {
        const val = raw1Up / raw1Down;
        const rounded = Math.sign(val) * Math.round(Math.abs(val));
        numeratorOne.value = rounded === 0 ? 0 : rounded;
        return;
    }



    const raw2Up = parseFloat(fracTwoUp.value);
    const raw2Down = parseFloat(fracTwoDown.value);

    if (isNaN(raw2Up) || isNaN(raw2Down) || raw2Down === 0) {
        return;
    }

    const f2 = toIntegerFraction(raw2Up, raw2Down);
    let resultUp;
    let resultDown;

    if (selected.value === 'add') {
        if (f1.down === f2.down) {
            resultUp = f1.up + f2.up;
            resultDown = f1.down;
        } else {
            resultUp = f1.up * f2.down + f2.up * f1.down;
            resultDown = f1.down * f2.down;
        }
    } else if (selected.value === 'sub') {
        if (f1.down === f2.down) {
            resultUp = f1.up - f2.up;
            resultDown = f1.down;
        } else {
            resultUp = f1.up * f2.down - f2.up * f1.down;
            resultDown = f1.down * f2.down;
        }
    } else if (selected.value === 'multiply') {
        resultUp = f1.up * f2.up;
        resultDown = f1.down * f2.down;
    } else if (selected.value === 'division') {
        if (f2.up === 0) return;
        resultUp = f1.up * f2.down;
        resultDown = f1.down * f2.up; 
    } else if (selected.value === 'reduction to common denominator') {
        const d1 = gcd(Math.abs(f1.up), Math.abs(f1.down));
        const d2 = gcd(Math.abs(f2.up), Math.abs(f2.down));
        const up1 = f1.up / d1;
        const down1 = f1.down / d1;
        const up2 = f2.up / d2;
        const down2 = f2.down / d2;
        const commonDenominator = Math.abs(down1 * down2) / gcd(Math.abs(down1), Math.abs(down2));
        const newUp1 = up1 * (commonDenominator / down1);
        const newUp2 = up2 * (commonDenominator / down2);

        numeratorOne.value = newUp1;
        numeratorTwo.value = commonDenominator;
        numeratorOneTwo.value = newUp2;
        numeratorTwoTwo.value = commonDenominator;

        return;
    } else {
        return;
    }

    if (resultDown < 0) {
        resultUp = -resultUp;
        resultDown = -resultDown;
    }

    const divisor = gcd(Math.abs(resultUp), Math.abs(resultDown));
    numeratorOne.value = resultUp / divisor;
    numeratorTwo.value = resultDown / divisor;
}

moveCircle();

radios.forEach((radio) => {
  radio.addEventListener('change', () => {
    numeratorOne.value = '';
    numeratorTwo.value = '';
    numeratorOneTwo.value = '';
    numeratorTwoTwo.value = '';
    wholeNumber.value = '';
  });
});

fracOneUp.addEventListener('input', () => {
    if (fracOneUp.value.length > 0) {
        numeratorOne.value = '';
        numeratorTwo.value = '';
        numeratorOneTwo.value = '';
        numeratorTwoTwo.value = '';
        wholeNumber.value = '';
    }
});

fracOneUp.addEventListener('keydown', (event) => {
    if (event.key === 'Backspace' || event.key === 'Delete') {
        numeratorOne.value = '';
        numeratorTwo.value = '';
        numeratorOneTwo.value = '';
        numeratorTwoTwo.value = '';
        wholeNumber.value = '';
    }
});

fracOneDown.addEventListener('input', () => {
    if (fracOneDown.value.length > 0) {
        numeratorOne.value = '';
        numeratorTwo.value = '';
        numeratorOneTwo.value = '';
        numeratorTwoTwo.value = '';
        wholeNumber.value = '';
    }
});

fracOneDown.addEventListener('keydown', (event) => {
    if (event.key === 'Backspace' || event.key === 'Delete') {
        numeratorOne.value = '';
        numeratorTwo.value = '';
        numeratorOneTwo.value = '';
        numeratorTwoTwo.value = '';
        wholeNumber.value = '';
    }
});

fracTwoUp.addEventListener('input', () => {
    if (fracTwoUp.value.length > 0) {
        numeratorOne.value = '';
        numeratorTwo.value = '';
        numeratorOneTwo.value = '';
        numeratorTwoTwo.value = '';
        wholeNumber.value = '';
    }
});

fracTwoUp.addEventListener('keydown', (event) => {
    if (event.key === 'Backspace' || event.key === 'Delete') {
        numeratorOne.value = '';
        numeratorTwo.value = '';
        numeratorOneTwo.value = '';
        numeratorTwoTwo.value = '';
        wholeNumber.value = '';
    }
});

fracTwoDown.addEventListener('input', () => {
    if (fracTwoDown.value.length > 0) {
        numeratorOne.value = '';
        numeratorTwo.value = '';
        numeratorOneTwo.value = '';
        numeratorTwoTwo.value = '';
        wholeNumber.value = '';
    }
});

fracTwoDown.addEventListener('keydown', (event) => {
    if (event.key === 'Backspace' || event.key === 'Delete') {
        numeratorOne.value = '';
        numeratorTwo.value = '';
        numeratorOneTwo.value = '';
        numeratorTwoTwo.value = '';
        wholeNumber.value = '';
    }
});

radios.forEach((radio) => {
  radio.addEventListener('change', (event) => {
    if (event.target.value === 'add' || event.target.value === 'sub' ||
        event.target.value === 'multiply' || event.target.value === 'division')
        {
            signMain.classList.add('hidden');
            setTimeout(() => {
                if (event.target.value === 'add') {
                    signMain.textContent = '+';
                } else if (event.target.value === 'sub') {
                    signMain.textContent = '-';
                } else if (event.target.value === 'multiply') {
                    signMain.textContent = '*';
                } else if (event.target.value === 'division') {
                    signMain.textContent = '/';
                }
                signMain.classList.remove('hidden');
                fractionTwo.classList.remove('hidden');
                fraction.classList.remove('translateX');
                sign.classList.remove("translateX");
                fractionResult.classList.remove("translateX");
                numeratorOne.classList.remove("translate");
                line.classList.remove("hidden");
                numeratorTwo.classList.remove("hidden");
                number.classList.remove("unhidden");
                fractionResultTwo.classList.remove('unhidden');
                signTwo.classList.remove('unhidden');
                inputs.forEach((input) => {
                input.classList.remove('sizemin');
                });
                lines.forEach((line) => {
                line.classList.remove('sizemin');
                });
            }, 200);
        }
    else if (event.target.value === 'reduction' ||
            event.target.value === 'into decimal' ||
            event.target.value === 'into mixed number' ||
            event.target.value === 'rounding'
    )
    {
        if (event.target.value === 'reduction')
        {
            signMain.classList.add('hidden');
            fractionTwo.classList.add('hidden');
            fraction.classList.add('translateX');
            sign.classList.add("translateX");
            fractionResult.classList.add("translateX");
            numeratorOne.classList.remove("translate");
            line.classList.remove("hidden");
            numeratorTwo.classList.remove("hidden");
            number.classList.remove("unhidden");
            fractionResultTwo.classList.remove('unhidden');
            signTwo.classList.remove('unhidden');
            inputs.forEach((input) => {
            input.classList.remove('sizemin');
            });
            lines.forEach((line) => {
            line.classList.remove('sizemin');
            });
        }
        else if (event.target.value === 'into decimal')
        {
            signMain.classList.add('hidden');
            fractionTwo.classList.add('hidden');
            fraction.classList.add('translateX');
            sign.classList.add("translateX");
            fractionResult.classList.add("translateX");
            numeratorOne.classList.add("translate");
            line.classList.add("hidden");
            numeratorTwo.classList.add("hidden");
            number.classList.remove("unhidden");
            fractionResultTwo.classList.remove('unhidden');
            signTwo.classList.remove('unhidden');
            inputs.forEach((input) => {
            input.classList.remove('sizemin');
            });
            lines.forEach((line) => {
            line.classList.remove('sizemin');
            });
        }
        else if (event.target.value === 'into mixed number')
        {
            signMain.classList.add('hidden');
            fractionTwo.classList.add('hidden');
            fraction.classList.add('translateX');
            sign.classList.add("translateX");
            fractionResult.classList.add("translateX");
            number.classList.add("unhidden");
            numeratorOne.classList.remove("translate");
            line.classList.remove("hidden");
            numeratorTwo.classList.remove("hidden");
            fractionResultTwo.classList.remove('unhidden');
            signTwo.classList.remove('unhidden');
            inputs.forEach((input) => {
            input.classList.remove('sizemin');
            });
            lines.forEach((line) => {
            line.classList.remove('sizemin');
            });
        }
        else if (event.target.value === 'rounding')
        {
            signMain.classList.add('hidden');
            fractionTwo.classList.add('hidden');
            fraction.classList.add('translateX');
            sign.classList.add("translateX");
            fractionResult.classList.add("translateX");
            numeratorOne.classList.add("translate");
            line.classList.add("hidden");
            numeratorTwo.classList.add("hidden");
            number.classList.remove("unhidden");
            fractionResultTwo.classList.remove('unhidden');
            signTwo.classList.remove('unhidden');
            inputs.forEach((input) => {
            input.classList.remove('sizemin');
            });
            lines.forEach((line) => {
            line.classList.remove('sizemin');
            });
        }
    } else if (event.target.value === 'reduction to common denominator') {
        signMain.classList.add('hidden');
        setTimeout(() => {
                signMain.textContent = ',';
                signMain.classList.remove('hidden');
            }, 200);
        fractionResultTwo.classList.add('unhidden');
        signTwo.classList.add('unhidden');
        inputs.forEach((input) => {
            input.classList.add('sizemin');
        });
        lines.forEach((line) => {
            line.classList.add('sizemin');
        });
        signMain.classList.remove('hidden');
        fractionTwo.classList.remove('hidden');
        fraction.classList.remove('translateX');
        sign.classList.remove("translateX");
        fractionResult.classList.remove("translateX");
        numeratorOne.classList.remove("translate");
        line.classList.remove("hidden");
        numeratorTwo.classList.remove("hidden");
        number.classList.remove("unhidden");
    }
  });
});