const form = document.querySelector("form");

form.addEventListener("submit", function (e) {
  e.preventDefault();
  const height = parseInt(document.querySelector("#height").value);
  const weight = parseInt(document.querySelector("#weight").value);
  const result = document.querySelector("#results");

  if (weight < 0 || isNaN(weight) || weight == "") {
    result.innerHTML = `Enter a valid weight ${weight}`;
  } else if (height < 0 || isNaN(height) || height == "") {
    result.innerHTML = `Enter a valid height ${height}`;
  } else {
    const bmi = (weight / ((height * height) / 10000)).toFixed(2);
    result.innerHTML = `<span> ${bmi} </span>`;
  }
});
