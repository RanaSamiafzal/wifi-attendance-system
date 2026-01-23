// generate random color 

const randomNumber = function(){
    const hex = "012456789ABCDEF"
    let color = "#"
    for(i = 0 ; i < 6 ; i++){
        color += hex[Math.floor(Math.random()*16)] //  select the random value from hex
    }
    return color
};

let intervalID ;
        const startChangingColor = function(){
            if(!intervalID){
                intervalID= setInterval(changingColor,1000)
            }

            function changingColor(){
                document.body.style.backgroundColor = randomNumber()
            }
        }
        document.getElementById('start').addEventListener('click',startChangingColor)




        const stopChangingColor = function(){
            clearInterval(intervalID)
            intervalID = null
        }
        document.getElementById('stop').addEventListener('click',stopChangingColor)


