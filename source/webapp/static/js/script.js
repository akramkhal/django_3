function makeRequest(url, onload, method) {
    let xhr = new XMLHttpRequest();
    xhr.onload = onload;
    xhr.open(method || "GET", url);
    xhr.send();
}


function onClick(event) {
    event.preventDefault();
    console.log('Button clicked');
    let a = event.target;
    let url = a.href;
    console.log(url);
    makeRequest(url, (event) => {
        console.log('Request completed');
        console.log(event.target.status);
        console.log(event.target.response);
    });

}


function onLikeClick(event) {
    let button = event.currentTarget;
    let liked = button.dataset.liked === 'true';
    let url = liked ? button.dataset.unlikeUrl : button.dataset.likeUrl;

    makeRequest(url, function () {
        if (this.status !== 200) {
            console.log('Ошибка:', this.status);
            return;
        }
        let data = JSON.parse(this.response);
        button.dataset.liked = data.liked;
        button.textContent = data.liked ? 'Анлайк' : 'Лайк';
        let counter = button.closest('.likes').querySelector('.like-count');
        counter.textContent = data.likes;
    });
}


window.addEventListener('load', () => {
    const buttons = document.querySelectorAll('.button_press');
    buttons.forEach(button => {
        button.addEventListener('click', onClick)
    });

    const likeButtons = document.querySelectorAll('.like-button');
    likeButtons.forEach(button => {
        button.addEventListener('click', onLikeClick);
    });
});
