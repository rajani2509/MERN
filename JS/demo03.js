function f1(n1,n2){
    console.log("Inside f1(n1,n2)")
}
f1()
f1(10)
f1(10,20)
f1(10,20,30)

function f2(value){
    console.log(`value - ${value} , type of value - ${typeof value}`)
}
f2()
f2(10)
f2("rajani")
f2(11.22)
f2("Rajani",10)