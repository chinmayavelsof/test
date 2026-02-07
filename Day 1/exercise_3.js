/*
1. Find the position of a card
Elyse wants to know the position (index) of a card in the stack.
*/
const getCardPosition = (stack, card) => {
    console.log(stack.indexOf(card));
};

let card = 2;
getCardPosition([9, 7, 3, 2], card);
// => 3


/*
2. Determine if a card is present
Elyse wants to determine if a card is present in the stack.
*/
const doesStackIncludeCard = (stack, card) => {
    if (stack.indexOf(card) === -1) {
        console.log(false);
    } else {
        console.log(true);
    }
};

card = 3;
doesStackIncludeCard([2, 3, 4, 5], card);
// => true


/*
3. Determine if each card is even
Elyse wants to know if every card is even.
*/
const isEachCardEven = (stack) => {
    console.log(stack.every(card => card % 2 === 0));
};

isEachCardEven([2, 4, 6, 7]);
// => false


/*
4. Check if the stack contains an odd-value card
Elyse wants to know if there is an odd number in the stack.
*/
const doesStackIncludeOddCard = (stack) => {
    console.log(stack.some(card => card % 2 !== 0));
};

doesStackIncludeOddCard([3, 2, 6, 4, 8]);
// => true


/*
5. Get the first odd card from the stack
Elyse wants to know the value of the first card that is odd.
*/
const getFirstOddCard = (stack) => {
    console.log(stack.find(card => card % 2 !== 0));
};

getFirstOddCard([4, 2, 8, 7, 9]);
// => 7


/*
6. Determine the position of the first card that is even
Elyse wants to know the position of the first card that is even.
*/
const getFirstEvenCardPosition = (stack) => {
    console.log(stack.findIndex(card => card % 2 === 0));
};

getFirstEvenCardPosition([5, 2, 3, 1]);
// => 1
