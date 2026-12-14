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
const adoptedCount = document.querySelector("#adopted-count");
const catsCard = [];

const cards = document.querySelector(".cards");
let adoptedCats = cats.filter((cat) => cat.isAdopted);

const buttonFilterKittens = document.querySelector("#filter-kittens");
// let kittens = cats.filter((cat) => cat.age <= 2);
const buttonFilterAvailable = document.querySelector("#filter-available");
// let availableCats = cats.filter((cat) => !cat.isAdopted);
const buttonFilterAll = document.querySelector("#filter-all");

function adopted() {
adoptedCats = cats.filter((cat) => cat.isAdopted);
adoptedCount.textContent = `${adoptedCats.length} chat adopté`
}

// function kittensFilter() {
// kittens = cats.filter((cat) => cat.age <= 2);
// for(let i=cats.length; i>0; i++) {
// cats.name === catsCard[i].card.figcaption.name.textContent ? catsCard[i].classList.add("heden"): console.log(nope) ;
// }
// buttonFilterKittens.classList.add("filter-button.active");
// buttonFilterAvailable.classList.remove("filter-button.active");
// buttonFilterAll.classList.remove("filter-button.active");
// }

// function availableFilter() {
// availableCats = cats.filter((cat) => !cat.isAdopted);
// buttonFilterKittens.classList.remove("filter-button.active");
// buttonFilterAvailable.classList.add("filter-button.active");
// buttonFilterAll.classList.remove("filter-button.active");
// }

// function allFilter() {
// buttonFilterKittens.classList.remove("filter-button.active");
// buttonFilterAvailable.classList.remove("filter-button.active");
// buttonFilterAll.classList.add("filter-button.active");
// }

function visible(indexT) {
catsCard.forEach(cat => {
  cat.classList.remove("heden");
})
indexT.forEach(index => {
  catsCard[index].classList.add("heden");
});

}



adopted();

cats.forEach((cat) => {

  const card = document.createElement("figure");
  card.classList.add("card");
  const name = document.createElement("h3");
  name.classList.add("card-title");
  const img = document.createElement("img");
  img.classList.add("card-img");
  const button = document.createElement("button");
  button.classList.add("card-button");
  const button2 = document.createElement("button");
  button2.classList.add("card-button");
  button2.classList.add("heden");
  const age = document.createElement("p");
  age.classList.add("card-age");
  const figcaption = document.createElement("figcaption");
  figcaption.classList.add('card-body');

  name.textContent = cat.name;
  img.src = cat.picture;
  img.alt = `photo de ${cat.name}`;
  age.textContent = `${cat.age} ${cat.age > 1 ? "ans" : "an"}`;
  button.textContent = `Adoptez ${cat.name}`;
  button2.textContent = `Adoptez V`;

  button2.addEventListener("click", () => {
    card.classList.toggle("card-adopted");
    button.classList.toggle("heden");
    button2.classList.toggle("heden");
    cat.isAdopted = false;
    adopted();
  })

  button.addEventListener("click", () => {
    card.classList.toggle("card-adopted");
    button.classList.toggle("heden");
    button2.classList.toggle("heden");
    cat.isAdopted = true;
    adopted();
  })

  figcaption.appendChild(name);
  card.appendChild(img);
  figcaption.appendChild(age);
  figcaption.appendChild(button);
  figcaption.appendChild(button2);
  card.appendChild(figcaption);

  catsCard.push(card);
  cards.appendChild(card);
})
// catsCard[1].classList.add("heden");
console.log(catsCard[1]);

buttonFilterKittens.addEventListener("click", () => {
  let indexT = [];
for (let i= 0; i<=cats.length; i++) {
  console.log(cats[i].age);
  if (cats[i].age > 2) {
    indexT.push(i);
  }
};
 visible(indexT);
buttonFilterKittens.classList.remove("filter-button active");
buttonFilterKittens.classList.remove("filter-button");

buttonFilterKittens.classList.add("filter-button active");

buttonFilterAvailable.classList.remove("filter-button active");
buttonFilterAvailable.classList.remove("filter-button");

buttonFilterAvailable.classList.add("filter-button");

buttonFilterAll.classList.remove("filter-button");
buttonFilterAll.classList.remove("filter-button active");

buttonFilterAll.classList.add("filter-button");
} )



