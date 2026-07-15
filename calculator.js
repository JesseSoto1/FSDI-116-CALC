const calculateBtn = document.getElementById("calculateBtn");
calculateBtn.addEventListener("click", calculateAge);

function calculateAge(){
    const birthDate = document.getElementById('birthDate').value;

    if(birthDate === ""){
        document.getElementById('result').innerHTML = 'Please Select your Birth Date.';
        return;
    }

    const today = new Date(currentDate);
    const birth = new Date(birthDate);

    let years = today. getFullYear() - birth.getFullYear();
    let months = today.getMonth() - birth.getMonth();
    let days = today.getDate() - birth.getDate();


// adjust days
if (days < 0) {
    months --;

    const lastMonth = new Date(
        today.getFullYear(),
        today.getMonth(),
        0
    );

    days += lastMonth.getDate();
}
// adjsut months

if (months < 0) {
    years --;
    months += 12;
}
document.getElementById("result").innerHTML =
        `You are <br><br>
        <span style="color:#4facfe">${years}</span> years,
        <span style="color:#4facfe">${months}</span> months,
        and
        <span style="color:#4facfe">${days}</span> days old.`;

}


