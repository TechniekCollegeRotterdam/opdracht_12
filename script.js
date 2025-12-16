let budget = 100;
let product = prompt("Hoeveel kost het product dat je wilt kopen?");
product = Number(product);

if (budget >= product) {
    console.log("Je kunt het product kopen");
} else {
    budget -= product;
    console.log("Je hebt niet genoeg geld");
}
let tekst = document.getElementById("budgetText");

if (product <= budget) {
    tekst.innerText = "Je hebt genoeg geld om dit product te kopen.";
} else {
    tekst.innerText = "Je hebt niet genoeg geld om dit product te kopen.";
}
