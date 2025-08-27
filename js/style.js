"use strict";

//document.querySelector('body aside').style.height = window.innerHeight + "px"

let asideAndarticleHeight = (window.innerHeight - (document.querySelector('header').offsetHeight + 10)) + 'px'
document.querySelector('body div aside.col-4').style.minHeight 			= asideAndarticleHeight
