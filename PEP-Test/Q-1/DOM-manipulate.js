var container = document.getElementById("container")
var ul = document.createElement("ul")
ul.innerHTML="<li id='acces'>Rahul-81</li> <li id='access1'>Rohan-76</li><li id='access2'>Omega-89</li>"
console.log(container.children)
container.appendChild(ul)

var li = document.querySelector("#acces")
li.style.backgroundColor ='red'
var li2 = document.querySelector("#access1")
li2.style.backgroundColor ='blue'
var li3 = document.querySelector("#access2")
li3.style.backgroundColor ='lime'

