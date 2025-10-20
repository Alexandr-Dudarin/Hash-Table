// Напишите функцию, которая находит все подстроки с уникальными элементами в массиве
// и возвращает их количество
// const arr = [10,8,3,2,3,1,2,1,5,6,8,9,4,3,2,4,7,8,6,43,1];

// const getAllSubUniqArr = (arr) => {
//   // ...
// }

// console.log(getAllSubUniqArr(arr)); // 83

const getAllSubUniqArr = (arr) => {
  const seen = new Set();
  let left = 0;
  let count = 0;

  for (let right = 0; right < arr.length; right++) {
    // Если элемент уже есть в Set, сдвигаем левый указатель и удаляем элементы из Set
    while (seen.has(arr[right])) {
      seen.delete(arr[left]);
      left++;
    }
    // Добавляем текущий элемент
    seen.add(arr[right]);
    // Каждый раз, когда расширяем окно, увеличиваем счетчик на количество новых подотрезков
    count += (right - left + 1);
  }

  return count;
}

const arr = [10,8,3,2,3,1,2,1,5,6,8,9,4,3,2,4,7,8,6,43,1];

console.log(getAllSubUniqArr(arr)); // 83