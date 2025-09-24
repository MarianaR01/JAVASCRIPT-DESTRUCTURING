const [a, b, ...resto] = [10, 20, 30, 40, 50, 60, 70];

console.log(a);
console.log(b);
console.log(resto);

const [x, y, ...{length}] = [ 10, 20, 30, 40, 50, 60, 70];

console.log(x);
console.log(y);
console.log(length);