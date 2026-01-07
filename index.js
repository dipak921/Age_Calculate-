const btnEl = document.getElementById("btn");
const birthdayEl = document.getElementById("birthday");
const resultE1 = document.getElementById("result");

function calculateAge() {
    const birthdayValue = birthdayEl.value;

    if (birthdayValue === "") {
        alert("Please enter your birthday");
    } else {
        const age = getAge(birthdayValue);
        // console.log(age);
        resultE1.innerText = `Your Age is ${age} ${age>1? "years": "year"} old`;
    }
}

function getAge(birthdayValue) {
    const currentDate = new Date();
    const birthdayDate = new Date(birthdayValue);

    let age = currentDate.getFullYear() - birthdayDate.getFullYear();
    const month = currentDate.getMonth() - birthdayDate.getMonth();

    if (
        month < 0 ||
        (month === 0 && currentDate.getDate() < birthdayDate.getDate())
    ) {
        age--;
    }

    return age;
}

btnEl.addEventListener("click", calculateAge);












































// const birthdayInput = document.getElementById("birthday");
// const result = document.getElementById("result");
// const button = document.querySelector("button");

// button.addEventListener("click", function () {
//     if (birthdayInput.value === "") {
//         result.textContent = "Please select your date of birth.";
//         return;
//     }

//     const birthDate = new Date(birthdayInput.value);
//     const today = new Date();

//     let years = today.getFullYear() - birthDate.getFullYear();
//     let months = today.getMonth() - birthDate.getMonth();
//     let days = today.getDate() - birthDate.getDate();

//     // Adjust days
//     if (days < 0) {
//         months--;
//         const previousMonth = new Date(today.getFullYear(), today.getMonth(), 0);
//         days += previousMonth.getDate();
//     }

//     // Adjust months
//     if (months < 0) {
//         years--;
//         months += 12;
//     }

//     result.textContent = `Your age is ${years} years, ${months} months, and ${days} days`;
// });
