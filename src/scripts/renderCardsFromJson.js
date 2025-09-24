import Glide from '@glidejs/glide';

const blockCatalogGroup = document.querySelector(".catalog__group");

async function readJSON() {
    let data =  await fetch("../../public/data/artifacts.json").then(response => {
        if (!response.ok) {
            throw new Error("Error read file");
        }
        return response.json();
    }). then(data => {
        const artifacts = data.artifacts;

        artifacts.forEach(artifact => renderCard(artifact));

        new Glide('.glide', { 
            type: 'carousel',
            perView: getCardsPerPage(),
            startAt: 0,
            focusAt: 'center',
            gap: 20,
            autoplay: 2000,
            hoverpause: true
        }).mount();
    });

}

function renderCard(elem) {
    let node = document.createElement("li");
    node.classList.add("catalog__card");
    node.classList.add("glide__slide");

    let parent_img = document.createElement("div");
    parent_img.classList.add("catalog__card-image");

    node.appendChild(parent_img);

    let img = document.createElement("img");
    img.src = "public/images/" + elem.img;
    img.alt = elem.title;

    parent_img.appendChild(img);

    let parent_info = document.createElement("div");
    parent_info.classList.add("catalog__card-info");

    node.appendChild(parent_info);

    let title = document.createElement("h3");
    title.classList.add("catalog__card-title");
    title.textContent = elem.title;

    parent_info.appendChild(title);

    let text = document.createElement("div");
    text.classList.add("catalog__card-text");
    text.textContent = elem.description;

    parent_info.appendChild(text);

    let button = document.createElement("button");
    button.classList.add("catalog__card-button");
    button.textContent = "Подробнее";

    parent_info.appendChild(button);

    blockCatalogGroup.appendChild(node);
}

function getCardsPerPage() {
  const viewportWidth = blockCatalogGroup.parentElement.offsetWidth;
  const card = blockCatalogGroup.querySelector(".catalog__card");
  if (!card) return 1;
  const cardWidth = 250;
  const gap = parseInt(getComputedStyle(blockCatalogGroup).columnGap) || 0;
  return Math.floor((viewportWidth + gap) / (cardWidth + gap));
}

readJSON();