// Напишите функцию, которая находит уникальный элемент в массиве

// const arr1 = [0,0,1,1,1,3,3,3,4,4,5,6,6,7,7];
// const arr2 = ['dog', 'dog', 'cat', 'cat', 'sheep', 'parrot', 'parrot'];

// const getUniqElement = (arr) => {
//   // ...
// }

// console.log(arr1); // 5
// console.log(arr2); // 'sheep'


const getUniqElement = (arr) => {
  const countMap = new Map();

  // Подсчёт количества каждого элемента
  for (const item of arr) {
    countMap.set(item, (countMap.get(item) || 0) + 1);
  }

  // Поиск элемента с количеством 1
  for (const [item, count] of countMap.entries()) {
    if (count === 1) {
      return item;
    }
  }
};

// Проверка
const arr1 = [0,0,1,1,1,3,3,3,4,4,5,6,6,7,7];
const arr2 = ['dog', 'dog', 'cat', 'cat', 'sheep', 'parrot', 'parrot'];

console.log(getUniqElement(arr1)); // 5
console.log(getUniqElement(arr2)); // 'sheep'