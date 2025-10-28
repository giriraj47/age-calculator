// // Import Luxon DateTime
const DateTime = luxon.DateTime;

// Set up js-datepicker
const picker = datepicker("#date-input", {
  formatter: (input, date) => {
    input.value = date.toLocaleDateString(); // show readable date
  },
});

// Calculate age
const btn = document.getElementById("calc-btn");
const result = document.getElementById("result");
const input = document.getElementById("date-input");

btn.addEventListener("click", () => {
  if (!input.value) {
    result.textContent = "Please select a date.";
    return;
  }

  // Parse input date using Luxon
  const birthDate = DateTime.fromJSDate(picker.dateSelected);
  const now = DateTime.now();

  if (!birthDate.isValid || birthDate > now) {
    result.textContent = "Invalid date.";
    return;
  }

  // Calculate age difference
  const diff = now.diff(birthDate, ["years", "months", "days"]).toObject();
  console.log(diff);

  const years = Math.floor(diff.years);
  const months = Math.floor(diff.months);
  const days = Math.floor(diff.days);

  result.textContent = `You are ${years} years, ${months} months, and ${days} days old.`;
});
