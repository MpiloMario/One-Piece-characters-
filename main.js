const charac = document.querySelector("#character");

async function OnepieceChar() {
    const response = await fetch("https://api.api-onepiece.com/v2/characters/en");
    const data = await response.json();
    data.forEach(character => {
        const characterCard = document.createElement("section");
        characterCard.className = "character-card";
        let charaHTML =`<h2>${character.name}</h2>`;
      if (character.job) {
                charaHTML += `<p><strong>Role:</strong> ${character.job}</p>`;
            }
            if (character.crew) {
                charaHTML += `<p><strong>Crew:</strong> ${character.crew.name}</p>`;
            }
            if (character.age) {
                charaHTML += `<p><strong>Age:</strong> ${character.age}</p>`;
            }
            if (character.bounty) {
                charaHTML += `<p><strong>Bounty:</strong> ${character.bounty}</p>`;
            }
            if (character.fruit) {
                charaHTML += `<p><strong>Devil Fruit:</strong> ${character.fruit.name}</p>`;
            }
            if (character.serie) {
                charaHTML += `<p><strong>Saga:</strong> ${character.serie}</p>`;
            }
            
            characterCard.innerHTML += charaHTML;
            charac.appendChild(characterCard);
    });
}
document.addEventListener("DOMContentLoaded", OnepieceChar);