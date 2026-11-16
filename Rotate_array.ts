function rotate_array(new_array:any[],k:number){
    while (k>0){
        let elem = new_array[0]
        new_array.splice(0,1)
        new_array.push(elem)
        k = k-1
    }

    return new_array

}


console.log(rotate_array([1,2,3,4,5,6,7,8],2))