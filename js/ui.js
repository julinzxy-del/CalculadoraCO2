const UI = {
    formatNumber(num) {
        return num.toFixed(2);
    },
    formatCurrency(num) {
        return 'R$ ' + this.formatNumber(num);
    },
    renderResults(data) {
        const div = document.getElementById('emission-result');
        div.innerHTML = `<p>Emissão de CO₂: ${this.formatNumber(data.emission)} kg</p>`;
        document.getElementById('results').classList.remove('hidden');
    },
    renderComparison(data) {
        const div = document.getElementById('comparison-result');
        let html = '<ul>';
        for (const mode in data.savings) {
            html += `<li>${mode}: economia de ${this.formatNumber(data.savings[mode])} kg CO₂</li>`;
        }
        html += '</ul>';
        div.innerHTML = html;
        document.getElementById('comparison').classList.remove('hidden');
    },
    renderCarbonCredits(data) {
        const div = document.getElementById('credits-result');
        div.innerHTML = `<p>Créditos necessários: ${this.formatNumber(data.credits)} toneladas</p>
        <p>Custo estimado: ${this.formatCurrency(data.price)}</p>`;
        document.getElementById('carbon-credits').classList.remove('hidden');
    },
    showLoading() {
        document.getElementById('carbon-form').style.opacity = '0.5';
        document.querySelector('button').disabled = true;
        document.querySelector('button').textContent = 'Calculando...';
    },
    hideLoading() {
        document.getElementById('carbon-form').style.opacity = '1';
        document.querySelector('button').disabled = false;
        document.querySelector('button').textContent = 'Calcular';
    }
};