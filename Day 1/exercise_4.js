/*
4. Make a function that takes in a single parameter and returns a new promise. using setTimeout, after 500 milliseconds, the promise will either resolve or reject. 
if the input is a string, the promise resolves with that same string in uppercase. 
if the input is anything but a string, it rejects with that same input.
 
call the function delayedUpperCase
*/

const delayedUpperCase = (input) => {
    return new Promise((resolve, reject) => {

        // Delay execution by 1000 milliseconds
        setTimeout(() => {

            // Check if input is a string
            if (typeof input === "string") {
                resolve(input.toUpperCase());
            } else {
                reject(input);
            }

        }, 1000);
    });
};

// Success
delayedUpperCase("hello")
    .then(result => console.log(result))   // HELLO
    .catch(error => console.error(error));

// Fail
delayedUpperCase(123)
    .then(result => console.log(result))
    .catch(error => console.error(error)); // 123
