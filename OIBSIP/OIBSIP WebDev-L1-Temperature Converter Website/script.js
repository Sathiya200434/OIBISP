
function convertTemperature() {

    // Get the input value and selected unit
    let temperature = document.getElementById("temperature").value;
    let unit = document.getElementById("unit").value;

    let error = document.getElementById("error");

    // Clear previous error message
    error.innerHTML = "";

    // Check whether the input is empty or invalid
    if (temperature.trim() === "" || !Number.isFinite(Number(temperature))) {
        error.innerHTML = "Please enter a valid temperature!";
        clearResults();
        return;
    }

    temperature = Number(temperature);

    let celsius, fahrenheit, kelvin;

    // Convert the selected temperature into Celsius first
    if (unit === "celsius") {
        celsius = temperature;
    }
    else if (unit === "fahrenheit") {
        celsius = (temperature - 32) * 5 / 9;
    }
    else if (unit === "kelvin") {
        celsius = temperature - 273.15;
    }

    // Check absolute zero condition
    if (celsius < -273.15) {
        error.innerHTML =
            "Temperature cannot be below absolute zero!";
        clearResults();
        return;
    }

    // Convert Celsius into Fahrenheit and Kelvin
    fahrenheit = (celsius * 9 / 5) + 32;
    kelvin = celsius + 273.15;

    // Display all converted values
    document.getElementById("celsius").innerHTML =
        "Celsius: " + celsius.toFixed(2) + " °C";

    document.getElementById("fahrenheit").innerHTML =
        "Fahrenheit: " + fahrenheit.toFixed(2) + " °F";

    document.getElementById("kelvin").innerHTML =
        "Kelvin: " + kelvin.toFixed(2) + " K";
}

// Clear the result values
function clearResults() {
    document.getElementById("celsius").innerHTML = "Celsius: --";
    document.getElementById("fahrenheit").innerHTML = "Fahrenheit: --";
    document.getElementById("kelvin").innerHTML = "Kelvin: --";
}
