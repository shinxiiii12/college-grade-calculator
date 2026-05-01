function calculateGWA() {
  let total = 0;
  let hasInput = false;
  
  for (let i = 1; i <= 9; i++) {
    let value = document.getElementById("grade" + i).value;
    
    if (value !== "") {
      hasInput = true;
    }
    
    let grade = parseFloat(value) || 0;
    total += grade;
  }
  
  if (!hasInput) {
    document.getElementById("output").innerHTML =
      "⚠️ Please enter at least one grade!";
    return;
  }
  
  let gwa = total / 9;
  
  let remarks = "";
  
  if (gwa <= 1.25) {
    remarks = "Excellent 🌟";
  } else if (gwa <= 1.75) {
    remarks = "Very Good 👍";
  } else if (gwa <= 2.25) {
    remarks = "Good 🙂";
  } else if (gwa <= 3.00) {
    remarks = "Passed ✔️";
  } else {
    remarks = "Failed ❌";
  }
  
  document.getElementById("output").innerHTML =
    "GWA: " + gwa.toFixed(2) + "<br>" + remarks;
}

function resetFields() {
  for (let i = 1; i <= 9; i++) {
    document.getElementById("grade" + i).value = "";
  }
  
  document.getElementById("output").innerHTML = "";
}
