const clock =document.getElementById('clock')


setInterval(function(){
    let date = new Date();
    clock.innerHTML = date.toLocaleTimeString();
},1000 )


// used set time interval for updating time continuously 
// with 1sec of interval 