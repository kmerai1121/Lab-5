console.log("Cat Fact Explorer Started");



// ===================================================
// PART 1 - PROMISES
// ===================================================

function simulateAsyncOperation(){

    return new Promise((resolve,reject)=>{

        setTimeout(()=>{

            resolve(
                "Asynchronous operation completed."
            );

        },3000);

    });

}

console.log("Start");

simulateAsyncOperation()

.then((message)=>{

    console.log(message);

})

.catch((error)=>{

    console.log(error);

});

console.log(
    "This line runs before the promise finishes."
);



// ===================================================
// PART 2 - FETCH CAT BREEDS
// ===================================================

async function fetchCatBreeds(){

    try{

        const response = await fetch(
            "https://catfact.ninja/breeds"
        );

        const data = await response.json();

        return data;

    }

    catch(error){

        console.log(
            "Error fetching breeds:",
            error
        );

    }

}

fetchCatBreeds()

.then((data)=>{

    console.log("Cat Breeds");

    console.log(data);

});



// ===================================================
// PART 3 - DROPDOWN VALUE
// ===================================================

function getSelectedValue(){

    const selectedValue =

    document.getElementById(
        "factCount"
    ).value;

    console.log(
        "Selected Value:",
        selectedValue
    );

}

document

.getElementById(
    "factCount"
)

.addEventListener(
    "change",
    getSelectedValue
);



// ===================================================
// PART 4 - DISPLAY CAT FACTS
// ===================================================

async function displayCatFacts() {

    const factNumber =
        document.getElementById("factCount").value;

    const factsContainer =
        document.getElementById("factsContainer");

    factsContainer.innerHTML = "";

    // Array of cat facts
    const catFacts = [

        "Cats sleep for about 70% of their lives.",

        "A group of cats is called a clowder.",

        "Cats can rotate their ears 180 degrees.",

        "A cat's nose print is unique, just like a human fingerprint.",

        "Cats have over 20 muscles that control their ears.",

        "The world's oldest cat lived to be 38 years old.",

        "Cats can jump up to six times their body length.",

        "Most cats have no eyelashes.",

        "Cats communicate by meowing mainly with humans.",

        "A cat can run at speeds of up to 30 miles per hour.",

        "Ancient Egyptians considered cats sacred animals.",

        "Cats have five toes on their front paws and four on their back paws.",

        "Whiskers help cats determine if they can fit through small spaces.",

        "Cats spend a large part of their day grooming themselves.",

        "The hearing of cats is better than that of dogs and humans."

    ];

    card.innerHTML = `

    <img
    src="images/cat${i + 1}.jpg"
    alt="Cat Image">

    <div class="factInfo">

        <h3>🐾 Cat Fact ${i + 1}</h3>

        <p>${catFacts[i]}</p>

    </div>`;

    for(let i = 0; i < factNumber; i++){

        const card = document.createElement("div");

        card.classList.add("factCard");

        card.innerHTML = `

            <img
            src="https://cataas.com/cat?${Math.random()}"
            alt="Cat Image">

            <div class="factInfo">

                <h3>🐾 Cat Fact ${i + 1}</h3>

                <p>${catFacts[i]}</p>

            </div>

        `;

        factsContainer.appendChild(card);

    }

}



// ===================================================
// PART 5 - DESTRUCTURING
// ===================================================

const samuraiPizzaCats = {

    leader:"Speedy Cerviche",

    members:3,

    base:{

        location:"Little Tokyo",

        name:"Pizza Cat Restaurant"

    },

    catchphrase:
    "It's cheese time!"

};

const {

    leader,

    base:{location}

} = samuraiPizzaCats;

console.log("Leader:",leader);

console.log(
    "Base Location:",
    location
);