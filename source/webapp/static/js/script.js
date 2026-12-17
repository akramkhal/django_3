let inputA = document.getElementById('number-a');
let inputB = document.getElementById('number-b');
let result = document.getElementById('result');


function getCookie(name) {
    let cookieValue = null;
    if (document.cookie && document.cookie !== '') {
        const cookies = document.cookie.split(';');
        for (let i = 0; i < cookies.length; i++) {
            const cookie = cookies[i].trim();
            if (cookie.substring(0, name.length + 1) === (name + '=')) {
                cookieValue = decodeURIComponent(cookie.substring(name.length + 1));
                break;
            }
        }
    }
    return cookieValue;
}


function showResult(text, isError) {
    result.textContent = text;
    result.classList.remove('success', 'error');
    if (isError) {
        result.classList.add('error');
    } else {
        result.classList.add('success');
    }
}


function onResponse() {
    if (this.status === 200) {
        let data = JSON.parse(this.response);
        showResult(`Ответ: ${data.answer}`, false);
    } else if (this.status === 400) {
        let data = JSON.parse(this.response);
        showResult(`Ошибка: ${data.error}`, true);
    } else {
        showResult(`Ошибка: сервер ответил ${this.status}`, true);
    }
}


function calculate(url) {
    let data = {
        A: parseFloat(inputA.value),
        B: parseFloat(inputB.value)
    };

    let xhr = new XMLHttpRequest();
    xhr.onload = onResponse;
    xhr.onerror = function () {
        showResult('Ошибка: не удалось подключиться к серверу', true);
    };
    xhr.open('POST', url);
    xhr.setRequestHeader('Content-Type', 'application/json');
    xhr.setRequestHeader('X-CSRFToken', getCookie('csrftoken'));
    xhr.send(JSON.stringify(data));
}


window.addEventListener('load', function () {
    document.getElementById('add-btn').addEventListener('click', function () {
        calculate('/add/');
    });
    document.getElementById('subtract-btn').addEventListener('click', function () {
        calculate('/subtract/');
    });
    document.getElementById('multiply-btn').addEventListener('click', function () {
        calculate('/multiply/');
    });
    document.getElementById('divide-btn').addEventListener('click', function () {
        calculate('/divide/');
    });
});
