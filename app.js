// DOM Elements
const searchInput = document.getElementById('search-input');
const suggestionsContainer = document.getElementById('suggestions');
const searchSection = document.getElementById('search-section');
const resultSection = document.getElementById('result-section');
const backBtn = document.getElementById('back-btn');
const priorEvolutionContainer = document.getElementById('prior-evolution');
const succeedingEvolutionContainer = document.getElementById('succeeding-evolution');
const currentName = document.getElementById('current-name');
const currentStage = document.getElementById('current-stage');

// Build prior evolution map
function buildPriorEvolutionMap() {
    const priorMap = {};

    for (const [digimonName, data] of Object.entries(digimonData)) {
        if (data.evolvesTo) {
            data.evolvesTo.forEach(evolution => {
                if (!priorMap[evolution.name]) {
                    priorMap[evolution.name] = [];
                }
                priorMap[evolution.name].push({
                    from: digimonName,
                    requirements: evolution.requirements
                });
            });
        }
    }

    return priorMap;
}

const priorEvolutionMap = buildPriorEvolutionMap();

// Get all digimon names
function getAllDigimonNames() {
    return Object.keys(digimonData).sort();
}

// Filter digimon based on search query (name or stage)
function filterDigimon(query) {
    const allDigimon = getAllDigimonNames();
    const lowerQuery = query.toLowerCase();

    if (!query) {
        return allDigimon;
    }

    return allDigimon.filter(name => {
        const matchesName = name.toLowerCase().includes(lowerQuery);
        const matchesStage = digimonData[name].stage.toLowerCase().includes(lowerQuery);
        return matchesName || matchesStage;
    });
}

// Show suggestions
function showSuggestions(digimonList) {
    if (digimonList.length === 0) {
        suggestionsContainer.classList.remove('show');
        return;
    }

    suggestionsContainer.innerHTML = '';
    digimonList.forEach(name => {
        const div = document.createElement('div');
        div.className = 'suggestion-item';
        div.innerHTML = `
            <div class="name">${name}</div>
            <div class="stage">${digimonData[name].stage}</div>
        `;
        div.addEventListener('click', () => selectDigimon(name));
        suggestionsContainer.appendChild(div);
    });

    suggestionsContainer.classList.add('show');
}

// Select a digimon
function selectDigimon(name) {
    searchInput.value = name;
    suggestionsContainer.classList.remove('show');
    showDigimonDetails(name);
}

// Show digimon details
function showDigimonDetails(name) {
    const digimon = digimonData[name];
    if (!digimon) return;

    // Update current digimon info
    currentName.textContent = name;
    currentStage.textContent = digimon.stage;

    // Clear previous results
    priorEvolutionContainer.innerHTML = '';
    succeedingEvolutionContainer.innerHTML = '';

    // Show prior evolution
    showPriorEvolution(name);

    // Show succeeding evolution
    showSucceedingEvolution(name);

    // Switch views
    searchSection.classList.add('hidden');
    resultSection.classList.remove('hidden');
}

// Show prior evolution
function showPriorEvolution(name) {
    const priorEvolutions = priorEvolutionMap[name];

    if (!priorEvolutions || priorEvolutions.length === 0) {
        priorEvolutionContainer.innerHTML = '<div class="no-evolution">No prior evolution</div>';
        return;
    }

    priorEvolutions.forEach(evo => {
        const div = document.createElement('div');
        div.className = 'evolution-item';
        div.innerHTML = `
            <div class="name">${evo.from}</div>
            <div class="requirements"><strong>Requirements:</strong> ${evo.requirements}</div>
        `;
        div.addEventListener('click', () => selectDigimon(evo.from));
        priorEvolutionContainer.appendChild(div);
    });
}

// Show succeeding evolution
function showSucceedingEvolution(name) {
    const digimon = digimonData[name];

    if (!digimon.evolvesTo || digimon.evolvesTo.length === 0) {
        succeedingEvolutionContainer.innerHTML = '<div class="no-evolution">No further evolution</div>';
        return;
    }

    digimon.evolvesTo.forEach(evo => {
        const div = document.createElement('div');
        div.className = 'evolution-item';
        div.innerHTML = `
            <div class="name">${evo.name}</div>
            <div class="requirements"><strong>Requirements:</strong> ${evo.requirements}</div>
        `;
        div.addEventListener('click', () => selectDigimon(evo.name));
        succeedingEvolutionContainer.appendChild(div);
    });
}

// Go back to search
function goBackToSearch() {
    resultSection.classList.add('hidden');
    searchSection.classList.remove('hidden');
    searchInput.value = '';
    searchInput.focus();
}

// Event listeners
searchInput.addEventListener('focus', () => {
    const filtered = filterDigimon(searchInput.value.trim());
    showSuggestions(filtered);
});

searchInput.addEventListener('input', (e) => {
    const query = e.target.value.trim();
    const filtered = filterDigimon(query);
    showSuggestions(filtered);
});

searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const query = searchInput.value.trim();
        if (query) {
            const filtered = filterDigimon(query);
            if (filtered.length > 0) {
                selectDigimon(filtered[0]);
            }
        }
    }
});

backBtn.addEventListener('click', goBackToSearch);

// Close suggestions when clicking outside
document.addEventListener('click', (e) => {
    if (!searchInput.contains(e.target) && !suggestionsContainer.contains(e.target)) {
        suggestionsContainer.classList.remove('show');
    }
});

// Focus search input on page load
searchInput.focus();
