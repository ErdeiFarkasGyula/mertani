const quotientInput = document.getElementById('quotientInput');
const displayArea = document.getElementById('displayArea');
const finiteSumDisplay = document.getElementById('finiteSumDisplay');
const infiniteSumDisplay = document.getElementById('infiniteSumDisplay');

function calculateFirstNTerms(max_n) {
    const a1 = 1;
    const q = quotientInput.value;

    let terms = [];

    for (let n = 0; n < max_n; n++) {
        terms.push(a1 * Math.pow(q, n));
    }

    return terms;
}

function sumTerms(terms) {
    let sum = 0;
    for (let term of terms) {
        sum += term;
    }
    return sum;
}

quotientInput.addEventListener('input', () => {
    const terms = calculateFirstNTerms(10);
    displayArea.innerHTML = '';

    for (let i = 0; i < terms.length; i++) {
        let termElement = document.createElement('div');
        termElement.classList.add('zoldPirosGenyo');

        termElement.style.width = Math.abs(terms[i]) * 300 + 'px';

        if (i % 2 === 0) {
            termElement.style.backgroundColor = 'lightgreen';
        } else {
            termElement.style.backgroundColor = 'lightcoral';
        }

        termElement.textContent = 'q^' + i + ' = ' + terms[i].toFixed(3);
        displayArea.appendChild(termElement);
    }

    finiteSumDisplay.textContent = 'Finite Sum: ' + sumTerms(terms).toFixed(3);
    infiniteSumDisplay.textContent = 'Infinite Sum: ' + (terms[0] / (1 - quotientInput.value)).toFixed(3);
});