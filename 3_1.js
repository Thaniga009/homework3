let sumEven = 0;
let productOdd = 1;


for( i=2 ; i<=50; i++){
    if (i%2 ==0){
        sumEven = sumEven + i;
    }
};




for(i = 1; i<=10; i++) {
    if (i%2 !==0){
         productOdd = productOdd * i;
    }
   
};

console.log("ผลรวมเลขคู่ 2-50 = " + sumEven);
console.log("ผลรวมเลขคี่ 1-10 = " + productOdd );
