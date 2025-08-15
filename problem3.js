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
console.log(bestTeam({ name: "Brazil", foul: 5, cardY: 2, cardR: 0 },
{ name: "Argentina", foul: 5, cardY: 0, cardR: 0 }));



