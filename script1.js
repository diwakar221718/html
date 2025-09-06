//  h2=document.querySelector("h2")
// // console.dir(h2.innerText)

// h2.innerText=h2.innerText+" from apna collage"

// console.dir(h2.innerText)let


// index1
// let div=document.querySelectorAll(".box")
// console.dir(div[0].innerText)

// div[0].innerText="new unique value 1"
// div[1].innerText="new unique value 2"
// div[2].innerText="new unique value 3"

// for (item of div){
//     console.log(item.innerText)
// }

// let idx=1;
// for (item of div){
//     item.innerText=`new value ${idx}`;
//     idx++;
//     console.log(item.innerText ,)
// }


// let par=document.querySelector("p")
// console.log(par)

// let value=par.setAttribute("class","123")
// console.dir(value)

// let div=document.querySelector("div")
// console.log(div)
// div.style.backgroundColor="red"

// let newbtn=document.createElement("button")
// newbtn.innerText="click me!"
// console.log(newbtn)


// let para=document.querySelector("p")
// para.after(newbtn)

// let newheading=document.createElement("h1")
// newheading.innerHTML="<i>Hi, this is new heading</i>"

// document.querySelector("body").prepend(newheading)

// newheading.remove()


// *******practice question***********
// let button=document.createElement("button")
// button.innerText="click me!"
// button.style.backgroundColor="red"
// button.style.color="white"
// button.style.margin="10px"
// console.log(button)

// let body=document.querySelector("body")
// body.prepend(button)


// let para=document.querySelector("p");
// para.classList.add("newclass")
// console.log(para)


// ***********events***************
// syntax-> node.event=()=>{
    // handle here
// }

// let btn1=document.querySelector("#btn1")
// btn1.onclick=(e)=>{
//     console.log(e.type);
//     console.log(e.target)
//     console.log(e.clientX)
//     console.log(e.clientY)
//     // console.log("btn1 was clicked")
//     // let a=25;
//     // a++;
//     // console.log(a)  //26
// }

// event listeners
// btn1.addEventListener("click",()=>{
//     console.log("hello")
//     console.log("btn1 was clicked")
// })

// let box=document.querySelector("#box")
// box.onmouseover=(e)=>{
//     console.log(e.type)
//     console.log("you are inside box")
//     let b=4;
//     b++;
//     console.log(b)
// }

// event listeners
// box.addEventListener("mouseover",()=>{
//     console.log("hello hi")
//     console.log("inside div")
// })

// box.addEventListener("mouseover",(e)=>{
//     console.log("dimpal this is event listener")
//     console.log(e.type)
// })

// box.removeEventListener("mouseover",(e)=>{
//     console.log("dimpal this is event listener")
//     console.log(e.type)
// })


let modebtn=document.querySelector("#mode");

// modebtn.onclick=()=>{
//     console.log("you are trying change mode")
// }

let currmode="light";
modebtn.addEventListener("click",()=>{
    if (currmode==="light"){
        currmode="dark"
        document.querySelector("body").style.backgroundColor="black"
    }else{
        currmode="light"
        document.querySelector("body").style.backgroundColor="white"
    }
    console.log(currmode)
})