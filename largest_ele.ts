let arr =  [100, 45, 23, 67, 12, 89, 34,-4, 88]

let largest = -Infinity
let secondLargest = -Infinity

for (let i of arr) {
    if (i >largest){
        secondLargest = largest
        largest=i
    }
    if (i>secondLargest && i<largest){
        secondLargest = i
    }
}
console.log(largest,secondLargest)