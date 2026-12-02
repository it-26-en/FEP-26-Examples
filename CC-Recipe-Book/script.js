const menu = [
    { id: "glogi", title: "Glögi", image: "glogi" },
    { id: "gingerbread", title: "Gingerbread", image: "gingerb"  },
    { id: "lussekatt", title: "Lussekatt", image: "lusse"  }
];

for (const item of menu) {
    const menuItem = document.createElement('div');
    menuItem.dataset.recipe = item.id;
    menuItem.dataset.image = item.image;
    menuItem.textContent = item.title;
    document.querySelector('nav').append(menuItem);
}

async function getRecipe(recipe) {
    const resp = await fetch(`./recipes/${recipe}.md`);
    const recipeMd = await resp.text();

    document.getElementById('recipe').innerHTML = marked.parse(recipeMd);
}

function getImage(image) {
    document.getElementById('recipe-img').src = `./images/${image}.png`;
}

document.querySelector('nav').addEventListener('click', evt => {
    const recipe = evt.target.dataset.recipe;
    const image = evt.target.dataset.image;
    if (!recipe) return;
    getImage(image);
    getRecipe(recipe);
});

