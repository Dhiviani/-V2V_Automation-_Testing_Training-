//id
/*const a=document.getElementById("company")
a.textContent="Capgemini is MNC company"
a.innerText="Capgemini pune Branch"
a.innerHTML="Capgemini"*/

//class name
/*const b=document.getElementsByClassName("revenue")[0]
b.innerText="Budget"*/

//tag name
/*const c=document.getElementsByTagName("p")[1];
c.textContent="We are Testers"
c.innerHTML="We are Employees"*/

//all are changed using tagname
/*const c=document.getElementsByTagName("p")
for(let i=0;i<c.length;i++){
    c[i].textContent="Changed Paragraph"
}*/

//queryselector
/*const d=document.querySelector("#company")//id
d.textContent="Creation"
const e=document.querySelector(".nav-left")//classname
e.textContent="Infosys"
const f=document.querySelector("div")//div
f.textContent="IBM"*/

//queryselectorall
/*const g=document.querySelectorAll(".Sales")
for(let i=0;i<g.length;i++){
    g[i].textContent="Java"
}*/

//setattribute
const h=document.querySelector("header")
h.setAttribute("style","background-color:red")
//removeattribute