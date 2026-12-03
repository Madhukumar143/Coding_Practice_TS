let n = 5
/*for (let i = 0; i < n; i++) {
    let r = ""
    for (let j = 0; j < n-i-1; j++) {
        r+=" ";
    }
    for (let j = 0;j<i+1;j++){
        r+="* ";
    }
    console.log(r)

}

for (let i=0;i<n;i++){
    let r = ""
    for (let j= 0 ;j<i+1;j++){
        r+="*"
    }
    console.log(r)
}
    */

for (let i = 1; i < n+1; i++) {
    let r = ""
    for (let j =1;j<i+1;j++){
        r+=j
     }
    console.log(r)
}