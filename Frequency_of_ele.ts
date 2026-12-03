/*let new_arr: number[] = [1, 2, 2, 3, 3, 3, 4];

let dup_dict :{[key:number]:number} = {}

for (let i of new_arr){
    if (i in dup_dict){
        dup_dict[i]+=1
    }
    else{
        dup_dict[i]=1
    }
}

for (let key in dup_dict){
    console.log(`${key} repeated ${dup_dict[key]} times`)

}*/

let val = "automation"

let dup_dict : {[key:string]:number} ={}

for (let i of val){
    if (i in dup_dict){
        dup_dict[i]+=1
    }
    else{
        dup_dict[i]=1
    }
}

for (let key in dup_dict){
    console.log(`${key} Repeated ${dup_dict[key]} Times`)
}