




let name = "Gordon";
let age = 16;
let isStudent = true;

console.log("Имя:", name);
console.log("Возраст:", age);
console.log("Студент:", isStudent);


if (age < 18) {
  console.log("Доступ ограничен");
} else {
  console.log("Добро пожаловать!");
}



document.getElementById("contact").addEventListener("click", function() {
    alert("Спасибо за обращение!");
});

let languages = ["JavaScript", "Python", "C++"];
for (let lang of languages) {
  console.log("Любимый язык:", lang);
}


function sum(a, b) {
  return a + b;
}
console.log("Сумма 5 + 7 =", sum(5, 7));

// 


