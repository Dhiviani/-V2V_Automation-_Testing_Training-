
//hide the login page
/*document.getElementById("closeBtn").addEventListener('click',hideLogin)
function hideLogin(){
    sideNavBar.style.display="block";
    mainSection.forEach(function (item){
        item.style.display="block"
    })
    loginModel.style.display="none"
}*/
//diplay the login page
/*document.getElementById("closeBtn").addEventListener('click',openLogin)
function openLogin(){
    sideNavBar.style.display="none";
    mainSection.forEach(function (item){
        navbar.style.display="none"
    })
    loginModel.style.display="block"
}*/

/*const mainform=document.getElementById("myform")
const username=document.getElementById("nameinput")
const inputname=document.getElementById("name")
mainform.addEventListener('submit',function(e){
    e.preventDefault()
    const myUserName=username.value
    inputname.textcontent=myUserName
    mainform.reset()
})
const userInput=document.getElementById("nameInput")
userInput.addEventListener("focus",function(event){
    event.target.style.background="pink"
})
userInput.addEventListener("blur",function(event){
    event.target.style.background=''
}) */

/*const myNewcolors=document.getElementById("mycolors");
const myNewBox=document.getElementById("box");
myNewcolors.addEventListener("change",function(){
    myNewBox.style.background=myNewcolors.value
})*/
/*function handleChange(){
    const mycountry =document.getElementById("country").value;
    document.getElementById("txt").textContent=" Selected Country:"+mycountry;
}*/

/*function  validationform(){
    const user=document.getElementById("nameinput").value;
    const pass=document.getElementById("passinput").value;
   if(user=="" ||pass==""){
    alert("Please enter your username and password");
    return false;
   }
 
    alert("Form Submitted!! Username is:"+user+"Password is:"+pass);
    return true; 
   
}*/

/*function myFunction(){
    const ele=document.getElementById("mydiv");
    ele.classList.add("myStyle")
}
const today=new Date()
document.write(today)<br>
document.write(today.getMonth())   
const cal=Math.round(10.60)
document.write("<h1>Calculation:",cal)
const test=["Apple","Mango","Grapes",true,65]
document.write(test[2])*/

const captials={
    india:"New Delhi",
    Tamilnadu:"Chennai",
    Maharastra:"Mumbai",
        location:function(){
        return "I work in"+this.Tamilnadu
    }
}
document.write(captials.india)