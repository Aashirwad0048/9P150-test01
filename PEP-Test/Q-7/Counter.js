function adder( count){
    function increase(){
        count++
        console.log(count)
    }
    return increase
}

var increment = adder(0)
increment()
increment()