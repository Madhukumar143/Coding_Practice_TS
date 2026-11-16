let array : number [] = [1,2,3,4,5,6,9,6,4,7,8]

function largest_element(element:number []): number|undefined {
    let max = element[0]
    for(let i =1 ; i<element.length;i++){
        if (element[i]>max){
            max = element[i]
        }
    }
    return max
/*
    return second_max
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

    return second_max === -Infinity ? undefined : second_max*/
    
}

console.log(largest_element(array))