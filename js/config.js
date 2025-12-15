const CONFIG = {
    EMISSION_FACTORS: {
        car: 0.12, // kg CO2 per km
        bus: 0.08,
        train: 0.04,
        plane: 0.25
    },
    TRANSPORT_MODES: ['car', 'bus', 'train', 'plane'],
    CARBON_CREDIT: 20 // R$ per ton
};

function populateDatalist() {
    const datalist = document.getElementById('cities');
    const cities = RoutesDB.getAllCities();
    cities.forEach(city => {
        const option = document.createElement('option');
        option.value = city;
        datalist.appendChild(option);
    });
}

function setupDistanceAutofill() {
    const origin = document.getElementById('origin');
    const dest = document.getElementById('destination');
    const distance = document.getElementById('distance');
    [origin, dest].forEach(input => {
        input.addEventListener('change', () => {
            const o = origin.value;
            const d = dest.value;
            if (o && d) {
                const dist = RoutesDB.findDistance(o, d);
                if (dist) distance.value = dist;
            }
        });
    });
}