const display = document.getElementById('display');

function appendValue(val) {
    display.value += val;
}

function clearDisplay() {
    display.value = '';
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    if (display.value.trim() === '') return;

    try {
        const result = Function('"use strict"; return (' + display.value + ')')();
        if (!Number.isFinite(result)) {
            display.value = 'Error';
            return;
        }
        display.value = String(result);
    } catch (err) {
        display.value = 'Error';
    }
}