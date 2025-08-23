// 1)

// function arrNumsFilter(arr) {
//     let res = 0

//     for (const element of arr) {
//         if(element <= 0) {

//         } else if(element > 0 && element % 2 === 0) {
//             res += element * element
//         } else if(element > 0 && element % 2 === 1) {
//             res += element
//         }
//     }

//     return res
// }

// console.log(arrNumsFilter([1, -2, 4, 3, 0, -1, 6]));


// 2)

// function checkTwoArr(arr1, arr2) {
//     let check = arr1.join("")
//     let res = 0

//     for (const element of arr2) {
//         if(check.includes(element)) {
//             res++
//         }
//     }

//     return res < 1 
// }

// console.log(checkTwoArr([1, 2, 3, 4], [0, 6]));


// 3)

// function sortArray(arr1, arr2, text) {
//     let arrs = arr1.concat(arr2)

//     let res3 = []
//     for (let i = 0; i < arrs.length; i++) {
//         res3.push(text)
//     }

//     let res1 = [...arrs].sort((a, b) => a - b)
//     let res2 = [...arrs].sort((a, b) => b - a)

//     return [res1, res2, res3];
// }

// console.log(sortArray([10, 1], [2, 3, 4], 'nodejs'));


// 4)

// function numberSplit(num) {
//     return [Math.floor(num / 2), Math.ceil(num / 2)]
// }

// console.log(numberSplit(-9));


// 5)

// function sortByLength(arr) {
//   for (let i = 0; i < arr.length - 1; i++) {
//     for (let j = i + 1; j < arr.length; j++) {
//       if (arr[i].length > arr[j].length) {
//         let res = arr[i]
//         arr[i] = arr[j]
//         arr[j] = res
//       }
//     }
//   }

//   return arr
// }

// console.log(sortByLength(["a", "ccc", "dddd", "bb"]));


// 6)

// function juftlarniTartibla(arr) {
//   let res = []
//   for (let i = 0; i < arr.length; i++) {
//     let num = arr[i] * 2
//     if (num % 2 == 0) res.push(num)
//   }
//   return res.sort((a, b) => a - b)
// }

// console.log(juftlarniTartibla([3, 5, 2, 7, 6]));


// 7)

// function juftlarniTartibla(arr) {
//   let res = []
//   for (let i = 0; i < arr.length; i++) {
//     let num = arr[i] * 2
//     if (num % 2 == 0) res.push(num * num)
//   }
//   return res.sort((a, b) => a - b)
// }

// console.log(juftlarniTartibla([3, 5, 2, 7, 6]));


// 8)

// function reverseImage(arr) {
//     let arr2 = []
//     for (let i = arr.length - 1; i >= 0; i--) {
//         arr2.push(arr[i])
//     }

//     let res = []
//     for (const element of arr2) {
//         res.push(element.sort((a, b) => b - a))
//     }

//     return res
// }

// console.log(reverseImage([
//     [1, 2, 3],
//     [4, 5, 6],
//     [7, 8, 9]
// ]));


// 9)

// function numToStr(num1, num2) {
//     let obj = {
//         0: "zero",
//         1: "one",
//         2: "two",
//         3: "three",
//         4: "four",
//         5: "five",
//         6: "six",
//         7: "seven",
//         8: "eight",
//         9: "nine",
//     }

//     let res = []

//     for (let i = num1; i <= num2; i++) {
//         res.push(obj[i])
//     }

//     return res
// }

// console.log(numToStr(1, 5));


// 10)

// function addToArray(n) {
//   let res = []

//   for (let i = 1; i <= n; i += 3) {
//     let group = []

//     if (i <= n) group.push(i)
//     if (i + 1 <= n) group.push(i + 1)
//     if (i + 2 <= n) group.push(i + 2)

//     res.push(group)
//   }

//   return res
// }

// console.log(addToArray(10))