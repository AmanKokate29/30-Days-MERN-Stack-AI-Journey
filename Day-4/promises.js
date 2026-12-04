const getData = new Promise((resolve, rejecct) => {
    setTimeout(() => {
        resolve("Data received")
    }, 2000)
});

getData.then((result) => {
    console.log(result);
    
}).catch((error) => {
    console.log(error);
})
































