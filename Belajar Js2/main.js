
//Perulangan for
const x = [3, 5, 12]
let total = 0
for(let i = 0; i < x.length; i++){
    total = total + x[i] 
}
console.log('Hasil Penjumlahan For:', total) 
//Perulangan while
const y = [3, 5, 12]
let totalWhile = 0
let i = 0
while(i < y.length) {
    totalWhile += y[i]
    i++
}
console.log('Hasil Penjumlahan While:', totalWhile)

//Perulangan do...while
const z = [3, 5, 12]
let totalDo = 0
let init = 0
do{
    totalDo += z[init]
    init++
}while(init < z.length)
console.log("hasil Dari do..while:", totalDo)