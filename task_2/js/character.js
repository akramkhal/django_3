let urlParams = new URLSearchParams(window.location.search);
let characterId = urlParams.get('id');
let characterBox = document.getElementById('character');

function showError(message) {
    characterBox.textContent = '';
    let error = document.createElement('p');
    error.classList.add('message');
    error.textContent = message;
    characterBox.appendChild(error);
}

function addRow(table, label, value) {
    let row = document.createElement('tr');

    let labelCell = document.createElement('th');
    labelCell.textContent = label;

    let valueCell = document.createElement('td');
    valueCell.textContent = value;

    row.appendChild(labelCell);
    row.appendChild(valueCell);
    table.appendChild(row);
}

function getEpisodeIds(episodeUrls) {
    let ids = [];
    for (let url of episodeUrls) {
        ids.push(url.split('/').pop());
    }
    return ids;
}

function renderCharacter(character) {
    document.title = `${character.name} — Рик и Морти`;
    characterBox.textContent = '';

    let image = document.createElement('img');
    image.classList.add('character-photo');
    image.src = character.image;
    image.alt = character.name;

    let info = document.createElement('div');
    info.classList.add('character-info');

    let name = document.createElement('h1');
    name.textContent = character.name;

    let table = document.createElement('table');
    table.classList.add('fields');

    addRow(table, 'ID', character.id);
    addRow(table, 'Имя', character.name);
    addRow(table, 'Статус', character.status);
    addRow(table, 'Вид', character.species);
    addRow(table, 'Тип', character.type || '—');
    addRow(table, 'Пол', character.gender);
    addRow(table, 'Происхождение', character.origin.name);
    addRow(table, 'Местоположение', character.location.name);
    addRow(table, 'Эпизоды (номера)', getEpisodeIds(character.episode).join(', '));
    addRow(table, 'Фото', character.image);
    addRow(table, 'Ссылка в API', character.url);
    addRow(table, 'Создан в базе', new Date(character.created).toLocaleString('ru-RU'));

    info.appendChild(name);
    info.appendChild(table);

    characterBox.appendChild(image);
    characterBox.appendChild(info);
}

function loadCharacter() {
    if (!characterId) {
        showError('Не указан id персонажа.');
        return;
    }

    let xhr = new XMLHttpRequest();

    xhr.onload = function () {
        if (this.status !== 200) {
            showError(`Персонаж с id ${characterId} не найден (ошибка ${this.status}).`);
            return;
        }

        let character = JSON.parse(this.response);
        renderCharacter(character);
    };

    xhr.onerror = function () {
        showError('Не удалось подключиться к серверу.');
    };

    xhr.open('GET', `https://rickandmortyapi.com/api/character/${characterId}`);
    xhr.send();
}

window.addEventListener('load', loadCharacter);
