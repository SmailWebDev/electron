"use strict"
let asideAndarticleHeight = (window.innerHeight - (document.querySelector('header').offsetHeight + 10)) + 'px'
document.querySelector('body div aside.col-4').style.minHeight 			= asideAndarticleHeight



let links = document.querySelectorAll('.modal-body a')
let elems = document.querySelectorAll('.modal-body .scrollspy-example > div')
console.log(links)
console.log(elems)
for (let i = 0 ; i < links.length ; ++i) {
  links[i].onclick = function () {
    for (let j = 0 ; j < elems.length ; ++j) {
      	elems[j].style.display = 'none'
      	links[j].style.backgroundColor = 'white'
    }
    elems[i].style.display = 'block'
    links[i].style.backgroundColor = 'grey'
  }
}




/*
let lin = document.querySelectorAll('.accordion-body a')
let elm = document.querySelectorAll('.accordion-body .scrollspy-example > div')

for (let i = 0 ; i < lin.length ; ++i) {
  lin[i].onclick = function () {
    for (let j = 0 ; j < elm.length ; ++j) {
        elm[j].style.display = 'none'
        lin[j].style.backgroundColor = 'white'
    }
    elm[i].style.display = 'block'
    lin[i].style.backgroundColor = 'grey'
  }
}*/