
//Methods
//Array
//push=add
//pop=delete the last element
//shift=delete the first element
//unshift=opposite to shift("add the first element from an array and return that element")
//concat=combine two or more array and returns a new array
//join=create a new string by concatenating all the elemnts of an array and returns a string by a specified separator
/*let sports=["cricket","tennis","hockey"];
let scores=[10,20,30]
let myteam=sports.join(" ")
sports.push("football");
console.log(sports )
sports.pop()
console.log(sports )
sports.shift()
console.log(sports )
sports.unshift("swimming")
console.log(sports )
console.log(sports.length)
let result=sports.concat(scores);
console.log(myteam);*/

//slice=Returns a shallow copy of a portion of an array
//splice=change the contents of an array by removing,replacing
//indexOf=returns the first index at which a given elemnent can be found in array or -1 if it is not present
//foreach=excutes a provided function once for each array
/*let mynum=[0,1,2,3,4,5,6,7]
let mynewnum=mynum.slice(0,5)
console.log(mynum);
console.log(mynewnum);*/

let students=["Ajay","Amit","Akashy","Anish"];
//var newstudent=students.indexOf("Aniruth");
//var newstudent=students.indexOf("Anish");
//console.log(newstudent);
students.forEach(function(item,index){
    console.log(index+0+"."+item )
})

// String methods
//split
//trim=remove the white space
//var a="     testing ";
//console.log(a.split(" "))
//console.log(a.trim())
//console.log(a.toLowerCase());
//console.log(a.toUpperCase());

//single dimension
/*let marks=[10,20,30,40]
console.log(marks[1])*/

//multi dimensions
let marks=[[10,20,30],[40,50,60],[70,80,90]];
//console.log(marks[2]);
console.log(marks[2][2]);
