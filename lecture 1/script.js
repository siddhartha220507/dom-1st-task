var inc = document.getElementById("inc");
var dec = document.getElementById("dec");
var h2 = document.querySelector("h2");



let count = 0;
   inc.addEventListener('click', function(){
         count++;
         h2.innerText = count;
      })
   dec.addEventListener('click', function(){
         count--;
         h2.innerText = count;
      })
   
