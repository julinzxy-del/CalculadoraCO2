const RoutesDB = {
    routes: [
        { origin: 'São Paulo', dest: 'Rio de Janeiro', distance: 430 },
        { origin: 'São Paulo', dest: 'Belo Horizonte', distance: 586 },
        { origin: 'Rio de Janeiro', dest: 'Belo Horizonte', distance: 434 },
        { origin: 'São Paulo', dest: 'Brasília', distance: 1015 },
        { origin: 'Rio de Janeiro', dest: 'Brasília', distance: 1148 },
        { origin: 'Belo Horizonte', dest: 'Brasília', distance: 716 },
        { origin: 'São Paulo', dest: 'Salvador', distance: 1961 },
        { origin: 'Rio de Janeiro', dest: 'Salvador', distance: 1649 },
        { origin: 'Belo Horizonte', dest: 'Salvador', distance: 1372 },
        { origin: 'Brasília', dest: 'Salvador', distance: 1446 },
        { origin: 'São Paulo', dest: 'Curitiba', distance: 408 },
        { origin: 'Rio de Janeiro', dest: 'Curitiba', distance: 852 },
        { origin: 'Belo Horizonte', dest: 'Curitiba', distance: 1004 },
        { origin: 'Brasília', dest: 'Curitiba', distance: 1366 },
        { origin: 'Salvador', dest: 'Curitiba', distance: 2385 },
        { origin: 'São Paulo', dest: 'Porto Alegre', distance: 1131 },
        { origin: 'Rio de Janeiro', dest: 'Porto Alegre', distance: 1553 },
        { origin: 'Belo Horizonte', dest: 'Porto Alegre', distance: 1691 },
        { origin: 'Brasília', dest: 'Porto Alegre', distance: 2027 },
        { origin: 'Salvador', dest: 'Porto Alegre', distance: 2895 },
        { origin: 'Curitiba', dest: 'Porto Alegre', distance: 540 },
        { origin: 'São Paulo', dest: 'Recife', distance: 2651 },
        { origin: 'Rio de Janeiro', dest: 'Recife', distance: 2340 },
        { origin: 'Belo Horizonte', dest: 'Recife', distance: 2088 },
        { origin: 'Brasília', dest: 'Recife', distance: 2208 },
        { origin: 'Salvador', dest: 'Recife', distance: 839 },
        { origin: 'Curitiba', dest: 'Recife', distance: 3188 },
        { origin: 'Porto Alegre', dest: 'Recife', distance: 3685 },
        { origin: 'São Paulo', dest: 'Fortaleza', distance: 3127 },
        { origin: 'Rio de Janeiro', dest: 'Fortaleza', distance: 2808 },
        { origin: 'Belo Horizonte', dest: 'Fortaleza', distance: 2527 },
        { origin: 'Brasília', dest: 'Fortaleza', distance: 2200 },
        { origin: 'Salvador', dest: 'Fortaleza', distance: 1389 },
        { origin: 'Curitiba', dest: 'Fortaleza', distance: 3547 },
        { origin: 'Porto Alegre', dest: 'Fortaleza', distance: 4037 },
        { origin: 'Recife', dest: 'Fortaleza', distance: 800 },
        { origin: 'São Paulo', dest: 'Manaus', distance: 3939 },
        { origin: 'Rio de Janeiro', dest: 'Manaus', distance: 4200 },
        { origin: 'Belo Horizonte', dest: 'Manaus', distance: 3440 },
        { origin: 'Brasília', dest: 'Manaus', distance: 1933 },
        { origin: 'Salvador', dest: 'Manaus', distance: 3250 },
        { origin: 'Curitiba', dest: 'Manaus', distance: 4350 },
        { origin: 'Porto Alegre', dest: 'Manaus', distance: 4850 },
        { origin: 'Recife', dest: 'Manaus', distance: 4300 },
        { origin: 'Fortaleza', dest: 'Manaus', distance: 3700 }
    ],
    getAllCities() {
        const cities = new Set();
        this.routes.forEach(route => {
            cities.add(route.origin);
            cities.add(route.dest);
        });
        return Array.from(cities).sort();
    },
    findDistance(origin, dest) {
        const route = this.routes.find(r => r.origin === origin && r.dest === dest);
        return route ? route.distance : null;
    }
};