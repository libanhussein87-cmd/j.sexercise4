function delayBlocking(){
    alert("delay user data");
    return "Blocking task completed!";
}
console.log("Start");
console.log (delayBlocking());
console.log("End");
function delayNonBlocking() {
    setTimeout(() => {
        console.log("Non-blocking task completed!");
    }, 2000);
}

console.log("Start");

delayNonBlocking();

console.log("End");