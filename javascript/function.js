//function

/*function apple(){
    console.log("Hello Team");
    document.write("We are Testers <br><br>");
}
apple();apple();*/

//Scope

//Global Scope(access var inside and outside the fn)
/*var apple="Red";
var banana="Yellow";
var guava="Green";
function fruits()
{
    console.log(apple,banana,guava);
}
fruits();
console.log(apple,banana,guava);*/

//Function scope(only access inside the fun)
/*function fruits()
{
    var apple="Red";
    var banana="Yellow";
    var guava="Green";
    console.log(apple,banana,guava);
}
fruits();
console.log(apple,banana,guava);//it gives error*/

//Block Scope(like both of global and function scope (access both inside and outside))
/*var apple="Red";
var banana="Yellow";
var guava="Green";
function fruits(){
    console.log(apple,banana,guava);
}
fruits();

function fruits(){
    var apple="Red";
    var banana="Yellow";
    var guava="Green";
    console.log(apple,banana,guava);
}
fruits();
console.log(apple,banana,guava);*/

/*function outer(){
    let outervar="outside";
    function inner(){
        console.log(outervar);
    }
    inner();
}
outer();*/