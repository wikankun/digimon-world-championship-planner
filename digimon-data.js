const digimonData = {
    // Baby I
    "Zurumon": { stage: "Baby I", evolvesTo: [
        { name: "Kapurimon", requirements: "≥ 20 Machine-AP" },
        { name: "Pagumon", requirements: "≥ 20 Darkness-AP" },
        { name: "Motimon", requirements: "Passing time" }
    ]},
    "Choromon": { stage: "Baby I", evolvesTo: [
        { name: "Pagumon", requirements: "≥ 20 Darkness-AP" },
        { name: "Motimon", requirements: "≥ 20 Machine-AP" },
        { name: "Kapurimon", requirements: "Passing time" }
    ]},
    "Nyokimon": { stage: "Baby I", evolvesTo: [
        { name: "Pyocomon", requirements: "≥ 20 Insect-AP" },
        { name: "Koromon", requirements: "≥ 20 Dragon-AP" },
        { name: "Tanemon", requirements: "Passing time" }
    ]},
    "Babumon": { stage: "Baby I", evolvesTo: [
        { name: "Motimon", requirements: "≥ 20 Insect-AP" },
        { name: "Pyocomon", requirements: "≥ 20 Bird-AP" },
        { name: "Tanemon", requirements: "Passing time" }
    ]},
    "Pichimon": { stage: "Baby I", evolvesTo: [
        { name: "Pukamon", requirements: "≥ 20 Water-AP" },
        { name: "Tokomon", requirements: "Passing time" },
        { name: "Tsunomon", requirements: "≥ 20 Beast-AP" }
    ]},
    "Petitemon": { stage: "Baby I", evolvesTo: [
        { name: "BabyDmon", requirements: "Passing time" }
    ]},
    "Punimon": { stage: "Baby I", evolvesTo: [
        { name: "Pukamon", requirements: "≥ 20 Water-AP" },
        { name: "Nyaromon", requirements: "≥ 20 Beast-AP" },
        { name: "Petit Meramon", requirements: "Passing time" }
    ]},
    "Botamon": { stage: "Baby I", evolvesTo: [
        { name: "Tokomon", requirements: "≥ 20 Holy-AP" },
        { name: "Pagumon", requirements: "≥ 20 Darkness-AP" },
        { name: "Koromon", requirements: "Passing time" }
    ]},
    "Poyomon": { stage: "Baby I", evolvesTo: [
        { name: "Tokomon", requirements: "≥ 20 Holy-AP" },
        { name: "Motimon", requirements: "Passing time" },
        { name: "Pukamon", requirements: "≥ 20 Water-AP" },
        { name: "Nyaromon", requirements: "≥ 20 Beast-AP" }
    ]},
    "Mokumon": { stage: "Baby I", evolvesTo: [
        { name: "Kapurimon", requirements: "≥ 20 Machine-AP" },
        { name: "Petit Meramon", requirements: "Passing time" },
        { name: "Koromon", requirements: "≥ 20 Dragon-AP" },
        { name: "Sunmon", requirements: "≥ 20 Holy-AP" }
    ]},
    "Yukimi Botamon": { stage: "Baby I", evolvesTo: [
        { name: "Tsunomon", requirements: "≥ 20 Beast-AP" },
        { name: "Moonmon", requirements: "≥ 20 Darkness-AP" },
        { name: "Nyaromon", requirements: "Passing time" }
    ]},
    "Yuramon": { stage: "Baby I", evolvesTo: [
        { name: "Petit Meramon", requirements: "≥ 20 Machine-AP" },
        { name: "Koromon", requirements: "≥ 20 Dragon-AP" },
        { name: "Tanemon", requirements: "Passing time" }
    ]},

    // Baby II
    "Kapurimon": { stage: "Baby II", evolvesTo: [
        { name: "Armadimon", requirements: "≥ 3 Battles" },
        { name: "Gotsumon", requirements: "≥ 20 Machine-AP" },
        { name: "Toy Agumon", requirements: "≥ 20 Dragon-AP" },
        { name: "Hagurumon", requirements: "Passing time" }
    ]},
    "Koromon": { stage: "Baby II", evolvesTo: [
        { name: "V-mon", requirements: "≥ 20 Dragon-AP, ≥ 3 Battles" },
        { name: "Yuki Agumon", requirements: "≥ 20 Water-AP" },
        { name: "Black Agumon", requirements: "≥ 20 Darkness-AP" },
        { name: "Agumon", requirements: "≥ 3 Battles" },
        { name: "Toy Agumon", requirements: "Passing time" }
    ]},
    "Sunmon": { stage: "Baby II", evolvesTo: [
        { name: "Guilmon", requirements: "≥ 20 Dragon-AP" },
        { name: "Plotmon", requirements: "≥ 20 Holy-AP" },
        { name: "Coronamon", requirements: "Passing time" }
    ]},
    "Tanemon": { stage: "Baby II", evolvesTo: [
        { name: "Floramon", requirements: "≥ 20 Insect-AP" },
        { name: "Mushmon", requirements: "≥ 3 Penalties" },
        { name: "Alraumon", requirements: "≥ 3 Battles" },
        { name: "Palmon", requirements: "Passing time" }
    ]},
    "Tsunomon": { stage: "Baby II", evolvesTo: [
        { name: "Gaomon", requirements: "≥ 3 Battles" },
        { name: "Gabumon", requirements: "≥ 20 Beast-AP" },
        { name: "Psychemon", requirements: "≥ 20 Data-AP" },
        { name: "Elecmon", requirements: "Passing time" }
    ]},
    "Tokomon": { stage: "Baby II", evolvesTo: [
        { name: "V-mon", requirements: "≥ 20 Dragon-AP, ≥ 3 Battles" },
        { name: "Bakumon", requirements: "≥ 3 Battles" },
        { name: "Terriermon", requirements: "≥ 20 Beast-AP" },
        { name: "Patamon", requirements: "Passing time" }
    ]},
    "Nyaromon": { stage: "Baby II", evolvesTo: [
        { name: "Terriermon", requirements: "≥ 20 Beast-AP" },
        { name: "Plotmon", requirements: "≥ 3 Battles" },
        { name: "Gizamon", requirements: "≥ 20 Water-AP" },
        { name: "Renamon", requirements: "Passing time" }
    ]},
    "Pagumon": { stage: "Baby II", evolvesTo: [
        { name: "Gazimon", requirements: "≥ 20 Beast-AP" },
        { name: "Goburimon", requirements: "≥ 3 Battles" },
        { name: "Pico Devimon", requirements: "≥ 30 Darkness-AP" },
        { name: "Tsukaimon", requirements: "Passing time" }
    ]},
    "Pyocomon": { stage: "Baby II", evolvesTo: [
        { name: "Falcomon", requirements: "≥ 3 Battles" },
        { name: "Floramon", requirements: "≥ 20 Insect-AP" },
        { name: "Pico Devimon", requirements: "≥ 20 Darkness-AP" },
        { name: "Piyomon", requirements: "Passing time" }
    ]},
    "Pukamon": { stage: "Baby II", evolvesTo: [
        { name: "Gomamon", requirements: "≥ 3 Battles" },
        { name: "Kamemon", requirements: "≥ 20 Water-AP" },
        { name: "Yuki Agumon", requirements: "≥ 20 Dragon-AP" },
        { name: "Gizamon", requirements: "Passing time" }
    ]},
    "Petit Meramon": { stage: "Baby II", evolvesTo: [
        { name: "Guilmon", requirements: "≥ 20 Dragon-AP" },
        { name: "Coronamon", requirements: "≥ 4 Battles" },
        { name: "Pico Devimon", requirements: "≥ 20 Darkness-AP" },
        { name: "Candmon", requirements: "Passing time" }
    ]},
    "Babydmon": { stage: "Baby II", evolvesTo: [
        { name: "Otamamon", requirements: "≥ 3 Penalties" },
        { name: "Dracomon", requirements: "Passing time" }
    ]},
    "Moonmon": { stage: "Baby II", evolvesTo: [
        { name: "Gazimon", requirements: "≥ 20 Beast-AP" },
        { name: "Black Agumon", requirements: "≥ 3 Battles" },
        { name: "Lunamon", requirements: "Passing time" }
    ]},
    "Motimon": { stage: "Baby II", evolvesTo: [
        { name: "Kamemon", requirements: "≥ 20 Water-AP" },
        { name: "Tentomon", requirements: "≥ 20 Insect-AP" },
        { name: "Kunemon", requirements: "Passing time" }
    ]},

    // Child (Rookie)
    "Agumon": { stage: "Child", evolvesTo: [
        { name: "Geo Greymon", requirements: "≥ 20 Dragon-AP, ≥ 6 Battles" },
        { name: "Greymon", requirements: "≥ 6 Battles" },
        { name: "Sukamon", requirements: "≥ 4 Penalties" },
        { name: "Tyranomon", requirements: "Passing time" }
    ]},
    "Armadimon": { stage: "Child", evolvesTo: [
        { name: "Shellmon", requirements: "≥ 20 Water-AP" },
        { name: "Ankylomon", requirements: "≥ 20 Beast-AP" },
        { name: "Monochromon", requirements: "≥ 6 Battles" },
        { name: "Tortomon", requirements: "Passing time" }
    ]},
    "Alraumon": { stage: "Child", evolvesTo: [
        { name: "Red Veggiemon", requirements: "≥ 20 Insect-AP" },
        { name: "Kiwimon", requirements: "≥ 20 Bird-AP" },
        { name: "Youkomon", requirements: "≥ 6 Battles" },
        { name: "Wizarmon", requirements: "Passing time" }
    ]},
    "Elecmon": { stage: "Child", evolvesTo: [
        { name: "Kyuubimon", requirements: "≥ 20 Beast-AP" },
        { name: "Thunder Ballmon", requirements: "≥ 20 Machine-AP" },
        { name: "Kentarumon", requirements: "≥ 4 Battles" },
        { name: "Red Veggiemon", requirements: "Passing time" }
    ]},
    "Otamamon": { stage: "Child", evolvesTo: [
        { name: "Gekomon", requirements: "≥ 20 Water-AP" },
        { name: "Gesomon", requirements: "≥ 4 Battles" },
        { name: "Raremon", requirements: "Passing time" }
    ]},
    "Gaomon": { stage: "Child", evolvesTo: [
        { name: "Kentarumon", requirements: "≥ 20 Beast-AP" },
        { name: "Gaogamon", requirements: "≥ 6 Battles" },
        { name: "Galgomon", requirements: "Passing time" }
    ]},
    "Gazimon": { stage: "Child", evolvesTo: [
        { name: "Devidramon", requirements: "≥ 20 Darkness-AP, ≥ 6 Battles" },
        { name: "Garurumon (Virus)", requirements: "≥ 20 Beast-AP" },
        { name: "Numemon", requirements: "≥ 4 Penalties" },
        { name: "Lynxmon", requirements: "Passing time" }
    ]},
    "Gabumon": { stage: "Child", evolvesTo: [
        { name: "Ikkakumon", requirements: "≥ 20 Water-AP" },
        { name: "Garurumon (Virus)", requirements: "≥ 20 Virus-AP" },
        { name: "Gurumon", requirements: "≥ 6 Battles" },
        { name: "Garurumon", requirements: "Passing time" }
    ]},
    "Kamemon": { stage: "Child", evolvesTo: [
        { name: "Tortomon", requirements: "≥ 20 Water-AP" },
        { name: "Icemon", requirements: "≥ 20 Machine-AP" },
        { name: "Ikkakumon", requirements: "≥ 6 Battles" },
        { name: "Shellmon", requirements: "Passing time" }
    ]},
    "Gizamon": { stage: "Child", evolvesTo: [
        { name: "Seadramon", requirements: "≥ 20 Darkness-AP" },
        { name: "Shellmon", requirements: "≥ 20 Water-AP" },
        { name: "Devidramon", requirements: "≥ 6 Battles" },
        { name: "Gesomon", requirements: "Passing time" }
    ]},
    "Candmon": { stage: "Child", evolvesTo: [
        { name: "Meramon", requirements: "≥ 6 Battles" },
        { name: "Clockmon", requirements: "≥ 20 Machine-AP, ≥ 1 Egg-Revert" },
        { name: "Red Veggiemon", requirements: "≥ 4 Penalties, Time" },
        { name: "Lynxmon", requirements: "Passing time" }
    ]},
    "Guilmon": { stage: "Child", evolvesTo: [
        { name: "Growmon", requirements: "≥ 6 Battles" },
        { name: "Meramon", requirements: "≥ 20 Machine-AP" },
        { name: "Geremon", requirements: "≥ 4 Penalties, Time" },
        { name: "Dark Tyranomon", requirements: "Passing time" }
    ]},
    "Kunemon": { stage: "Child", evolvesTo: [
        { name: "Kabuterimon", requirements: "≥ 20 Insect-AP" },
        { name: "Thunder Ballmon", requirements: "≥ 20 Machine-AP" },
        { name: "Red Veggiemon", requirements: "≥ 10 Virus-AP" },
        { name: "Veggiemon", requirements: "Passing time" }
    ]},
    "Black Agumon": { stage: "Child", evolvesTo: [
        { name: "Greymon", requirements: "≥ 6 Battles" },
        { name: "Devidramon", requirements: "≥ 20 Darkness-AP" },
        { name: "Dark Tyranomon", requirements: "≥ 20 Dragon-AP" },
        { name: "Monochromon", requirements: "Passing time" }
    ]},
    "Gotsumon": { stage: "Child", evolvesTo: [
        { name: "Guardromon", requirements: "≥ 6 Battles" },
        { name: "Starmon", requirements: "≥ 20 Machine-AP" },
        { name: "Icemon", requirements: "≥ 20 Water-AP" },
        { name: "Geremon", requirements: "Passing time" }
    ]},
    "Goblimon": { stage: "Child", evolvesTo: [
        { name: "Kentarumon", requirements: "≥ 20 Beast-AP" },
        { name: "Wizarmon", requirements: "≥ 10 Data-AP" },
        { name: "Devimon", requirements: "≥ 6 Battles" },
        { name: "Ogremon", requirements: "Passing time" }
    ]},
    "Gomamon": { stage: "Child", evolvesTo: [
        { name: "Ikkakumon", requirements: "≥ 6 Battles" },
        { name: "Gururumon", requirements: "≥ 20 Beast-AP" },
        { name: "Yukidarumon", requirements: "≥ 20 Water-AP" },
        { name: "Mojamon", requirements: "Passing time" }
    ]},
    "Coronamon": { stage: "Child", evolvesTo: [
        { name: "Firamon", requirements: "≥ 5 Battles" },
        { name: "Meramon", requirements: "≥ 20 Machine-AP" },
        { name: "Lynxmon", requirements: "Passing time" }
    ]},
    "Psychemon": { stage: "Child", evolvesTo: [
        { name: "Gururumon", requirements: "≥ 6 Battles" },
        { name: "Youkomon", requirements: "≥ 20 Beast-AP" },
        { name: "Starmon", requirements: "Passing time" }
    ]},
    "Tsukaimon": { stage: "Child", evolvesTo: [
        { name: "Sabirdramon", requirements: "≥ 20 Bird-AP" },
        { name: "Wizarmon", requirements: "≥ 20 Darkness-AP" },
        { name: "Devimon", requirements: "≥ 6 Battles" },
        { name: "Bakemon", requirements: "Passing time" }
    ]},
    "Terriermon": { stage: "Child", evolvesTo: [
        { name: "D'arcmon", requirements: "≥ 20 Holy-AP" },
        { name: "Unimon", requirements: "≥ 20 Beast-AP" },
        { name: "Galgomon", requirements: "≥ 6 Battles" },
        { name: "Tailmon", requirements: "Passing time" }
    ]},
    "Tentomon": { stage: "Child", evolvesTo: [
        { name: "Kabuterimon", requirements: "≥ 6 Battles" },
        { name: "Kuwagamon", requirements: "≥ 20 Insect-AP" },
        { name: "Woodmon", requirements: "≥ 4 Penalties" },
        { name: "Togemon", requirements: "Passing time" }
    ]},
    "Toy Agumon": { stage: "Child", evolvesTo: [
        { name: "Meramon", requirements: "≥ 20 Dragon-AP" },
        { name: "Clockmon", requirements: "≥ 20 Machine-AP" },
        { name: "Starmon", requirements: "≥ 20 Holy-AP" },
        { name: "Sukamon", requirements: "Passing time" }
    ]},
    "Dracomon": { stage: "Child", evolvesTo: [
        { name: "Coredramon (Vaccine)", requirements: "≥ 30 Vaccine-AP, ≥ 5 Battles" },
        { name: "Coredramon (Virus)", requirements: "≥ 30 Virus-AP, ≥ 5 Battles" },
        { name: "Dark Tyranomon", requirements: "Passing time" }
    ]},
    "Bakumon": { stage: "Child", evolvesTo: [
        { name: "Sorcerymon", requirements: "≥ 20 Holy-AP" },
        { name: "Unimon", requirements: "≥ 20 Beast-AP" },
        { name: "D'Arcmon", requirements: "≥ 6 Battles" },
        { name: "Bakemon", requirements: "Passing time" }
    ]},
    "Hagurumon": { stage: "Child", evolvesTo: [
        { name: "Guardromon", requirements: "≥ 6 Battles" },
        { name: "Clockmon", requirements: "≥ 20 Machine-AP" },
        { name: "Bakemon", requirements: "≥ 4 Penalties" },
        { name: "Starmon", requirements: "Passing time" }
    ]},
    "Patamon": { stage: "Child", evolvesTo: [
        { name: "Angemon", requirements: "≥ 6 Battles" },
        { name: "Wizarmon", requirements: "≥ 10 Data-AP" },
        { name: "Kentarumon", requirements: "≥ 20 Beast-AP" },
        { name: "Kyuubimon", requirements: "Passing time" }
    ]},
    "Palmon": { stage: "Child", evolvesTo: [
        { name: "Kiwimon", requirements: "≥ 20 Bird-AP" },
        { name: "Togemon", requirements: "≥ 20 Insect-AP" },
        { name: "Sukamon", requirements: "≥ 4 Penalties" },
        { name: "Veggiemon", requirements: "Passing time" }
    ]},
    "Pico Devimon": { stage: "Child", evolvesTo: [
        { name: "Devimon", requirements: "≥ 6 Battles" },
        { name: "Sabirdramon", requirements: "≥ 20 Darkness-AP" },
        { name: "Bakemon", requirements: "Passing time" }
    ]},
    "Piyomon": { stage: "Child", evolvesTo: [
        { name: "Airdramon", requirements: "≥ 20 Dragon-AP, ≥ 6 Battles" },
        { name: "Birdramon", requirements: "≥ 20 Bird-AP" },
        { name: "Sabirdramon", requirements: "≥ 20 Darkness-AP" },
        { name: "Akatorimon", requirements: "Passing time" }
    ]},
    "Falcomon": { stage: "Child", evolvesTo: [
        { name: "Peckmon", requirements: "≥ 6 Battles" },
        { name: "Airdramon", requirements: "≥ 20 Dragon-AP" },
        { name: "Bakemon", requirements: "≥ 4 Penalties" },
        { name: "Sabirdramon", requirements: "Passing time" }
    ]},
    "V-mon": { stage: "Child", evolvesTo: [
        { name: "V-dramon", requirements: "≥ 6 Battles" },
        { name: "Seadramon", requirements: "≥ 20 Water-AP" },
        { name: "Raremon", requirements: "≥ 4 Penalties" },
        { name: "Airdramon", requirements: "Passing time" }
    ]},
    "Plotmon": { stage: "Child", evolvesTo: [
        { name: "D'Arcmon", requirements: "≥ 6 Battles" },
        { name: "Angemon", requirements: "≥ 20 Holy-AP" },
        { name: "Unimon", requirements: "≥ 20 Beast-AP" },
        { name: "Tailmon", requirements: "Passing time" }
    ]},
    "Floramon": { stage: "Child", evolvesTo: [
        { name: "Youkomon", requirements: "≥ 6 Battles" },
        { name: "Togemon", requirements: "≥ 20 Insect-AP" },
        { name: "Angemon", requirements: "≥ 20 Holy-AP" },
        { name: "Veggiemon", requirements: "Passing time" }
    ]},
    "Mushmon": { stage: "Child", evolvesTo: [
        { name: "Kuwagamon", requirements: "≥ 6 Battles" },
        { name: "Woodmon", requirements: "≥ 20 Insect-AP" },
        { name: "Red Veggiemon", requirements: "Passing time" }
    ]},
    "Yuki Agumon": { stage: "Child", evolvesTo: [
        { name: "Ice Devimon", requirements: "≥ 6 Battles" },
        { name: "Seadramon", requirements: "≥ 20 Water-AP" },
        { name: "Bakemon", requirements: "≥ 4 Penalties" },
        { name: "Yukidarumon", requirements: "Passing time" }
    ]},
    "Lunamon": { stage: "Child", evolvesTo: [
        { name: "Lekismon", requirements: "≥ 5 Battles" },
        { name: "Yukidarumon", requirements: "≥ 20 Water-AP" },
        { name: "Tailmon", requirements: "Passing time" }
    ]},
    "Renamon": { stage: "Child", evolvesTo: [
        { name: "Leomon", requirements: "≥ 6 Battles, ≥ 1 Egg-Revert" },
        { name: "Youkomon", requirements: "≥ 20 Darkness-AP" },
        { name: "Kyuubimon", requirements: "≥ 20 Beast-AP" },
        { name: "Sukamon", requirements: "Passing time" }
    ]},

    // Adult (Champion)
    "Ice Devimon": { stage: "Adult", evolvesTo: [
        { name: "Blue Meramon", requirements: "≥ 10 Battles" },
        { name: "Crescemon", requirements: "≥ 40 Darkness-AP" },
        { name: "Lady Devimon", requirements: "Passing time" }
    ]},
    "Icemon": { stage: "Adult", evolvesTo: [
        { name: "Blue Meramon", requirements: "≥ 40 Machine-AP" },
        { name: "Hangyomon", requirements: "≥ 40 Water-AP" },
        { name: "Big Mamemon", requirements: "Passing time" }
    ]},
    "Akatorimon": { stage: "Adult", evolvesTo: [
        { name: "Garudamon", requirements: "≥ 40 Bird-AP, ≥ 8 Battles" },
        { name: "Phantomon", requirements: "≥ 40 Darkness-AP" },
        { name: "Deramon", requirements: "Passing time" }
    ]},
    "Ankylomon": { stage: "Adult", evolvesTo: [
        { name: "Triceramon", requirements: "≥ 8 Battles" },
        { name: "Anomalocarimon", requirements: "≥ 30 Water-AP" },
        { name: "Skull Greymon", requirements: "Passing time" }
    ]},
    "Ikkakumon": { stage: "Adult", evolvesTo: [
        { name: "Zudomon", requirements: "≥ 10 Battles, ≥ 50% Wins" },
        { name: "Whamon", requirements: "≥ 40 Water-AP" },
        { name: "Hangyomon", requirements: "Passing time" }
    ]},
    "Wizarmon": { stage: "Adult", evolvesTo: [
        { name: "Phantomon", requirements: "≥ 30 Darkness-AP" },
        { name: "Lady Devimon", requirements: "≥ 8 Battles" },
        { name: "Vademon", requirements: "Passing time" }
    ]},
    "Airdramon": { stage: "Adult", evolvesTo: [
        { name: "Sabirdramon", requirements: "≥ 40 Dragon-AP, ≥ 8 Battles" },
        { name: "Parotmon", requirements: "≥ 40 Bird-AP" },
        { name: "Deramon", requirements: "Passing time" }
    ]},
    "Angemon": { stage: "Adult", evolvesTo: [
        { name: "Holy Angemon", requirements: "≥ 10 Battles, ≥ 50% Wins" },
        { name: "Angewomon", requirements: "≥ 40 Holy-AP" },
        { name: "Piccolomon", requirements: "Passing time" }
    ]},
    "Ogremon": { stage: "Adult", evolvesTo: [
        { name: "Waru Monzeemon", requirements: "≥ 8 Battles" },
        { name: "Etemon", requirements: "≥ 4 Penalties" },
        { name: "Pandamon", requirements: "Passing time" }
    ]},
    "Gaogamon": { stage: "Adult", evolvesTo: [
        { name: "Mach Gaogamon", requirements: "≥ 10 Battles" },
        { name: "Were Garurumon", requirements: "≥ 40 Beast-AP" },
        { name: "Pandamon", requirements: "Passing time" }
    ]},
    "Kabuterimon": { stage: "Adult", evolvesTo: [
        { name: "Althur Kabuterimon", requirements: "≥ 40 Insect-AP, ≥ 8 Battles" },
        { name: "Anomalocarimon", requirements: "≥ 30 Water-AP" },
        { name: "Jureimon", requirements: "Passing time" }
    ]},
    "Guardromon": { stage: "Adult", evolvesTo: [
        { name: "Sabirdramon", requirements: "≥ 10 Battles, ≥ 50% Wins" },
        { name: "Andromon", requirements: "≥ 40 Machine-AP" },
        { name: "Big Mamemon", requirements: "Passing time" }
    ]},
    "Galgomon": { stage: "Adult", evolvesTo: [
        { name: "Rapidmon", requirements: "≥ 40 Beast-AP" },
        { name: "Black Rapidmon", requirements: "≥ 8 Battles" },
        { name: "Pandamon", requirements: "Passing time" }
    ]},
    "Garurumon": { stage: "Adult", evolvesTo: [
        { name: "Were Garurumon", requirements: "≥ 8 Battles" },
        { name: "Rapidmon", requirements: "≥ 40 Beast-AP" },
        { name: "Monzaemon", requirements: "Passing time" }
    ]},
    "Garurumon (Virus)": { stage: "Adult", evolvesTo: [
        { name: "Were Garurumon", requirements: "≥ 8 Battles" },
        { name: "Black Rapidmon", requirements: "≥ 40 Beast-AP" },
        { name: "Waru Monzaemon", requirements: "Passing time" }
    ]},
    "Kiwimon": { stage: "Adult", evolvesTo: [
        { name: "Parotmon", requirements: "≥ 40 Bird-AP" },
        { name: "Garudamon", requirements: "≥ 10 Battles" },
        { name: "Deramon", requirements: "Passing time" }
    ]},
    "Kyuubimon": { stage: "Adult", evolvesTo: [
        { name: "Garudamon", requirements: "≥ 40 Bird-AP, ≥ 8 Battles" },
        { name: "Monzaemon", requirements: "≥ 10 Battles" },
        { name: "Jureimon", requirements: "Passing time" }
    ]},
    "Growmon": { stage: "Adult", evolvesTo: [
        { name: "Metal Greymon (Virus)", requirements: "≥ 40 Virus-AP" },
        { name: "Megadramon", requirements: "≥ 10 Battles, ≥ 50% Wins" },
        { name: "Skull Greymon", requirements: "Passing time" }
    ]},
    "Gururumon": { stage: "Adult", evolvesTo: [
        { name: "Rapidmon", requirements: "≥ 40 Beast-AP" },
        { name: "Holy Angemon", requirements: "≥ 10 Battles, ≥ 50% Wins" },
        { name: "Mammon", requirements: "Passing time" }
    ]},
    "Greymon": { stage: "Adult", evolvesTo: [
        { name: "Metal Greymon (Virus)", requirements: "≥ 30 Vaccine-AP, ≥ 8 Battles" },
        { name: "Metal Greymon", requirements: "≥ 10 Battles" },
        { name: "Skull Greymon", requirements: "Passing time" }
    ]},
    "Clockmon": { stage: "Adult", evolvesTo: [
        { name: "Metal Tyranomon", requirements: "≥ 40 Dragon-AP, ≥ 8 Battles" },
        { name: "Big Mamemon", requirements: "≥ 40 Darkness-AP" },
        { name: "Mamemon", requirements: "Passing time" }
    ]},
    "Kuwagamon": { stage: "Adult", evolvesTo: [
        { name: "Ookuwamon", requirements: "≥ 40 Insect-AP, ≥ 8 Battles" },
        { name: "Jureimon", requirements: "Passing time" }
    ]},
    "Gekomon": { stage: "Adult", evolvesTo: [
        { name: "Tonosamagekomon", requirements: "≥ 40 Water-AP" },
        { name: "Whamon", requirements: "≥ 10 Battles, ≥ 50% Wins" },
        { name: "Hangyomon", requirements: "Passing time" }
    ]},
    "Gesomon": { stage: "Adult", evolvesTo: [
        { name: "Dagomon", requirements: "≥ 40 Water-AP" },
        { name: "Mega Seadramon", requirements: "≥ 8 Battles" },
        { name: "Vademon", requirements: "Passing time" }
    ]},
    "Geremon": { stage: "Adult", evolvesTo: [
        { name: "Super Starmon", requirements: "≥ 20 Darkness-AP" },
        { name: "Phantomon", requirements: "≥ 10 Battles" },
        { name: "Vademon", requirements: "Passing time" }
    ]},
    "Kentarumon": { stage: "Adult", evolvesTo: [
        { name: "Mach Gaogamon", requirements: "≥ 40 Beast-AP, ≥ 8 Battles" },
        { name: "Andromon", requirements: "≥ 40 Machine-AP" },
        { name: "Mammon", requirements: "Passing time" }
    ]},
    "Coredramon (Vaccine)": { stage: "Adult", evolvesTo: [
        { name: "Wingdramon", requirements: "≥ 10 Battles, ≥ 50% Wins" },
        { name: "Cyberdramon", requirements: "Passing time" }
    ]},
    "Coredramon (Virus)": { stage: "Adult", evolvesTo: [
        { name: "Groundramon", requirements: "≥ 10 Battles, ≥ 50% Wins" },
        { name: "Triceramon", requirements: "Passing time" }
    ]},
    "Cockatrimon": { stage: "Adult", evolvesTo: [
        { name: "Piccolomon", requirements: "≥ 40 Holy-AP" },
        { name: "Parotmon", requirements: "≥ 40 Bird-AP" }
    ]},
    "Thunder Ballmon": { stage: "Adult", evolvesTo: [
        { name: "Big Mamemon", requirements: "≥ 40 Machine-AP" },
        { name: "Knightmon", requirements: "≥ 8 Battles" },
        { name: "Mamemon", requirements: "Passing time" }
    ]},
    "Shellmon": { stage: "Adult", evolvesTo: [
        { name: "Anomalocarimon", requirements: "≥ 40 Water-AP" },
        { name: "Triceramon", requirements: "≥ 8 Battles" },
        { name: "Tonosamagekomon", requirements: "Passing time" }
    ]},
    "Seadramon": { stage: "Adult", evolvesTo: [
        { name: "Mega Seadramon", requirements: "≥ 40 Water-AP, ≥ 8 Battles" },
        { name: "Megadramon", requirements: "≥ 10 Battles" },
        { name: "Dagomon", requirements: "Passing time" }
    ]},
    "Geo Greymon": { stage: "Adult", evolvesTo: [
        { name: "Rize Greymon", requirements: "≥ 10 Battles, ≥ 50% Wins" },
        { name: "Metal Greymon", requirements: "≥ 40 Dragon-AP" },
        { name: "Mammon", requirements: "Passing time" }
    ]},
    "Sukamon": { stage: "Adult", evolvesTo: [
        { name: "Etemon", requirements: "≥ 8 Battles" },
        { name: "Super Starmon", requirements: "≥ 40 Machine-AP" },
        { name: "Garbamon", requirements: "Passing time" }
    ]},
    "Starmon": { stage: "Adult", evolvesTo: [
        { name: "Super Starmon", requirements: "≥ 40 Machine-AP" },
        { name: "Vademon", requirements: "Passing time" }
    ]},
    "Sabirdramon": { stage: "Adult", evolvesTo: [
        { name: "Cyberdramon", requirements: "≥ 10 Battles" },
        { name: "Yatagaramon", requirements: "≥ 40 Bird-AP" },
        { name: "Phantomon", requirements: "Passing time" }
    ]},
    "Sorcerymon": { stage: "Adult", evolvesTo: [
        { name: "Angewomon", requirements: "≥ 40 Holy-AP" },
        { name: "Phantomon", requirements: "≥ 40 Darkness-AP" },
        { name: "Piccolomon", requirements: "Passing time" }
    ]},
    "Dark Tyranomon": { stage: "Adult", evolvesTo: [
        { name: "Metal Greymon (Virus)", requirements: "≥ 40 Dragon-AP, ≥ 8 Battles" },
        { name: "Megadramon", requirements: "≥ 40 Machine-AP, ≥ 10 Battles, ≥ 50% Wins" },
        { name: "Metal Tyranomon", requirements: "Passing time" }
    ]},
    "D'arcmon": { stage: "Adult", evolvesTo: [
        { name: "Lady Devimon", requirements: "≥ 20 Darkness-AP, ≥ 10 Battles, ≥ 50% Wins" },
        { name: "Angewomon", requirements: "≥ 40 Holy-AP" },
        { name: "Piccolomon", requirements: "Passing time" }
    ]},
    "Tyranomon": { stage: "Adult", evolvesTo: [
        { name: "Metal Greymon", requirements: "≥ 10 Battles" },
        { name: "Metal Tyranomon", requirements: "≥ 40 Machine-AP, ≥ 8 Battles" },
        { name: "Skull Greymon", requirements: "Passing time" }
    ]},
    "Tailmon": { stage: "Adult", evolvesTo: [
        { name: "Holy Angemon", requirements: "≥ 40 Holy-AP" },
        { name: "Were Garurumon", requirements: "≥ 40 Beast-AP" },
        { name: "Pandamon", requirements: "Passing time" }
    ]},
    "Devidramon": { stage: "Adult", evolvesTo: [
        { name: "Megadramon", requirements: "≥ 10 Battles, ≥ 50% Wins" },
        { name: "Cyberdramon", requirements: "≥ 40 Machine-AP" },
        { name: "Skull Greymon", requirements: "Passing time" }
    ]},
    "Devimon": { stage: "Adult", evolvesTo: [
        { name: "Death Meramon", requirements: "≥ 10 Battles, ≥ 50% Wins" },
        { name: "Lady Devimon", requirements: "≥ 40 Darkness-AP" },
        { name: "Phantomon", requirements: "Passing time" }
    ]},
    "Tortomon": { stage: "Adult", evolvesTo: [
        { name: "Zudomon", requirements: "≥ 8 Battles, ≥ 50% Wins" },
        { name: "Anomalocarimon", requirements: "≥ 40 Water-AP" },
        { name: "Skull Greymon", requirements: "Passing time" }
    ]},
    "Togemon": { stage: "Adult", evolvesTo: [
        { name: "Lilymon", requirements: "≥ 40 Insect-AP, ≥ 8 Battles" },
        { name: "Piccolomon", requirements: "≥ 40 Holy-AP" },
        { name: "Deramon", requirements: "Passing time" }
    ]},
    "Numemon": { stage: "Adult", evolvesTo: [
        { name: "Whamon", requirements: "≥ 40 Water-AP" },
        { name: "Garbamon", requirements: "Passing time" }
    ]},
    "Birdramon": { stage: "Adult", evolvesTo: [
        { name: "Yatagaramon", requirements: "≥ 40 Bird-AP" },
        { name: "Garudamon", requirements: "≥ 8 Battles" },
        { name: "Parotmon", requirements: "Passing time" }
    ]},
    "Bakemon": { stage: "Adult", evolvesTo: [
        { name: "Death Meramon", requirements: "≥ 10 Battles" },
        { name: "Phantomon", requirements: "Passing time" }
    ]},
    "Firamon": { stage: "Adult", evolvesTo: [
        { name: "Flaremon", requirements: "≥ 10 Battles" },
        { name: "Monzaemon", requirements: "Passing time" }
    ]},
    "V-dramon": { stage: "Adult", evolvesTo: [
        { name: "Cyberdramon", requirements: "≥ 10 Battles, ≥ 50% Wins" },
        { name: "Metal Greymon", requirements: "≥ 40 Dragon-AP" },
        { name: "Mammon", requirements: "Passing time" }
    ]},
    "Veggiemon": { stage: "Adult", evolvesTo: [
        { name: "Althur Kabuterimon", requirements: "≥ 10 Battles, ≥ 50% Wins" },
        { name: "Jureimon", requirements: "≥ 40 Insect-AP" },
        { name: "Vademon", requirements: "Passing time" }
    ]},
    "Peckmon": { stage: "Adult", evolvesTo: [
        { name: "Deramon", requirements: "≥ 40 Bird-AP" },
        { name: "Cyberdramon", requirements: "≥ 40 Machine-AP, ≥ 8 Battles" },
        { name: "Deramon", requirements: "Passing time" }
    ]},
    "Meramon": { stage: "Adult", evolvesTo: [
        { name: "Death Meramon", requirements: "≥ 10 Battles, ≥ 50% Wins" },
        { name: "Blue Meramon", requirements: "≥ 40 Machine-AP" },
        { name: "Etemon", requirements: "Passing time" }
    ]},
    "Mojamon": { stage: "Adult", evolvesTo: [
        { name: "Mammon", requirements: "≥ 40 Beast-AP" },
        { name: "Blue Meramon", requirements: "≥ 40 Water-AP" },
        { name: "Pandamon", requirements: "Passing time" }
    ]},
    "Monochromon": { stage: "Adult", evolvesTo: [
        { name: "Metal Tyranomon", requirements: "≥ 40 Dragon-AP" },
        { name: "Triceramon", requirements: "≥ 8 Battles" },
        { name: "Skull Greymon", requirements: "Passing time" }
    ]},
    "Yukidarumon": { stage: "Adult", evolvesTo: [
        { name: "Blue Meramon", requirements: "≥ 40 Machine-AP" },
        { name: "Monzaemon", requirements: "≥ 40 Beast-AP" },
        { name: "Pandamon", requirements: "Passing time" }
    ]},
    "Unimon": { stage: "Adult", evolvesTo: [
        { name: "Mach Gaogamon", requirements: "≥ 8 Battles, ≥ 50% Wins" },
        { name: "Rapidmon", requirements: "≥ 40 Beast-AP" },
        { name: "Mammon", requirements: "Passing time" }
    ]},
    "Youkomon": { stage: "Adult", evolvesTo: [
        { name: "Death Meramon", requirements: "≥ 10 Battles, ≥ 50% Wins" },
        { name: "Rapidmon", requirements: "≥ 40 Beast-AP" },
        { name: "Lady Devimon", requirements: "Passing time" }
    ]},
    "Lynxmon": { stage: "Adult", evolvesTo: [
        { name: "Flaremon", requirements: "≥ 40 Holy-AP, ≥ 8 Battles" },
        { name: "Black Rapidmon", requirements: "≥ 40 Beast-AP" },
        { name: "Monzaemon", requirements: "Passing time" }
    ]},
    "Raremon": { stage: "Adult", evolvesTo: [
        { name: "Dagomon", requirements: "≥ 40 Water-AP" },
        { name: "Garbamon", requirements: "Passing time" }
    ]},
    "Leomon": { stage: "Adult", evolvesTo: [
        { name: "Monzaemon", requirements: "≥ 10 Battles, ≥ 50% Wins" },
        { name: "Waru Monzaemon", requirements: "Passing time" }
    ]},
    "Lekismon": { stage: "Adult", evolvesTo: [
        { name: "Crescemon", requirements: "≥ 10 Battles" },
        { name: "Waru Monzaemon", requirements: "Passing time" }
    ]},
    "Red Veggiemon": { stage: "Adult", evolvesTo: [
        { name: "Jureimon", requirements: "≥ 40 Insect-AP" },
        { name: "Vademon", requirements: "Passing time" }
    ]},

    // Perfect (Ultimate)
    "Althur Kabuterimon": { stage: "Perfect", evolvesTo: [
        { name: "Hercules Kabuterimon", requirements: "≥ 60 Insect-AP, ≥ 18 Battles, ≥ 50% Wins, ≥ 1 Egg-Revert" }
    ]},
    "Anomalocarimon": { stage: "Perfect", evolvesTo: [
        { name: "Pukumon", requirements: "Passing time" }
    ]},
    "Andromon": { stage: "Perfect", evolvesTo: [
        { name: "High Andromon", requirements: "≥ 60 Machine-AP, ≥ 14 Battles, ≥ 50% Wins" }
    ]},
    "Wingdramon": { stage: "Perfect", evolvesTo: [
        { name: "Slayerdramon", requirements: "≥ 60 Vaccine-AP, ≥ 18 Battles, ≥ 1 Egg-Revert" }
    ]},
    "Etemon": { stage: "Perfect", evolvesTo: [
        { name: "Metal Etemon", requirements: "≥ 50 Virus-AP, ≥ 14 Battles, ≥ 50% Wins" }
    ]},
    "Angewomon": { stage: "Perfect", evolvesTo: [
        { name: "Hououmon", requirements: "≥ 40 Bird-AP, ≥ 1 Egg-Revert" },
        { name: "Valkyrimon", requirements: "≥ 50 Bird-AP, ≥ 12 Battles" }
    ]},
    "Ookuwamon": { stage: "Perfect", evolvesTo: [
        { name: "Gran Kuwagamon", requirements: "≥ 50 Insect-AP, ≥ 16 Battles, ≥ 50% Wins, ≥ 1 Egg-Revert" }
    ]},
    "Garbamon": { stage: "Perfect", evolvesTo: [
        { name: "Metal Etemon", requirements: "≥ 60 Virus-AP, ≥ 60 Machine-AP" }
    ]},
    "Garudamon": { stage: "Perfect", evolvesTo: [
        { name: "Hououmon", requirements: "≥ 50 Bird-AP, ≥ 16 Battles, ≥ 1 Egg-Revert" },
        { name: "Valkyrimon", requirements: "Passing time" }
    ]},
    "Groundramon": { stage: "Perfect", evolvesTo: [
        { name: "Breakdramon", requirements: "≥ 60 Virus-AP, ≥ 18 Battles, ≥ 1 Egg-Revert" }
    ]},
    "Crescemon": { stage: "Perfect", evolvesTo: [
        { name: "Dianamon", requirements: "≥ 40 Darkness-AP, ≥ 20 Battles, ≥ 50% Wins, ≥ 1 Egg-Revert" }
    ]},
    "Cyberdramon": { stage: "Perfect", evolvesTo: [
        { name: "Black War Greymon", requirements: "≥ 50 Virus-AP, ≥ 50 Dragon-AP, ≥ 18 Battles" },
        { name: "Imperialdramon", requirements: "≥ 50 Dragon-AP, ≥ 16 Battles, ≥ 50% Wins, ≥ 2 Egg-Reverts" }
    ]},
    "Jureimon": { stage: "Perfect", evolvesTo: [
        { name: "Pinocchimon", requirements: "≥ 60 Virus-AP, ≥ 60 Machine-AP" }
    ]},
    "Skull Greymon": { stage: "Perfect", evolvesTo: [
        { name: "Skull Mammon", requirements: "Passing time" }
    ]},
    "Zudomon": { stage: "Perfect", evolvesTo: [
        { name: "Vikemon", requirements: "≥ 60 Water-AP, ≥ 18 Battles, ≥ 50% Wins" }
    ]},
    "Super Starmon": { stage: "Perfect", evolvesTo: [
        { name: "Prince Mamemon", requirements: "Passing time" }
    ]},
    "Dagomon": { stage: "Perfect", evolvesTo: [
        { name: "Giga Seadramon", requirements: "≥ 40 Water-AP, ≥ 40 Machine-AP, ≥ 12 Battles" },
        { name: "Pukumon", requirements: "Passing time" }
    ]},
    "Death Meramon": { stage: "Perfect", evolvesTo: [
        { name: "Piemon", requirements: "≥ 30 Virus-AP, ≥ 18 Battles, ≥ 50% Wins" }
    ]},
    "Deramon": { stage: "Perfect", evolvesTo: [
        { name: "Prince Mamemon", requirements: "≥ 60 Data-AP, ≥ 12 Battles" }
    ]},
    "Tonosama Gekomon": { stage: "Perfect", evolvesTo: [
        { name: "Giga Seadramon", requirements: "≥ 3 Egg-Reverts" }
    ]},
    "Triceramon": { stage: "Perfect", evolvesTo: [
        { name: "Saint Galgomon", requirements: "≥ 60 Machine-AP, ≥ 18 Battles, ≥ 50% Wins" }
    ]},
    "Knightmon": { stage: "Perfect", evolvesTo: [
        { name: "Valkyrimon", requirements: "≥ 60 Bird-AP, ≥ 14 Battles" }
    ]},
    "Parotmon": { stage: "Perfect", evolvesTo: [
        { name: "Crossmon", requirements: "Passing time" }
    ]},
    "Hangyomon": { stage: "Perfect", evolvesTo: [
        { name: "Pukumon", requirements: "Passing time" }
    ]},
    "Pandamon": { stage: "Perfect", evolvesTo: [
        { name: "Mirage Gaogamon", requirements: "≥ 40 Beast-AP, ≥ 22 Battles, ≥ 50% Wins, ≥ 1 Egg-Revert" },
        { name: "Skull Mammon", requirements: "Passing time" }
    ]},
    "Big Mamemon": { stage: "Perfect", evolvesTo: [
        { name: "Prince Mamemon", requirements: "≥ 80 Machine-AP" }
    ]},
    "Piccolomon": { stage: "Perfect", evolvesTo: [
        { name: "Rosemon", requirements: "≥ 40 Data-AP, ≥ 60 Insect-AP, ≥ 1 Egg-Revert" }
    ]},
    "Phantomon": { stage: "Perfect", evolvesTo: [
        { name: "Pharaomon", requirements: "Passing time" }
    ]},
    "Black Rapidmon": { stage: "Perfect", evolvesTo: [
        { name: "Saint Galgomon", requirements: "≥ 20 Battles, ≥ 50% Wins" }
    ]},
    "Blue Meramon": { stage: "Perfect", evolvesTo: [
        { name: "Pharaomon", requirements: "≥ 16 Battles" }
    ]},
    "Flaremon": { stage: "Perfect", evolvesTo: [
        { name: "Apollomon", requirements: "≥ 40 Holy-AP, ≥ 20 Battles, ≥ 50% Wins, ≥ 1 Egg-Revert" }
    ]},
    "Holy Angemon": { stage: "Perfect", evolvesTo: [
        { name: "Hououmon", requirements: "≥ 60 Bird-AP, ≥ 16 Battles, ≥ 50% Wins, ≥ 1 Egg-Revert" }
    ]},
    "Whamon": { stage: "Perfect", evolvesTo: [
        { name: "Plesiomon", requirements: "≥ 60 Water-AP, ≥ 14 Battles" },
        { name: "Metal Seadramon", requirements: "≥ 10 Battles, ≥ 3 Egg-Reverts" }
    ]},
    "Mach Gaogamon": { stage: "Perfect", evolvesTo: [
        { name: "Mirage Gaogamon", requirements: "≥ 22 Battles, ≥ 50% Wins, ≥ 1 Egg-Revert" }
    ]},
    "Mamemon": { stage: "Perfect", evolvesTo: [
        { name: "Mugendramon", requirements: "≥ 40 Machine-AP, ≥ 5 Egg-Reverts" },
        { name: "Prince Mamemon", requirements: "≥ 80 Machine-AP" }
    ]},
    "Mammon": { stage: "Perfect", evolvesTo: [
        { name: "Skull Mammon", requirements: "Passing time" }
    ]},
    "Mega Seadramon": { stage: "Perfect", evolvesTo: [
        { name: "Metal Seadramon", requirements: "≥ 14 Battles, ≥ 50% Wins, ≥ 1 Egg-Revert" },
        { name: "Giga Seadramon", requirements: "≥ 50 Water-AP, ≥ 16 Battles" }
    ]},
    "Megadramon": { stage: "Perfect", evolvesTo: [
        { name: "Dukemon", requirements: "≥ 60 Virus-AP, ≥ 22 Battles, ≥ 50% Wins, ≥ 2 Egg-Reverts" }
    ]},
    "Metal Greymon": { stage: "Perfect", evolvesTo: [
        { name: "War Greymon", requirements: "≥ 60 Dragon-AP, ≥ 14 Battles, ≥ 50% Wins, ≥ 1 Egg-Revert" },
        { name: "Victory Greymon", requirements: "≥ 30 Battles, ≥ 50% Wins, ≥ 2 Egg-Reverts" }
    ]},
    "Metal Greymon (Virus)": { stage: "Perfect", evolvesTo: [
        { name: "Black War Greymon", requirements: "≥ 60 Dragon-AP, ≥ 14 Battles, ≥ 50% Wins, ≥ 1 Egg-Revert" }
    ]},
    "Metal Tyranomon": { stage: "Perfect", evolvesTo: [
        { name: "Mugendramon", requirements: "≥ 60 Virus-AP, ≥ 20 Battles, ≥ 50% Wins, ≥ 2 Egg-Reverts" }
    ]},
    "Monzaemon": { stage: "Perfect", evolvesTo: [
        { name: "Bantyo Leomon", requirements: "≥ 60 Beast-AP, ≥ 20 Battles, ≥ 70% Wins, ≥ 1 Egg-Revert" },
        { name: "Saber Leomon", requirements: "Passing time" }
    ]},
    "Yatagaramon": { stage: "Perfect", evolvesTo: [
        { name: "Hououmon", requirements: "≥ 60 Bird-AP, ≥ 12 Battles, ≥ 1 Egg-Revert" },
        { name: "Gryphomon", requirements: "Passing time" }
    ]},
    "Rize Greymon": { stage: "Perfect", evolvesTo: [
        { name: "Shine Greymon", requirements: "≥ 40 Vaccine-AP, ≥ 40 Dragon-AP, ≥ 18 Battles, ≥ 50% Wins, ≥ 1 Egg-Revert" },
        { name: "Victory Greymon", requirements: "≥ 30 Battles, ≥ 50% Wins, ≥ 2 Egg-Reverts" }
    ]},
    "Rapidmon": { stage: "Perfect", evolvesTo: [
        { name: "Saint Galgomon", requirements: "≥ 18 Battles, ≥ 70% Wins" }
    ]},
    "Lilymon": { stage: "Perfect", evolvesTo: [
        { name: "Rosemon", requirements: "≥ 70 Insect-AP, ≥ 14 Battles, ≥ 50% Wins" }
    ]},
    "Lady Devimon": { stage: "Perfect", evolvesTo: [
        { name: "Piemon", requirements: "≥ 60 Virus-AP, ≥ 60 Darkness-AP" }
    ]},
    "Were Garurumon": { stage: "Perfect", evolvesTo: [
        { name: "Metal Garurumon", requirements: "≥ 40 Data-AP, ≥ 20 Battles" },
        { name: "ZD Garurumon", requirements: "≥ 16 Battles, ≥ 50% Wins, ≥ 2 Egg-Reverts" }
    ]},
    "Were Garurumon (Black)": { stage: "Perfect", evolvesTo: [
        { name: "Metal Garurumon", requirements: "≥ 40 Virus-AP, ≥ 20 Battles" },
        { name: "ZD Garurumon", requirements: "≥ 16 Battles, ≥ 50% Wins, ≥ 2 Egg-Reverts" }
    ]},
    "Waru Monzeemon": { stage: "Perfect", evolvesTo: [
        { name: "Pinocchimon", requirements: "≥ 60 Darkness-AP, ≥ 60 Machine-AP" }
    ]},

    // Ultimate (Mega) - No further evolutions
    "Hercules Kabuterimon": { stage: "Ultimate", evolvesTo: [] },
    "High Andromon": { stage: "Ultimate", evolvesTo: [] },
    "Slayerdramon": { stage: "Ultimate", evolvesTo: [] },
    "Metal Etemon": { stage: "Ultimate", evolvesTo: [] },
    "Hououmon": { stage: "Ultimate", evolvesTo: [] },
    "Valkyrimon": { stage: "Ultimate", evolvesTo: [] },
    "Gran Kuwagamon": { stage: "Ultimate", evolvesTo: [] },
    "Breakdramon": { stage: "Ultimate", evolvesTo: [] },
    "Dianamon": { stage: "Ultimate", evolvesTo: [] },
    "Black War Greymon": { stage: "Ultimate", evolvesTo: [] },
    "Imperialdramon": { stage: "Ultimate", evolvesTo: [] },
    "Pinocchimon": { stage: "Ultimate", evolvesTo: [] },
    "Skull Mammon": { stage: "Ultimate", evolvesTo: [] },
    "Vikemon": { stage: "Ultimate", evolvesTo: [] },
    "Prince Mamemon": { stage: "Ultimate", evolvesTo: [] },
    "Giga Seadramon": { stage: "Ultimate", evolvesTo: [] },
    "Piemon": { stage: "Ultimate", evolvesTo: [] },
    "Saint Galgomon": { stage: "Ultimate", evolvesTo: [] },
    "Crossmon": { stage: "Ultimate", evolvesTo: [] },
    "Pukumon": { stage: "Ultimate", evolvesTo: [] },
    "Apollomon": { stage: "Ultimate", evolvesTo: [] },
    "Plesiomon": { stage: "Ultimate", evolvesTo: [] },
    "Metal Seadramon": { stage: "Ultimate", evolvesTo: [] },
    "Mirage Gaogamon": { stage: "Ultimate", evolvesTo: [] },
    "Mugendramon": { stage: "Ultimate", evolvesTo: [] },
    "Dukemon": { stage: "Ultimate", evolvesTo: [] },
    "War Greymon": { stage: "Ultimate", evolvesTo: [] },
    "Victory Greymon": { stage: "Ultimate", evolvesTo: [] },
    "Bantyo Leomon": { stage: "Ultimate", evolvesTo: [] },
    "Saber Leomon": { stage: "Ultimate", evolvesTo: [] },
    "Shine Greymon": { stage: "Ultimate", evolvesTo: [] },
    "Rosemon": { stage: "Ultimate", evolvesTo: [] },
    "Metal Garurumon": { stage: "Ultimate", evolvesTo: [] },
    "ZD Garurumon": { stage: "Ultimate", evolvesTo: [] },
    "Gryphomon": { stage: "Ultimate", evolvesTo: [] },
    "Pharaomon": { stage: "Ultimate", evolvesTo: [] }
};
