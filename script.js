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

async function displayCatFacts(){

    const factNumber =

    document.getElementById(
        "factCount"
    ).value;

    const factsContainer =

    document.getElementById(
        "factsContainer"
    );

    factsContainer.innerHTML =

    `
    <h2 class="error">
    Loading cute cats... 🐱
    </h2>
    `;

    try{

        const response = await fetch(

            `https://catfact.ninja/facts?limit=${factNumber}`

        );

        if(!response.ok){

            throw new Error(
                "Unable to fetch cat facts."
            );

        }

        const data = await response.json();

        factsContainer.innerHTML = "";

        data.data.forEach((factObject,index)=>{

            const card =

            document.createElement(
                "div"
            );

            card.classList.add(
                "factCard"
            );

            card.innerHTML =

            `
            <img
            src="https://cataas.com/cat?${Math.random()}"
            alt="Cat Image">

            <div class="factInfo">

                <h3>
                🐾 Cat Fact ${index+1}
                </h3>

                <p>
                ${factObject.fact}
                </p>

            </div>
            `;

            factsContainer.appendChild(
                card
            );

        });

    }

    catch(error){

        factsContainer.innerHTML =

        `
        <h2 class="error">

        Error loading cat facts.

        Please try again later.

        </h2>
        `;

        console.log(error);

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