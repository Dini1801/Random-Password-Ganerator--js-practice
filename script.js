
let button = document.getElementById("button")


let random="1234567890qwertyuioplkjhgfdsazxcvbnmQWERTYUIOPLKJHGFDSAZXCVBNM!@#$%^&*"

button.addEventListener("click",function(){
     
    let value=document.getElementById("input").value
    if (value<=16){
         let pasword=""
         for (let i=0;i<value;i++){
        let randomnum=Math.floor(Math.random()*random.length)
        
        pasword+=random[randomnum]
    }

    document.getElementById("show").innerText=pasword 
}
    else 
    {
        document.getElementById("show").innerText="Invalid Number"
    }
})
