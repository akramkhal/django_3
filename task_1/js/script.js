let container = document.getElementById('container');
let addButton = document.getElementById('add-item-btn');
let counter = 0;

addButton.addEventListener('click', function () {
    counter++;

    let notification = document.createElement('div');
    notification.classList.add('notification');

    let text = document.createElement('p');
    text.classList.add('notification-text');
    text.textContent = `Уведомление №${counter}: у вас новое сообщение!`;

    let closeButton = document.createElement('button');
    closeButton.type = 'button';
    closeButton.classList.add('notification-close');
    closeButton.textContent = 'Закрыть';

    notification.appendChild(text);
    notification.appendChild(closeButton);
    container.appendChild(notification);

    let timerId = setTimeout(function () {
        notification.remove();
    }, 5000);

    closeButton.addEventListener('click', function () {
        clearTimeout(timerId);
        notification.remove();
    });
});
