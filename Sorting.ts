
function sorting(element:number[]):number[]{
    for(let i = 0;i<element.length;i++){
        for(let j=0;j<element.length-1;j++){
            if(element[j]>element[j+1]){
                [element[j],element[j+1]] = [element[j+1],element[j]]
            }
        }
    }
     return element
}


console.log(sorting([5,4,7,8,9,6,2,4,3,1,0,2,3,4,5,6,7,8,9]))