// Background color toggle functionality
const backgroundBtn = document.getElementById('background-btn');
backgroundBtn.addEventListener('click', () => {
    if (document.body.style.backgroundColor === 'blue') {
        document.body.style.backgroundColor = 'green';
    } else {
        document.body.style.backgroundColor = 'blue';
    }
});

// Original blocking version (before web worker)
const sumBtn = document.getElementById('sum-btn');
sumBtn.addEventListener('click', () => {
    let sum = 0;
    for (let i = 1; i <= 10000000000; i++) { // 10 billion
        sum += i;
    }
    alert(`The final sum is ${sum}`);
});