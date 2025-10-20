// Напишите функцию, которая принимает число n и возвращает n чаще всего встречающихся элементов в массиве

// const arr1 = [0,0,1,1,1,1,3,3,3,4,4,5,6,6,7,7];
// const arr2 = ['dog', 'dog', 'dog', 'cat', 'cat', 'sheep', 'parrot', 'parrot'];

// const getPopularItems = (arr, n) => {
//   // ...
// }

// console.log(getPopularItems(arr1, 2)); // [1, 3]
// console.log(getPopularItems(arr1, 1)); // [1]
// console.log(getPopularItems(arr2, 1)); // ['dog']
// console.log(getPopularItems(arr2, 3)); // ['dog', 'cat', 'parrot']

const getPopularItems = (arr, n) => {
  const countMap = new Map();

  // Подсчёт частоты элементов
  for (const item of arr) {
    countMap.set(item, (countMap.get(item) || 0) + 1);
  }

  // Преобразование в массив и сортировка по убыванию частоты
  const sortedArray = Array.from(countMap.entries())
    .sort((a, b) => b[1] - a[1]);

  // Взятие первых n элементов
  return sortedArray.slice(0, n).map(item => item[0]);
}

// Проверка
const arr1 = [0,0,1,1,1,1,3,3,3,4,4,5,6,6,7,7];
const arr2 = ['dog', 'dog', 'dog', 'cat', 'cat', 'sheep', 'parrot', 'parrot'];

console.log(getPopularItems(arr1, 2)); // [1, 3]
console.log(getPopularItems(arr1, 1)); // [1]
console.log(getPopularItems(arr2, 1)); // ['dog']
console.log(getPopularItems(arr2, 3)); // ['dog', 'cat', 'parrot']