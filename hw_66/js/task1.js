// Задание 1
let tongueTwisterIds = ['string-3', 'string-5', 'string-2', 'string-6', 'string-4', 'string-1'];

for (let id of tongueTwisterIds) {
    let line = document.getElementById(id);
    console.log(line.textContent.trim());
}
