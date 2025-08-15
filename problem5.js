function  resultReport( marks ) {
    if (Array.isArray(marks)!==true  ){
        return "Invalid"
    }
    if (marks.length===0){
        return {finalscore:0,fail:0,pass:0}
    }


    let sum =0;
    let failcount =0;
    let passcount =0;
    for(let i=0;i<marks.length;i++){
        let num =marks[i]
        sum +=num;

        if(num<40){
        failcount++
    }
    else{
        passcount++
    }

    }
    const average =sum/marks.length;

   
    
    return{
        finalScore:Math.round(average),
        fail:failcount,
        pass:passcount
    }


}
console.log(resultReport([100]))
