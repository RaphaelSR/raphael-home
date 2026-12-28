// Featured projects come first and are shown with an image.
export const projects = [
  { id: "vira", name: "Vira Reader", type: "app", host: "virareader.com" },
  { id: "cantinho", name: "Lotcraft", type: "tool", host: "lotcraft.app" },
  {
    id: "basilica",
    name: "Basílica de Nazaré",
    type: "study",
    host: "basilica.raphaelrocha.com",
  },
  {
    id: "flybrain",
    name: "Fly Brain Bench",
    type: "study",
    host: "flybrain.raphaelrocha.com",
  },
  {
    id: "geometry",
    name: "Geometry",
    type: "tool",
    host: "3d.raphaelrocha.com",
  },
  {
    id: "trivia",
    name: "Trivia",
    type: "game",
    host: "trivia.raphaelrocha.com",
  },
  {
    id: "mimica",
    name: "Mímica",
    type: "game",
    host: "mimica.raphaelrocha.com",
  },
  { id: "snake", name: "Snake", type: "game", host: "snake.raphaelrocha.com" },
];

export const projectUrl = ({ id, host }, language) =>
  id === "vira" && language === "pt"
    ? `https://${host}/pt/`
    : `https://${host}/`;
