const Calculator = {
    calculateEmission(distance, mode) {
        return distance * CONFIG.EMISSION_FACTORS[mode];
    },
    calculateAllModes(distance) {
        const emissions = {};
        CONFIG.TRANSPORT_MODES.forEach(mode => {
            emissions[mode] = this.calculateEmission(distance, mode);
        });
        return emissions;
    },
    calculateSavings(emissions) {
        const carEmission = emissions.car;
        const savings = {};
        CONFIG.TRANSPORT_MODES.forEach(mode => {
            if (mode !== 'car') {
                savings[mode] = carEmission - emissions[mode];
            }
        });
        return savings;
    },
    calculateCarbonCredits(emission) {
        return emission / 1000; // tons
    },
    estimateCreditPrice(credits) {
        return credits * CONFIG.CARBON_CREDIT;
    }
};