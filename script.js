//!Select the list element with id "cherry"
const cherryEl = document.getElementById("cherry");

//! Select the previous sibling element of "cherry" (should be "banana")
const previousFruitEl = cherryEl.previousElementSibling;
// console.log(previousFruitEl);

//!Select the next sibling element of "cherry" (should be "jam")
const nextFruit = cherryEl.nextElementSibling;
console.log(nextFruit);
