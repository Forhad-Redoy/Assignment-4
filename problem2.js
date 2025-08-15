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
console.log(onlyCharacter(true));
