//constructor function
function Person(name ="",age = 0){
    this.name = name
    this.age = age
}
const p1 = new Person()
console.log(p1)

const p2 = new Person("Anil", 20)
console.log(p2)

const p3 = new Person("ABC", 20)
p3.mobile = "1234567890"
console.log(p3)

const p4 = new Person("QRS",21, "9087654321")
p4.city = "Pune"
console.log(p4)


