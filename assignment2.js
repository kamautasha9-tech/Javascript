let salary=100008

if (salary<=30000){
    console.log("tax rate 10%");
    
}

else if (salary>=30001 && salary<=60000 ){
    console.log("tax rate 15%");
    
}

else if(salary>=60001 && salary<=100000){
    console.log("tax rate 20%");
    
}

else if(salary<100001) {
    console.log("tax rate 25%");
    
}

else{
    console.log("no tax rate");
    
}
    
    
