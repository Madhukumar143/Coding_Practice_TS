let array : number [] = [7,7,7]

function largest_element(element:number []): number|undefined {
    /*let left = 0 
    let right = element.length-1
    let max = element[0]
    let second_max = element[0]
    while (left <= right){
        if (element[left]>element[right]){
            if (element[left]>max){
                second_max = max
                max = element[left]
                
            }
        }
        else{
            if (element[right]>max){
                second_max = max
                max = element[right]
            }
        }
    left++
    right--
    }

    return second_max*/
    let max = element[0]
    let second_max = -Infinity

    for (const ele of element){
        if (ele > max){
            second_max = max
            max= ele
        }
        else if(ele>second_max && ele != max){
            second_max = ele
        }
    }

    return second_max === -Infinity ? undefined : second_max


}

console.log(largest_element(array))

