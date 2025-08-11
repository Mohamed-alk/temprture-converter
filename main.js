// Function to convert temperature based on selected unit
function convertTemperature() {
  // Get the user input value and convert it to a float
  const temperature = parseFloat(document.getElementById("temperature").value);

  // Get the selected unit from the dropdown
  const unit = document.getElementById("unit").value;

  // Get the element to display the result
  const resultDiv = document.getElementById("result");

  // Check if the entered temperature is a valid number
  if (isNaN(temperature)) {
    resultDiv.textContent = "Please enter a valid temperature.";
    return; // Exit the function if input is invalid
  }

  let convertedTemp; // Variable to store the converted temperature
  let convertedUnit; // Variable to store the converted unit

  // Check which unit was selected and perform the conversion
  if (unit === "celsius") {
    // Convert Celsius to Fahrenheit
    convertedTemp = (temperature * 9) / 5 + 32;
    convertedUnit = "Fahrenheit";
  } else {
    // Convert Fahrenheit to Celsius
    convertedTemp = ((temperature - 32) * 5) / 9;
    convertedUnit = "Celsius";
  }

  // Display the converted temperature with 2 decimal places
  resultDiv.textContent = `Converted Temperature: ${convertedTemp.toFixed(
    2
  )}° ${convertedUnit}`;
}
