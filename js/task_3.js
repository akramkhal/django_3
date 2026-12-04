function askQuestion() {
    let answer = prompt('У квадратного стола отпилили один угол. Сколько теперь ' +
        'углов у него стало?');
    if (answer === null) {
        answer = '';
    }
    answer = answer.trim().toLowerCase();

    if (answer === '5' || answer === 'пять') {
        alert('Ответ верный');
    } else {
        alert('Ответ неверный');
    }
}

askQuestion();