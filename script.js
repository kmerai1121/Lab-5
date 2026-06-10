// ======================================
// PROMISE WITH THEN AND CATCH
// ======================================

function simulateAsyncOperation() {
    return new Promise(function (resolve, reject) {

        setTimeout(function () {
            resolve("Asynchronous operation completed!");
        }, 3000);

    });
}

console.log("Program started");

simulateAsyncOperation()
    .then(function (message) {
        console.log(message);
    })
    .catch(function (error) {
        console.log(error);
    });

console.log("Program continues while promise runs");


// ======================================
// FETCH CAT BREEDS
// ======================================

async function fetchCatBreeds() {

    try {

        const response = await fetch(
            "https://catfact.ninja/breeds"
        );

        const data = await response.json();

        return data;

    }

    catch (error) {

        console.log("Error fetching breeds:", error);

    }
}

fetchCatBreeds()
    .then(function (data) {
        console.log("Cat Breeds");
        console.log(data);
    });


// ======================================
// GET VALUE FROM DROPDOWN
// ======================================

function getSelectedValue() {

    const selectedValue =
        document.getElementById("factCount").value;

    return selectedValue;
}


// ======================================
// DISPLAY CAT FACTS
// ======================================

async function displayCatFacts() {

    const factsContainer =
        document.getElementById("factsContainer");

    factsContainer.innerHTML = "Loading facts...";

    try {

        const numberOfFacts = getSelectedValue();

        const response = await fetch(
            "https://catfact.ninja/facts?limit=" +
            numberOfFacts
        );

        const data = await response.json();

        factsContainer.innerHTML = "";

        data.data.forEach(function (item, index) {

            factsContainer.innerHTML +=
                `
                <div class="fact">
                    <h3>Fact ${index + 1}</h3>
                    <p>${item.fact}</p>
                </div>
                `;
        });

    }

    catch(error) {

        console.log(error);

        container.innerHTML = "";

        
    }


}


// ======================================
// DESTRUCTURING ASSIGNMENT
// ======================================

const samuraiPizzaCats = {
    leader: "Speedy Cerviche",
    members: 3,
    base: {
        location: "Little Tokyo",
        name: "Pizza Cat Restaurant"
    },
    catchphrase: "It's cheese time!"
};

const leader = samuraiPizzaCats.leader;

const baseLocation = samuraiPizzaCats.base.location;


console.log("Leader:", leader);
console.log("Location:", location);