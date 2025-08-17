function totalFine( fare ) {
    // You have to write your code here
    if(typeof fare !== "number" || fare <= 0 ){
        return "Invalid";
    }
    let fineCharges = fare * (20/100) + 30;
    let totalCharge = fare + fineCharges;
    return totalCharge;
};

function onlyCharacter( str ) {
    // You have to write your code here
    if(typeof str !== "string"){
        return "Invalid";
    }
    let string = str.replace(/\s/g,"");
    let finalString = string.toUpperCase();
    return finalString;
};

function bestTeam( player1, player2 ) {
    // You have to write your code here
    if(typeof player1 !== "object" || typeof player2 !== "object"){
        return "Invalid";
    };
    let totalPlayer1 = player1.foul + player1.cardY + player1.cardR;
    let totalPlayer2 = player2.foul + player2.cardY + player2.cardR;

    if(totalPlayer1 < totalPlayer2){
        return player1.name;
    }
    else if(totalPlayer2 < totalPlayer1){
        return player2.name;
    }
    else{
        return "Tie"
    }

};

function isSame(arr1 , arr2 ) {
    // You have to write your code here
    if(!Array.isArray(arr1) || !Array.isArray(arr2)) {
        return "Invalid";
    }

    if(arr1.length !== arr2.length){
        return false;
    }
    else{
        for(let i=0; i < arr1.length; i++){
            if(arr1[i] !== arr2[i]){
                return false;
            }
        }
    }
    return true;

};

function  resultReport( marks ) {
    // You have to write your code here

    if(!Array.isArray(marks)){
        return "Invalid";
    }
    if(marks.length === 0){
        return { finalScore: 0, pass: 0, fail: 0 };
    }
    let passSubjects =0;
    let failSubjects = 0;
    for(let mark of marks){
        if(mark >=40 ){
            passSubjects++;
        }
        else{
            failSubjects++;
        }
    }
    let totalMarks =0;
    for(let mark of marks){
        totalMarks = totalMarks + mark;
    }
    let avgMarks = Math.round(totalMarks / marks.length);
    return {
        finalScore: avgMarks,
        pass:passSubjects,
        fail:failSubjects,
    }
};



