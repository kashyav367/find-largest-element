function findLargest() {

  let largest = -Infinity;

  for (let i = 0; i < arr.length; i++){
    if (arr[i] > largest) {
      largest = arr[i];
    }
  }
  return largest;
}

let arr = [5,0,7,10,8,17,1]
let result = findLargest(arr);
console.log(result);



// function findLargest() {

//   let largest = arr[0];

//   for (let i = 0; i < arr.length; i++){
//     if (arr[i] > largest) {
//       largest = arr[i];
//     }
//   }
//   return largest;
// }

// let arr = [5,0,7,10,8,17,1]
// let result = findLargest(arr);
// console.log(result);
