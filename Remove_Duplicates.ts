

/*function Remove_Duplicates(arr:number []):number []{
    let new_arr:number [] = []
    for(let i=0;i<arr.length;i++){
        if (new_arr.includes(arr[i])){
            continue
        }
        new_arr.push(arr[i])
    }
return new_arr
}

console.log(Remove_Duplicates([1,2,3,4,5,4,3,2,1,5,6,7,8,6,9,7]))

function Remove_Duplicates(arr:number []):number []{
    for(let i = 0; i<arr.length;i++){
        for (let j = i+1 ;j<arr.length;j++){
            if (arr[j]===arr[i]){
                arr.splice(j,1)
                j--
            }
        }
}

return arr
}
console.log(Remove_Duplicates([10,1,2,1,1,3,4,5,4,3,2,1,5,6,7,8,6,9,7]))

function Remove_Duplicates(arr:number []):number[]{
    let new_arr:number []= []
    for(let i =0;i<arr.length;i++){
        for (let j = i+1 ;j<arr.length;j++){
            if (arr[i]===arr[j]){
                if (!new_arr.includes(arr[j])){
                    new_arr.push(arr[j])
                }         
                arr.splice(j,1)
                j--
            }
        }
    }
    console.log(new_arr)
    return arr
}

let result = (Remove_Duplicates([10,1,2,1,1,3,4,5,4,3,2,1,5,6,7,8,6,9,7]))
console.log(result)

*/

function Remove_Duplicates(a:string){
    let r = ""
    for (let i=0; i<a.length;i++){
        if (!r.includes(a[i])){
            r+=a[i]
        }
    }
    return r
}

console.log(Remove_Duplicates("Programming"))