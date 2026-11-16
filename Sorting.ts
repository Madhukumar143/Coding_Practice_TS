
function sorting(element:number[]):number[]{
    for(let i = 0;i<element.length;i++){
        for(let j=0;j<element.length-1-i;j++){
            if(element[j]>element[j+1]){
                [element[j],element[j+1]] = [element[j+1],element[j]]
            }
        }
     }
     return element
}


console.log(sorting([1,4,2,4,5,8,9,3,9,4]))