// async fn -- fn whose execution make take longer time (may need to wait for some work)
//  if async fn waits, the calling program will not wait for its completion.

async function displayMessage()
{
    console.log("Message is displaying...")//3
     // await operation -- block the current execution until the task is completed
    //  below line will wait for 5000 ms
     await new Promise(resolve => setTimeout(resolve, 5000)) // simulate time taking work//4
    console.log("displayed message...")//6 
}

console.log("Before Display message....")//1
displayMessage()//2
console.log("After Display message.....")//5
// await statement should be written in async functions only.