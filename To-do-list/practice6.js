// let fruits=["apple","mango","plum","litchi","pear"];

// let result = fruits.map((currElem) =>{
//     return currElem.toUpperCase();
    
// })
// console.log(result);

function input(){
    let username=document.getElementById("username").value;
    let password=document.getElementById("password").value;

if (username && password){
    document.getElementById("result1").innerText=`username:${username}`;
    document.getElementById("result2").innerText=`password:${password}`;
}else{
    alert("please fill both fields");
}
console.log(username,password);
}
