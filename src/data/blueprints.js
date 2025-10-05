// src/data/blueprints.js
export const BLUEPRINTS = [
  {
    id: "apolo11",
    name: "Apolo 11",
    recipe: ["moduloPunta", "moduloCuerpo", "moduloBase"],
    videoUrl: "https://www.youtube.com/embed/cwZb2mqId0A?autoplay=1",
  },
  {
    id: "issnode2",
    name: "ISS Node 2",
    recipe: ["moduloBase", "satelite", "panelSolar"],
    // agrego un video de la ISS oficial de NASA, por ejemplo el live feed interno
    videoUrl: "https://www.youtube.com/embed/iYmvCUonukw?autoplay=1", // Live Video from ISS (official) :contentReference[oaicite:0]{index=0}
  },
  {
    id: "hubble",
    name: "Hubble Space Telescope",
    recipe: ["moduloCuerpo", "moduloPunta", "panelSolar"],
    videoUrl: "https://www.youtube.com/embed/oAVjF_7ensg?autoplay=1",
  },
  {
    id: "voyager1",
    name: "Voyager 1",
    recipe: ["moduloBase", "satelite", "panelSolar"],
    videoUrl: "https://www.youtube.com/embed/LIAZWb9_si4?autoplay=1",
  },
  {
    id: "perseverance",
    name: "Perseverance (Pre-aterrizaje)",
    recipe: ["moduloCuerpo", "moduloBase", "panelSolar"],
    videoUrl: "https://www.youtube.com/embed/4czjS9h4Fpg?autoplay=1",
  },
  {
    id: "shuttle",
    name: "Space Shuttle",
    recipe: [
      "moduloPunta",
      "moduloCuerpo",
      "moduloBase",
      "tanqueExterno",
      "booster",
      "booster",
    ],
    videoUrl: "https://www.youtube.com/embed/SvaG0xDdP8g?autoplay=1",
  },
  {
    id: "artemis1",
    name: "Artemis I / Orion",
    recipe: ["moduloPunta", "moduloCuerpo", "moduloCuerpo", "moduloBase"],
    videoUrl: "https://www.youtube.com/embed/CMLD0Lp0JBg?autoplay=1", // Artemis I launch official NASA :contentReference[oaicite:1]{index=1}
  },
];
