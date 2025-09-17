
// fetch("https://pokeapi.co/api/v2/pokemon/rattata")
// .then(response => {
//     if(!response.ok) {
//         throw new Error("Could not fetch resource");
//     }
//     return response.json();
// })
// .then(data => console.log(data.name))
// .catch(
//     error => console.error(error)
// );



async function fetchData() {
    try {

        const pokemonName = document.getElementById("pokemonName").value.toLowerCase()
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`)
        const speciesResponse = await fetch(`https://pokeapi.co/api/v2/pokemon-species/${pokemonName}`)


        if (!response.ok && !speciesResponse.ok) {
            throw new Error("Could not fetch resource")
        }
        const data = await response.json()
        const speciesData = await speciesResponse.json()
        const pokemonPicture = data.sprites.front_default;
        const pokemonType = data.types[0].type.name;
        const pokemonEvolutionChain = speciesData.evolution_chain.url;

        const evolutionResponse = await fetch(pokemonEvolutionChain);

        if (!evolutionResponse.ok) {
            throw new Error("Could not get evolutions!!")
        }
        const evoData = await evolutionResponse.json();

        const nextEvolution = evoData.chain.evolves_to[0].species.name;
        const nextEvoResponse = await fetch(`https://pokeapi.co/api/v2/pokemon/${nextEvolution}`)
        if (!nextEvoResponse.ok) {
            throw new Error("Could not get evolution pic!!")
        }
        const nextEvoData = await nextEvoResponse.json();
        const nextEvoPic = nextEvoData.sprites.front_default;

        const imgElement = document.getElementById("pokemonPicture");
        const imgNextElement = document.getElementById("pokemonNextPicture");
        const pokemonInfo = document.getElementById("pokemonInfo");
        const typeElement = document.getElementById("pokemonType") 
        const evoElement = document.getElementById("pokemonEvolutions")

        imgElement.src = pokemonPicture;
        
        pokemonInfo.style.display = "block";
        typeElement.innerHTML = `Type: ${pokemonType}`
        if (pokemonName === nextEvolution) {
            evoElement.innerHTML = `No next evolution!`
            imgNextElement.style.display = "none"
        }else {
            evoElement.innerHTML = `Next: ${nextEvolution}`
            imgNextElement.src = nextEvoPic;}
    }
    catch(error) {
        console.error(error)
    }
}