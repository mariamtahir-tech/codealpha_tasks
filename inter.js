function calculateAge() {
    const dobInput = document.getElementById("dob").value;
    const result = document.getElementById("result");
  
    if (!dobInput) {
      result.innerHTML = "⚠ Please enter your date of birth!";
      result.style.color = "red";
      return;
    }
  
    const dob = new Date(dobInput);
    const today = new Date();
  
    if (dob > today) {
      result.innerHTML = "⚠ Date of birth cannot be in the future!";
      result.style.color = "red";
      return;
    }
  
    let years = today.getFullYear() - dob.getFullYear();
    let months = today.getMonth() - dob.getMonth();
    let days = today.getDate() - dob.getDate();
  
    // Adjust negative months/days
    if (days < 0) {
      months--;
      days += new Date(today.getFullYear(), today.getMonth(), 0).getDate();
    }
    if (months < 0) {
      years--;
      months += 12;
    }
  
    result.style.color = "#222";
    result.innerHTML = `🎉 Your Age: <br> ${years} Years, ${months} Months, ${days} Days`;
  }
  
  function resetForm() {
    document.getElementById("dob").value = "";
    document.getElementById("result").innerHTML = "";
  }
  