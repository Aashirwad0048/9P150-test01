var arr1 = [2,3,4,5,6]
var arr2 = arr1.map((n)=>{
    if(n%2===0){
       return n*n
    }
return n})
console.log(arr2)