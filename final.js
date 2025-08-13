
//Proble01
function totalFine(fare) {

    // You have to write your code here

    if (typeof fare !== "number" || fare <= 0) {
        return "Invalid";
    }
    else{
    let surcharge = fare * 0.20,
        serviceCharge = 30,
        total = fare + surcharge + serviceCharge;
        return total;
    }
    
}

//Proble02
function onlyCharacter(str) {

    // You have to write your code here

    if (typeof str !== "string") {
        return "Invalid";
    }
    let result = "";
    for (let i = 0; i < str.length; i++) {
        if (str[i] !== " ") {
            result += str[i];
        }
    }
    return result.toUpperCase();
}

//Proble03
function bestTeam(player1, player2) {

    // You have to write your code here

    if (typeof player1 !== "object" || typeof player2 !== "object" || player1 === null || player2 === null || Array.isArray(player1) || Array.isArray(player2)) {
        return "Invalid";
    }
    let total1 = player1.foul + player1.cardY + player1.cardR;
    let total2 = player2.foul + player2.cardY + player2.cardR;
    if (total1 < total2) {
        return player1.name;
    } else if (total2 < total1) {
        return player2.name;
    } else {
        return "Tie";
    }
}

//Proble04
function isSame(arr1, arr2) {

    // You have to write your code here

    if (!Array.isArray(arr1) || !Array.isArray(arr2)) {
        return "Invalid";
    }
    if (arr1.length !== arr2.length) {
        return false;
    }
    for (let i = 0; i < arr1.length; i++) {
        if (arr1[i] !== arr2[i]) {
            return false;
        }
    }
    return true;
}

//Proble05
function resultReport(marks) {

    // You have to write your code here

    if (!Array.isArray(marks)) {
        return "Invalid";
    }
    let total = 0;
    let passCount = 0;
    let failCount = 0;
    for (let i = 0; i < marks.length; i++) {
        total += marks[i];
        if (marks[i] >= 40) {
            passCount++;
        } else {
            failCount++;
        }
    }
    let avg = marks.length > 0 ? Math.round(total / marks.length) : 0;
    return { finalScore: avg, pass: passCount, fail: failCount };
}
