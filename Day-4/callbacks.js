function getData(callback){
    setTimeout(() => {
        console.log("Data received")
        callback()
    }, 2000);
}


function displayMessage(){
    console.log("Processing completed");
}

getData(displayMessage)