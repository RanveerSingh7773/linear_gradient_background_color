 let btn1=document.getElementById("mybutton");
      let btn2=document.getElementById("mybutton2");
      let copydiv=document.querySelector(".code-box");
      let rgb1="#fff";
      let rgb2="#000";


      const hexvalues=()=>{
        let myhexavalues="0123456789abcdef";
        let color="#";
        
        for(let i=0; i<6; i++){
          color=color+myhexavalues[Math.floor(Math.random()*16)];
        }
        return color;
      } 

       const handlebutton1=()=>{
          rgb1=hexvalues()
        console.log(rgb1);
        document.body.style.backgroundImage= `linear-gradient(to right,${rgb1},${rgb2})`;
        copydiv.innerHTML=` background-image: linear-gradient(to right,${rgb1}, ${rgb2})`;
        btn1.innerHTML=rgb1;
        
      }

       const handlebutton2=()=>{
         rgb2=hexvalues()
        console.log(rgb2);
         document.body.style.backgroundImage= `linear-gradient(to right,${rgb1},${rgb2})`;
          copydiv.innerHTML=` background-image: linear-gradient(to right,${rgb1}, ${rgb2})`;
          btn2.innerHTML=rgb2;
       }

     copydiv.addEventListener("click", () => {
  navigator.clipboard.writeText(copydiv.innerHTML)
    .then(() => {
      alert("Code copied successfully! ✅");
    })
    .catch(() => {
      alert("Failed to copy ❌");
    });
});



      btn1.addEventListener("click",handlebutton1)
      btn2.addEventListener("click",handlebutton2)
      
      copydiv.addEventListener("click",()=>{
        navigator.clipboard.writeText(copydiv.innerHTML)
      })
        
 