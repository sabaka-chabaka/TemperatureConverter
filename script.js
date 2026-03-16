const inputVal = document.getElementById('first-num');
const resultVal = document.getElementById('second-num');
const unitFrom = document.getElementById('first-unit');
const unitTo = document.getElementById('second-unit');
const btn = document.getElementById('convert-btn');

btn.addEventListener('click', () => {
    let temp = parseFloat(inputVal.value);

    if (isNaN(temp)) {
        alert('Please enter a valid number');
        return;
    }

    let celsius;
    if (unitFrom.value === "celsius") {
        celsius = temp;
    } else if (unitFrom.value === "fahrenheit") {
        celsius = (temp - 32) * 5 / 9;
    } else if (unitFrom.value === "kelvin") {
        celsius = temp - 273.15;
    }

    let finalResult;
    if (unitTo.value === "celsius") {
        finalResult = celsius;
    } else if (unitTo.value === "fahrenheit") {
        finalResult = (celsius * 9 / 5) + 32;
    } else if (unitTo.value === "kelvin") {
        finalResult = celsius + 273.15;
    }

    resultVal.value = finalResult.toFixed(2);
});