// Uy ishi
// 1-misol
// const sumArr = arr => {
// 	let newarr = []
// 	for (let el of arr) {
// 		if (el < 0) {
// 			el = Math.abs(el)
// 		}
// 		if (el % 2 === 0) {
// 			el *= el
// 		}
// 		newarr.push(el)
// 	}
// 	let sum = 0
// 	for (let i = 0; i < newarr.length; i++) {
// 		sum += newarr[i]
// 	}
// 	return { sum, newarr }
// }
// console.log(sumArr([-1, 2, -3, 4, -5]))

// 2-misol
// function checkTwoArr(arr1, arr2) {
// 	for (let i of arr1) {
// 		if (arr2.includes(i)) {
// 			return false
// 		}
// 	}
// 	return true
// }
// console.log(checkTwoArr([1, 2, 7, 3], [7, 8, 9]))
// console.log(checkTwoArr([1, 2, 3], [7, 8, 9]))

// 3-misol
// const sortArray = function (...arr) {
// 	let newArr = [],
// 		arr2 = [],
// 		count = 0
// 	for (let i of arr) {
// 		if (Array.isArray(i)) {
// 			for (let j of i) {
// 				newArr.push(j)
// 				count++
// 			}
// 		}
// 	}
// 	console.log(newArr.sort((a, b) => a - b))

// 	for (let i = newArr.length - 1; i >= 0; i--) {
// 		arr2.push(newArr[i])
// 	}
// 	console.log(arr2)

// 	let str = []
// 	for (let i = 0; i < count; i++) {
// 		str.push(arr[arr.length - 1])
// 	}
// 	console.log(str)
// }
// console.log(sortArray([1, 3], [2, 4, 7, 6], 'node js'))
// console.log(sortArray([3, 4], [2, 5, 1, 6], 'Abdulloh'))

// 4-misol
// function numberSplit(n) {
// 	const round = Math.abs(Math.floor(n / 2))
// 	return [round, round + (n % 2)]
// }
// console.log(numberSplit(10))
// console.log(numberSplit(11))

// 5-misol
// const sortByLength = arr => arr.sort((a, b) => a.length - b.length)
// console.log(sortByLength(['node js', 'react', 'javascript', 'bbb']))
// console.log(sortByLength(['apple', 'banana', 'aa', 'bbb', 'kiwi', 'mango']))

// 6-misol
// const arrayMultipyBy2 = arr => {
// 	const newArr = arr.map(el => el + el)
// 	return newArr.sort((a, b) => a - b)
// }
// console.log(arrayMultipyBy2([1, 2, 3, 4, 5]))

// 7-misol
// const arrayMultiplyBy2 = arr => {
// 	const newArr = []
// 	for (let i of arr) {
// 		if (i % 2 === 0) {
// 			i *= i
// 		} else i = i * 2
// 		newArr.push(i)
// 	}
// 	return newArr
// }
// console.log(arrayMultiplyBy2([1, 2, 3, 4, 5]))
// console.log(arrayMultiplyBy2([-1, -2, -3, -4, -5]))

// 8-misol
// const reverseImage = function (...arr) {
// 	for (let i of arr) {
// 		if (Array.isArray(i)) {
// 			for (let j of i) {
// 				i.reverse()
// 			}
// 		}
// 	}
// 	return arr.reverse()
// }
// console.log(reverseImage([1, 2, 3], [4, 5, 6]))
// console.log(reverseImage([1, 2, 3], [4, 5, 6], [7, 8, 9]))

// 9-misol
// function changeNumberToString(start, end) {
//   const numbers = ["zero", "one", "two", "three", "four", "five",
//                    "six", "seven", "eight", "nine", "ten"];

//   let arr = [];
//   for (let i = start; i <= end; i++) {
//     arr.push(numbers[i]);
//   }

//   console.log(arr);
//   let reordered = [numbers[5], numbers[4], numbers[1], numbers[3], numbers[2]];
//   console.log(reordered);
// }

// changeNumberToString(1, 5);

// // 10-misol
// function addToArray(n) {
//   let arr = [];
//   for (let i = 1; i <= n; i++) {
//     arr.push(i);
//   }
//   console.log(arr);
//   let grouped = [];
//   for (let i = 0; i < arr.length; i += 3) {
//     grouped.push(arr.slice(i, i + 3));
//   }
//   console.log(grouped);
// }

// addToArray(10);
