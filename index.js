const add = document.getElementById("add")
const sub = document.getElementById("sub")
const mult = document.getElementById("mult")
const div = document.getElementById("div")
const clear = document.getElementById("iqua")
const outPut = document.getElementById("out-put")


const input1 = document.getElementById("input1")
const input2 = document.getElementById("input2")


let num1 =Number(input1.value)
let num2 = Number(input2.value)
 
let all;
 add.addEventListener("click", function(){
  
   num1 =Number(input1.value)
   num2 = Number(input2.value)
   all  = num1+num2
   outPut.textContent = all

    
 })
sub.addEventListener("click", function(){
   num1 =Number(input1.value)
   num2 = Number(input2.value)
   all  = num1-num2
   outPut.textContent = all

 })
 mult.addEventListener("click", function(){
   num1 =Number(input1.value)
   num2 = Number(input2.value)
   all  = num1*num2
   outPut.textContent = all

 })
 div.addEventListener("click", function(){
   num1 =Number(input1.value)
   num2 = Number(input2.value)
   all  = num1/num2
   outPut.textContent = all
s
 })



 clear.addEventListener("click", function(){
    input1.value =""
    input2.value =""
    outPut.textContent=`0`

 })