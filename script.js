let image=document.getElementById("image");
console.log(image.getAttribute("src"));

function changeimage()
{
    let imagechanger=document.getElementById("image2");
    imagechanger.setAttribute("src" , "download.jpg");
    console.log(imagechanger.getAttribute("src"));
}

let placeholderadder=document.getElementById("field");
placeholderadder.setAttribute("placeholder" ,"Enter your name");

function enablename()
{
 let getfield=document.getElementById("field2");
 getfield.removeAttribute("disabled");
}

let para=document.getElementById("paragraph");
console.log(para.hasAttribute("class"));

function changelink()
{
    let linkchanger=document.getElementById("Link");
    linkchanger.setAttribute("href" ,"https://netflix.com");
}

