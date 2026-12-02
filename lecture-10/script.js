const product = { name: "coffe", price: 2.5 };
console.log(product);
const productJSON = JSON.stringify(product);
console.log(productJSON);
console.log(JSON.parse(productJSON));

const JSONstring = '[ "one", 2, 3, { "foo": "bar" } ]';
console.log(JSONstring);
console.log(JSON.parse(JSONstring));


async function getJoke() {
    try {
        const resp = await fetch("https://icanhazdadjoke.com/", {
            headers: { "Accept": "application/json"}
        });

        if (!resp.ok) throw new Error(`HTTP error ${resp.status}`); 

        const jokeJSON = await resp.json();
        //const jokeJSON = JSON.parse(jokeText);
        //console.log(jokeJSON);

        document.getElementById('joke').innerHTML = `
            ${jokeJSON.joke} 
            <a href="https://icanhazdadjoke.com/j/${jokeJSON.id}">(source)</a>
        `; 
    } catch (error) {
        document.getElementById('joke').innerHTML = `
            <span style="color: red;">ERROR: Fetch failed!</span>
        `;
        console.log(error);
    }

}
getJoke();
