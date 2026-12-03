let value_a = "silent"
let value_b = "madhu"

function Frequency(a:string){
    let dup_dict :{[test:string]:number} = {}
    for (let i of a){
        if(i in dup_dict){
            dup_dict[i]+=1
        }
        else{
            dup_dict[i]=1
        }
    }
    return dup_dict
}

let freq_a = Frequency(value_a)
let freq_b = Frequency(value_b)


let is_anagram = true

for (let key in freq_a){
    if (freq_a[key]!==freq_b[key]){
        is_anagram = false
    }
}

if (is_anagram){
    console.log("Given strings are Anagrams")
}
else{
    console.log("Given strings are not Anagrams")
}