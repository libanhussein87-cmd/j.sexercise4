function myPromise(){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const message = true;
            if(message) {
                resolve("promise completed successfully!");
            } else{
                reject("Something went wrong!");
            }
        }, 2000);
    })
}
// myPromise()
//    .then((data) => console.log("user data", data))
//    .catch((error) => console.log(error));


async function displayUserData(){
    try{
        //successtatus
        const message = await myPromise();
        console.log(message)

    }catch (err) {
        //error
        console.log(err)

    }

}
displayUserData();