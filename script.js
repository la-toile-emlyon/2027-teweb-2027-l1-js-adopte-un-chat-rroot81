const cats = [
  {
    name: "Billy", age: 3, isAdopted: false,
    picture: "https://placecats.com/300/300"
  },
  {
    name: "Lucky", age: 1, isAdopted: false,
    picture: "https://placecats.com/300/301"
  },
  {
    name: "Symba", age: 4, isAdopted: false,
    picture: "https://placecats.com/300/302"
  },
  {
    name: "Léo", age: 2, isAdopted: false,
    picture: "https://placecats.com/300/303"
  },
  {
    name: "Milo", age: 1, isAdopted: false,
    picture: "https://placecats.com/300/304"
  },
  {
    name: "Charly", age: 6, isAdopted: false,
    picture: "https://placecats.com/300/305"
  },
];

// Écris ton code sous cette ligne

const catsCard = [];
const cards = document.querySelector(".cards");

cats.forEach((cat) => {

  const card = document.createElement("figure");
  card.classList.add("card");
  const name = document.createElement("h3");
  name.classList.add("card-title");
  const img = document.createElement("img");
  img.classList.add("card-img");
  const button = document.createElement("button");
  button.classList.add("card-button");
  const age = document.createElement("p");
  age.classList.add("card-age");
  const figcaption = document.createElement("figcaption");
  figcaption.classList.add('card-body');

  name.textContent = cat.name;
  img.src = cat.picture;
  img.alt = `photo de ${cat.name}`;
  age.textContent = `${cat.age} ${cat.age > 1 ? "ans" : "an"}`;
  button.textContent = `Adoptez ${cat.name}`;

  button.addEventListener("click", () => {
    card.classList.toggle("card-adopted");
    button.textContent == `Adoptez ${cat.name}` ? button.textContent.toggle = `donner ${cat.name}`: button.textContent = `Adoptez ${cat.name}`;
  })

  figcaption.appendChild(name);
  card.appendChild(img);
  figcaption.appendChild(age);
  figcaption.appendChild(button);
  card.appendChild(figcaption);

  catsCard.push(card);
  cards.appendChild(card);
})
const button = document.querySelectorAll(".card-button");


// button.addEventListener("click", () => {



// });


