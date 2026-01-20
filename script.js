const btns = document.querySelectorAll(".btnsFAQ");
const divs = document.querySelectorAll(".accordeon-content");

console.log(btns);


btns.forEach((btn)=>{
          btn.addEventListener("click",(e)=>{

                    btn.classList.toggle("active");

                    const nextItem = btn.nextElementSibling;


                    if (nextItem.style.maxHeight){

                              nextItem.style.maxHeight = null;
                    }else {

                              nextItem.style.maxHeight = "100px";
                              nextItem.style.maxHeight = nextItem.scrollHeight + "px";
                    console.log(nextItem.scrollHeight); 
                    }
                       

                    console.log(nextItem);
                    
divs.forEach((div)=>{
                            console.log(div);
                    })
console.log("clicked" + btn.textContent);

          });

})