
/*
1. Build an occasion sign
Implement the function buildSign(occasion, name) that accepts a string as the occasion parameter and a string holding someone's name as the name parameter. The two parameters will be embedded into a template string to output the message on the sign.
*/
function buildSign(occasion, name){

    // Define the error variables
    let isError = false;
    let errors = [];

    // Parameter must be a String validation
    if (typeof occasion !== "string") {
        isError = true;
        errors = [...errors,'Occasion must be a String']
    }
    if (typeof name !== "string") {
        isError = true;
        errors = [...errors, 'Name must be a String']
    }

    // Return error if any
    if(isError){
        return {
            status: false,
            message: errors
        }
    }

    // Return success message
    return {
        status: true,
        message: `Happy ${occasion} ${name}`
    }
}

// Print the data
let res = buildSign(2, 1);
if(res.status){
    console.log(res.message);
}else{
    console.log(`Validation error: \n${res.message.join("\n")}`);
}


/*
2. Build a birthday sign
Implement the function buildBirthdaySign(age) that accepts an age and based on the age will determine part of the message on the sign. If the age is 50 or older, the sign will include the word mature, otherwise the sign will include the word young.
*/

function buildBirthdaySign(age){

    // Positive Integer Validation check
    if(!Number.isInteger(age) && age<1){
        return {
            status: false,
            message: 'Age must be a positive Integer'
        }
    }

    // check if the age will come in mature or young category
    let mature_or_young = age >= 50 ? 'mature' : 'young'

    // Return the success message 
    return {
        status: true,
        message: `Happy Birthday! What a ${mature_or_young} fellow you are.`
    }
}
// Print the response
res = buildBirthdaySign(55);
if(res.status){
    console.log(res.message);
}else{
    console.log(`Validation error: ${res.message}`);
}

/*
3. Build a graduation sign
Implement the function graduationFor(name, year) which takes a name as a string parameter and a year as a number parameter and uses string interpolation to create a phrase for a sign that uses a newline to separate the two lines of the message.
*/

function graduationFor(name, year){

    // Define the error variables
    let isError = false;
    let errors = [];

    // Validation checks
    if (typeof name !== "string") {
        isError = true;
        errors = [...errors, "Name must be a String"];
    }

    if (!Number.isInteger(year)) {
        isError = true;
        errors = [...errors, "Year must be an Integer"];
    }

    // Return error if any
    if (isError) {
        return {
            status: false,
            message: errors
        };
    }

    // Return success message
    return {
        status: true,
        message: `Congratulations ${name}!\nClass of ${year}`
    };
}

// Print the response
res = graduationFor('Chinmaya', "2026");
if(res.status){
    console.log(res.message);
}else{
    console.log(`Validation error:\n${res.message.join("\n")}`);
}

/*
4. Compute the cost of a sign
Implement the function costOf(sign, currency) which takes a string that holds the contents of the sign and a string that represents the currency. The sign has a base price of 20 in the given currency. Additionally each letter costs 2. (Whitespaces are included in the calculation.) The phrase returned includes the cost to create the sign, written with two digits after the decimal point, followed by the currency string.
*/

function costOf(sign, currency){

    // Define the error variables
    let isError = false;
    let errors = [];

    // Validation checks
    if (typeof sign !== "string") {
        isError = true;
        errors = [...errors, "Sign must be a String"];
    }

    if (typeof currency !== "string") {
        isError = true;
        errors = [...errors, "Currency must be a String"];
    }

    // Return error if any
    if (isError) {
        return {
            status: false,
            message: errors
        };
    }

    // Base price and per-letter cost
    const basePrice = 20;
    const letterCost = sign.length * 2;
    const totalCost = basePrice + letterCost;

    // Return success message
    return {
        status: true,
        message: `Your sign costs ${totalCost.toFixed(2)} ${currency}`
    };
}

// Print the response
res = costOf("Happy Graduation", "USD");
if(res.status){
    console.log(res.message);
}else{
    console.log(`Validation error:\n${res.message.join("\n")}`);
}
