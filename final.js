function totalFine( fare ) {

    if(typeof fare !== "number"|| fare<=0 ){
        return "Invalid"
    }
        const fine = fare + fare*(20/100)+30;
        return fine
}

function  onlyCharacter( str ) {
    if(typeof str !== "string"){
        return "Invalid"
    }
        let charecter = '';
       for(let i= 0;i<str.length;i++){
        if (str[i]!== ' '){
            charecter += str[i].toUpperCase();
        }

       }
       return charecter
}

function bestTeam(player1, player2) {

    if (!player1 || !player2 || 
        typeof player1 !== 'object' || typeof player2 !== 'object' ||
        !player1.name || !player2.name ||
        typeof player1.foul !== 'number' || typeof player2.foul !== 'number' ||
        typeof player1.cardY !== 'number' || typeof player2.cardY !== 'number' ||
        typeof player1.cardR !== 'number' || typeof player2.cardR !== 'number') {
        return "invalid";
    }
    
   
    function calculateTotalInfractions(player) {
        return player.foul + player.cardY + player.cardR;
    }
    
    const player1Total = calculateTotalInfractions(player1);
    const player2Total = calculateTotalInfractions(player2);
    
 
    if (player1Total < player2Total) {
        return player1.name;  
    } else if (player2Total < player1Total) {
        return player2.name; 
    } else {
        return "tie";      
    }
}

function  isSame(arr1 , arr2 ) {
    if(Array.isArray(arr1)!==true || Array.isArray(arr2)!==true){
        return "Invalid"
    }

    if (arr1.length !== arr2.length){
        return false
    }

    for(let i =0; i< arr1.length;i++){
        if(arr1[i]!== arr2[i]){
            return false
        }
    }
    return true
}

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