let num=5;

let interval= setInterval(() => {
    console.log(num);
    num--;

    if(num==0){
        clearInterval(interval);
        console.log("TASK DONE!!");
    }
    
}, 1000);