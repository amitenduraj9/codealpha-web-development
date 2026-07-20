let images=document.querySelectorAll(".gallery img");
let lightbox=document.getElementById("lightbox");
let lightboxImg=document.getElementById("lightbox-img");

let currentIndex=0;

function openLightbox(src){

lightbox.style.display="flex";
lightboxImg.src=src;

images.forEach((img,index)=>{
if(img.src===src){
currentIndex=index;
}
});

}

function closeLightbox(){
lightbox.style.display="none";
}

function changeImage(step){

currentIndex+=step;

if(currentIndex<0)
currentIndex=images.length-1;

if(currentIndex>=images.length)
currentIndex=0;

lightboxImg.src=images[currentIndex].src;

}

function filterImages(category){

let gallery=document.querySelectorAll(".image");

gallery.forEach(item=>{

if(category==="all"){
item.style.display="block";
}
else if(item.classList.contains(category)){
item.style.display="block";
}
else{
item.style.display="none";
}

});

document.querySelectorAll(".buttons button").forEach(btn=>btn.classList.remove("active"));
event.target.classList.add("active");

}

window.onclick=function(e){
if(e.target==lightbox){
closeLightbox();
}
}