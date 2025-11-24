//Task FullName
let Full_Name="  Saja Khaled Zaki Yaseen  ";
console.log(Full_Name.trim());
console.log(Full_Name.trimStart());
console.log(Full_Name.trimEnd());
console.log(Full_Name.padStart(30,"*"));
console.log(Full_Name.padEnd(30,"*"));
console.log(Full_Name.charAt(10));
console.log(Full_Name.charCodeAt(10));
console.log(Full_Name.split(","));
console.log(Full_Name.length);
console.log(Full_Name.slice(1,15));
console.log(Full_Name.substring(1,5));
console.log(Full_Name.substr(1,15));
console.log(Full_Name.replace("a","$"));
console.log(Full_Name.replaceAll("a","$"));
console.log(Full_Name.toUpperCase());
console.log(Full_Name.toLowerCase());
console.log(Full_Name.concat("Alqadoome"));
console.log(Full_Name.indexOf("Saja"));
console.log(Full_Name.lastIndexOf("Ya"));
console.log(Full_Name.search(/Y/));
console.log(Full_Name.match(/a/g));
console.log(...Full_Name.matchAll(/a/g));
console.log(Full_Name.includes("Sa"));
console.log(Full_Name.startsWith("X"));
console.log(Full_Name.endsWith("ee"));

//month
let Month=Number(prompt("Enter Months"));
let monthName = "";
switch(Month)
{
    case 1:
        console.log("January");
        break;
    case 2:
        console.log("February");
           break;
    case 3:
        console.log("March");
           break;
    case 4:
        console.log("April");
           break;
    case 5:
        console.log("May");
           break;
    case 6:
        console.log("June");
           break;
    case 7:
        console.log("July");
           break;
    case 8:
        console.log("August");
           break;
    case 9:
        console.log("September");
        break;  
    case 10:
        console.log("October");
           break;
    case 11:
        console.log("November");
           break;
    case 12:
        console.log("December");
    break;
    

}
document.getElementById("monthResult").innerHTML = monthName;

//loop
let count = 1; 

for (let i = 1; i <= 4; i++) {
    document.writeln("<br>");
    for (let j = 1; j <= i; j++) {
        document.writeln(count + " ");
        count++;
    }
}
document.writeln("<br>");
document.writeln("------------------- ");
document.writeln("<br>");



for(let num=1;num<=100;num++)
{
    if(num%13==0)
    {
        document.writeln(+num+" ");
    }

}

document.writeln("<br>");
document.writeln("------------------- ");
document.writeln("<br>");

//function
function multiplication2(num1,num2)
{
return (num1*num2);
}
let Number1=Number(prompt("Enter Number 1"));
let Number2=Number(prompt("Enter Number 2"));
let Result=multiplication2(Number1,Number2);
document.writeln("Result = ",Result);


document.writeln("<br>");
document.writeln("------------------- ");
document.writeln("<br>");

function AreaTriangle(base ,height)
 {
return(0.5*base*height);   
}
let base=Number(prompt("Enter base"));
let height=Number(prompt("Enter height"));
let Area=AreaTriangle(base,height);
document.writeln("Area = ",Area);

document.writeln("<br>");
document.writeln("------------------- ");
document.writeln("<br>");

function isPandigital(number) {
    let str = number.toString(); 
    for (let digit = 0; digit <= 9; digit++) {
        if (!str.includes(digit.toString())) {
            return false;
        }
    }
    return true; 
}

document.writeln(isPandigital(98140723568910));
document.writeln("<br>");
document.writeln(isPandigital(90864523148909)); 


document.writeln("<br>");
document.writeln("------------------- ");
document.writeln("<br>");

let FavoriteDrink=prompt("Enter Foverate Drink");
switch(FavoriteDrink)
{
    case "Banana":
      document.writeln("20 Doller");
      break;
    case "Apple":
      document.writeln("15 Doller");
        break;
    case "Orange":
      document.writeln("18 Doller");
        break;
    case "Lemon":
      document.writeln("20 Doller");
        break;
    default:
        document.writeln("Drink not found");
}

document.writeln("<br>");
document.writeln("------------------- ");
document.writeln("<br>");
function FullName(First_Name,Last_Name)
{
return First_Name+" "+Last_Name;
}

document.writeln(FullName("Saja","Yaseen"))


document.writeln("<br>");
document.writeln("------------------- ");
document.writeln("<br>");
function tellfortune(numberOfChild,NamePartner,location,jobTitle)
{
return (numberOfChild+" "+NamePartner+" "+location+" "+jobTitle);

}
document.writeln(tellfortune(0,"axs","Jordan","FullStackDeveloper"));

document.writeln("<br>");
document.writeln("------------------- ");
document.writeln("<br>");
 function calculateDogAge(age)
 {
    return (age*7);
 }
 document.writeln("Your doggie is"+ calculateDogAge(1)+" years old in dog years!");