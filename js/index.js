const square = (number) => {
  return typeof number === "number" ? number * number : null;
};

const isEven = (number) => {
  return typeof number === "number" ? number % 2 === 0 : null;
};

console.log(square(1));
console.log(isEven(5));
