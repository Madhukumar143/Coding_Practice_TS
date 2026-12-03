/*function Move_toend(new_array:number[]):number []{
    let left = 0
    let right = new_array.length-1

    while (left<right){
        if (new_array[right]===0){
            right = right -1
            continue
        }
        if (new_array[left]===0){
            [new_array[left],new_array[right]] = [new_array[right],new_array[left]]
            left = left +1
            right=right-1 
            continue  
        }
    left = left +1
    }
    return new_array


}

console.log(Move_toend([1,4,2,6,0,4,0,6,0,3,2,5,0,3]))



function move_toend(new_array: number[]): number[] {
    for (let i = 0; i <new_array.length; i++) {
        if (new_array[i] === 0) {
            for (let j = i; j < new_array.length -1; j++) {
                [new_array[j], new_array[j + 1]] =
                    [new_array[j + 1], new_array[j]]
            }
        }
    }

    return new_array
}


console.log(move_toend([1,4,2,6,0,4,0,6,0,3,2,5,0,3,4]))*/

function move_toend(new_array: number[]): number[] {
    for(let i=0;i<new_array.length;i++){
        if (new_array[i]===0){
            new_array.splice(i,1)
            new_array.push(0)
        }
    }

    return new_array
}

console.log(move_toend([1,4,2,6,0,4,0,6,0,3,2,5,0,3,4]))