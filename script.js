const starterData = {
  bulbasaur: {
    region: "Kanto classic",
    name: "Bulbasaur",
    description:
      "A composed partner built for trainers who like control, timing, and slow pressure.",
    power: "68%",
    speed: "55%",
    defense: "80%",
    tags: ["Leech Seed pressure", "Status control", "Balanced growth"],
    accent: "#69d98d",
  },
  charmander: {
    region: "Kanto blaze",
    name: "Charmander",
    description:
      "A high-risk pick with momentum, direct damage, and the confidence to force the pace.",
    power: "84%",
    speed: "76%",
    defense: "48%",
    tags: ["Fast offense", "Late-game sweep", "Pure momentum"],
    accent: "#ff5a4f",
  },
  squirtle: {
    region: "Kanto tide",
    name: "Squirtle",
    description:
      "A dependable battler for trainers who win through patience, defense, and smart counters.",
    power: "62%",
    speed: "58%",
    defense: "86%",
    tags: ["Defensive shell", "Reliable setup", "Steady pressure"],
    accent: "#47a9ff",
  },
};

const spotlight = {
  region: document.getElementById("spotlight-region"),
  name: document.getElementById("spotlight-name"),
  description: document.getElementById("spotlight-description"),
  power: document.getElementById("meter-power"),
  speed: document.getElementById("meter-speed"),
  defense: document.getElementById("meter-defense"),
  tags: document.getElementById("spotlight-tags"),
  panel: document.getElementById("starter-spotlight"),
};

const cards = document.querySelectorAll(".starter-card");

function renderStarter(starterKey) {
  const starter = starterData[starterKey];
  if (!starter) {
    return;
  }

  spotlight.region.textContent = starter.region;
  spotlight.name.textContent = starter.name;
  spotlight.description.textContent = starter.description;
  spotlight.power.style.width = starter.power;
  spotlight.speed.style.width = starter.speed;
  spotlight.defense.style.width = starter.defense;
  spotlight.panel.style.boxShadow = `0 20px 80px ${starter.accent}22`;
  spotlight.panel.style.borderColor = `${starter.accent}66`;

  spotlight.tags.innerHTML = "";
  starter.tags.forEach((tag) => {
    const item = document.createElement("li");
    item.textContent = tag;
    spotlight.tags.appendChild(item);
  });

  cards.forEach((card) => {
    const isActive = card.dataset.starter === starterKey;
    card.classList.toggle("is-active", isActive);
    card.setAttribute("aria-selected", String(isActive));
  });
}

cards.forEach((card) => {
  card.addEventListener("click", () => renderStarter(card.dataset.starter));
});
