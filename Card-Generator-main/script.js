
let forms = document.querySelector("form")
let inputs = document.querySelectorAll("input")
// inputs.addEventListener("click" , function(){
//     inputs.setAttribute("width" , 300 +"px")
// })
let hi = document.querySelectorAll(".input")
hi.forEach(function(e){
    e.addEventListener("click" ,function(){
    console.log("Clicked");
    e.style.width="300px"

    
})})

forms.addEventListener("submit", function(dets){
    dets.preventDefault();
    let card = document.createElement("div");
    card.classList.add("card");
    // card.textContent=`${inputs[0].value}`
    
    
    let profile=document.createElement("div");
    profile.classList.add("profile");
    
    let info=document.createElement("div");
    info.classList.add("info");
    
    let img=document.createElement("img");
    img.setAttribute("src" , inputs[3].value)

     let name=document.createElement("div");
      let age=document.createElement("div");
       let email=document.createElement("div");
    
    
    card.appendChild(profile)
    card.appendChild(info)
    profile.appendChild(img)
    info.appendChild(name)
    info.appendChild(age)
    info.appendChild(email)
    name.innerHTML="<b>Name:</b>"+ inputs[0].value
    age.innerHTML="<b>Age:</b>"+ inputs[1].value
    email.innerHTML="<b>Email:</b>"+ `${inputs[2].value}`
    document.body.appendChild(card)
    console.log(inputs[0].value,
        inputs[1].value,
        inputs[2].value
    );
})
