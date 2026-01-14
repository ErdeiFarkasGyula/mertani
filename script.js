const quotientInput = document.getElementById('quotientInput');

function calculateFirstNTerms(max_n) {
    const a1 = 1;
    const q = quotientInput.value;

    let terms = [];

    for (let n = 0; n < max_n; n++) {
        terms.push(a1 * Math.pow(q, n));
    }

    return terms;
}

quotientInput.addEventListener('input', () => {
    const terms = calculateFirstNTerms(10);
    console.log('First 10 terms:', terms);
});