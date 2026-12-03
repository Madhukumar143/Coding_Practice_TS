let a = [1, 2, 3, 4, 5]
let b = [3, 4, 5, 6, 7]

for (let i of a){
    if (b.includes(i)){
        console.log(i)
    }
}