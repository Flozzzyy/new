const display = document.getElementById('display');
const appendToDisplay = (input) => {
    display.value += input;
}
const clearDisplay = () => {
    display.value = ''
}

const calculate = () => {
    if (display.value.length !== 2) {
        try{
            display.value = eval(display.value)
    
        }
    
        catch (error) {
            display.value = 'Error';
        }
    }
    
}

// Делаем функции доступными глобально для onclick
window.appendToDisplay = appendToDisplay;
window.clearDisplay = clearDisplay;
window.calculate = calculate;