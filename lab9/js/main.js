console.log(a); // Виведе: undefined. Змінна var піднімається на початок області видимості та одразу ініціалізується значенням undefined.
var a = 10; // Тут змінній a присвоюється значення 10.

console.log(b); // Викине ReferenceError: Cannot access 'b' before initialization. let піднімається, але до рядка оголошення перебуває у TDZ.
let b = 20; // Кінець TDZ для b, присвоюється значення 20.

console.log(c); // Викине ReferenceError: Cannot access 'c' before initialization. const також піднімається і до оголошення знаходиться у TDZ.
const c = 30; // Кінець TDZ для c, присвоюється значення 30.

function testScope() {
  if (true) {
    var x = 5;   // var має функціональну область видимості — буде доступна у всій функції testScope().
    let y = 10;  // let має блочну область видимості — існує лише всередині фігурних дужок блоку if.
    const z = 15; // const також має блочну область видимості — існує лише всередині блоку if.
  }

  console.log(x); // Виведе: 5, оскільки var не обмежена блоком if.
  console.log(y); // Викине ReferenceError: y is not defined — змінна y вийшла за межі блоку if.
  console.log(z); // Викине ReferenceError: z is not defined — змінна z вийшла за межі блоку if.
}
testScope();

console.log(5 + "5");       // Виведе: "55" (рядок). Оператор + з рядком виконує конкатенацію, перетворюючи число 5 на "5".
console.log("5" - 2);       // Виведе: 3 (число). Оператор - працює лише з числами, тому "5" приводиться до 5.
console.log(true + false);  // Виведе: 1 (число). У чисельному контексті true -> 1, false -> 0; 1 + 0 = 1.
console.log(null + 1);      // Виведе: 1 (число). null приводиться до числа 0; 0 + 1 = 1.
console.log(undefined + 1); // Виведе: NaN (число). undefined при чисельному перетворенні стає NaN, а операція з NaN дає NaN.
console.log(0 == false);    // Виведе: true. Нестроге порівняння == приводить обидва значення до чисел (0 == 0).
console.log(0 === false);   // Виведе: false. Строге порівняння === перевіряє тип і значення без приведення (number !== boolean).

const person = {
  name: "John",
  age: 30
}; // const фіксує посилання на об'єкт у пам'яті, а не незмінність самого об'єкта.

person.age = 31;          // Спрацює: змінюється властивість усередині об'єкта, посилання не змінюється.
person.city = "New York"; // Спрацює: додається нова властивість до існуючого об'єкта.

console.log(person); // Виведе: { name: "John", age: 31, city: "New York" }.

person = { name: "Alice", age: 25 }; // НЕ спрацює: викине TypeError: Assignment to constant variable, бо спроба перезаписати саму const-змінну новим посиланням.


function checkType(value) {
    return typeof value;
}
console.log(checkType(10)); // "number"
console.log(checkType("Hello")); // "string"
console.log(checkType(null)); // "object"