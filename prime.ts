let check_number = 5
/*let is_prime = true

for(let i = 2;i<check_number;i++){
    if(check_number%i==0){
        is_prime=false
        break;
    }
}

console.log(is_prime)*/
let result = 1
for(let i = 2; i<=check_number;i++){
    result = result * i
}
console.log(result)