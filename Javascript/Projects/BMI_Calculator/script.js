const form = document.querySelector('form');

form.addEventListener('submit', function(e) {
    e.preventDefault();  // Prevent form reload

    const height = parseInt(document.querySelector('#height').value);
    const weight = parseInt(document.querySelector('#weight').value);
    const result = document.querySelector('#results');

    // 🔹 Validation: check if values are valid
    if (isNaN(height) || height <= 0) {
        result.innerHTML = `❌ Please enter a valid height! ${height}`;
        result.style.color = "red";
        return;
    }

    if (isNaN(weight) || weight <= 0) {
        result.innerHTML = `❌ Please enter a valid weight! ${weight}`;
        result.style.color = "red";
        return;
    }

    // 🔹 Calculate BMI (rounded to 2 decimals)
    const BMI = (weight / ((height / 100) ** 2)).toFixed(2);

    // 🔹 Display category with colors
    if (BMI < 18.6) {
        result.innerHTML = `⚠️ Underweight: ${BMI}`;
        result.style.color = "orange";
        console.log(`Underweight: ${BMI}`);
    } else if (BMI >= 18.6 && BMI <= 24.9) {
        result.innerHTML = `✅ Normal Range: ${BMI}`;
        result.style.color = "green";
        console.log(`Normal Range: ${BMI}`);
    } else {
        result.innerHTML = `⚠️ Overweight: ${BMI}`;
        result.style.color = "red";
        console.log(`Overweight: ${BMI}`);
    }
});
