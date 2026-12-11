let charactersBox = document.getElementById('characters');

function showError(message) {
    charactersBox.textContent = '';
    let error = document.createElement('p');
    error.classList.add('message');
    error.textContent = message;
    charactersBox.appendChild(error);
}

function onCardClick(event) {
    let id = event.currentTarget.dataset.id;
    window.location.href = `character.html?id=${id}`;
}

function createCard(character) {
    let card = document.createElement('div');
    card.classList.add('card');
    card.dataset.id = character.id;

    let image = document.createElement('img');
    image.src = character.image;
    image.alt = character.name;

    let name = document.createElement('h2');
    name.textContent = character.name;

    let status = document.createElement('p');
    status.classList.add('status');

    let dot = document.createElement('span');
    dot.classList.add('status-dot', 'status-' + character.status.toLowerCase());

    status.appendChild(dot);
    status.append(`${character.status} — ${character.species}`);

    card.appendChild(image);
    card.appendChild(name);
    card.appendChild(status);

    card.addEventListener('click', onCardClick);
    return card;
}

function loadCharacters() {
    let xhr = new XMLHttpRequest();

    xhr.onload = function () {
        if (this.status !== 200) {
            showError(`Ошибка загрузки: ${this.status}`);
            return;
        }

        let data = JSON.parse(this.response);
        charactersBox.textContent = '';

        for (let character of data.results) {
            charactersBox.appendChild(createCard(character));
        }
    };

    xhr.onerror = function () {
        showError('Не удалось подключиться к серверу.');
    };

    xhr.open('GET', 'https://rickandmortyapi.com/api/character');
    xhr.send();
}

window.addEventListener('load', loadCharacters);
