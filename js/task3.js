let container = document.getElementById('container');
let colors = ['red', 'orange', 'green', 'blue', 'purple'];

for (let i = 1; i <= 5; i++) {
    let element = document.createElement('div');
    element.classList.add('element');
    element.textContent = 'Element ';

    let index = document.createElement('span');
    index.textContent = i;
    index.style.color = colors[i - 1];
    element.appendChild(index);

    container.appendChild(element);
}
