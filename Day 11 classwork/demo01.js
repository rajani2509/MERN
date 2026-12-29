// JS function with varible arguments
//  caller can send n number of args -- they are collected as array.
function test_function(...names){
    console.log("args:",names.length, "->", names)
    const word = "India"
    if(names.includes(word))
        console.log("India is present in the arguments")
    else 
        console.log("India is not presrnt in arguments")
}
test_function("Sunbeam","Infotech")
test_function("Rajani","India","stu","pqr")