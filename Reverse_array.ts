let new_array:number[]= [6,5,4,3,2,1,0]
//Way 01

/*let new_one:number[]= []
for (let i = new_array.length-1 ;i>=0;i--){
    new_one.push(new_array[i])
}

//console.log(new_one)

//Way 02 by using copy and reverse
console.log(([...new_array]).reverse())

*/

// third way by swapping
function reverse_swapping():number [] {

let left = 0 
let right = new_array.length-1

while (left<=right){
    [new_array[left],new_array[right]]=[new_array[right],new_array[left]];
    left++
    right--
}

return new_array


}

console.log(reverse_swapping())