function countdown(n) {
    let currentNumber = n;

    
    const timer = setInterval(() => {
        if (currentNumber >= 1) {
            console.log(currentNumber);
            currentNumber--; 
        } else {
            console.log("Liftoff!");
            clearInterval(timer); 
        }
    }, 1000); 
}


countdown(5);
