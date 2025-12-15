document.addEventListener('DOMContentLoaded', () => {
    populateDatalist();
    setupDistanceAutofill();
    const form = document.getElementById('carbon-form');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const origin = document.getElementById('origin').value;
        const dest = document.getElementById('destination').value;
        const distance = parseFloat(document.getElementById('distance').value);
        const mode = document.querySelector('input[name="transport"]:checked').value;
        if (!origin || !dest || !distance || !mode) {
            alert('Preencha todos os campos');
            return;
        }
        UI.showLoading();
        setTimeout(() => {
            const emission = Calculator.calculateEmission(distance, mode);
            UI.renderResults({ emission });
            const allEmissions = Calculator.calculateAllModes(distance);
            const savings = Calculator.calculateSavings(allEmissions);
            UI.renderComparison({ savings });
            const credits = Calculator.calculateCarbonCredits(emission);
            const price = Calculator.estimateCreditPrice(credits);
            UI.renderCarbonCredits({ credits, price });
            UI.hideLoading();
        }, 1000); // simulated processing
    });
});