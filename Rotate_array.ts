function rotate_array(new_array:any[],k:number){
    while (k>0){
        let elem = new_array[new_array.length-1]
        new_array.splice(new_array.length-1,1)
        new_array.unshift(elem)
        k = k-1
    }
    return new_array
}


console.log(rotate_array([1,2,3,4,5,6,7,8],2))