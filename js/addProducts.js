
let selectCategorie = document.querySelector('article select')

let form = document.querySelector('form')

selectCategorie.addEventListener('change', function() {
	let selectedForm
	switch (this.value) {
		case '1' ://huile
	      replaceShowByHide()
	      selectedForm = document.querySelector('.form-1')
	      selectedForm.classList.add('show')
		  break

		case '2' ://glaciole
	      replaceShowByHide()
	      selectedForm = document.querySelector('.form-2')
	      selectedForm.classList.add('show')
		  break;

		case '3' ://additif
	      replaceShowByHide()
	      selectedForm = document.querySelector('.form-3')
	      selectedForm.classList.add('show')
		  break;

		case '4' ://filtre
	      replaceShowByHide()
	      selectedForm = document.querySelector('.form-4')
	      selectedForm.classList.add('show')
		  break;

		case '5' ://plaqutte de frein
	      replaceShowByHide()
	      selectedForm = document.querySelector('.form-5')
	      selectedForm.classList.add('show')
		  break;

		case '6' ://eau destille
	      replaceShowByHide()
	      selectedForm = document.querySelector('.form-6')
	      selectedForm.classList.add('show')
		  break;

	}
})

let replaceShowByHide = () => {
  let forms = document.querySelectorAll('.container-forms form')
  forms.forEach((form) => {
  	form.classList.remove('show')
  	form.classList.add('hide')
  })
}

//this is for the page's style.
let asideAndarticleHeight = (window.innerHeight - (document.querySelector('header').offsetHeight + 10)) + 'px'
document.querySelector('body div aside.col-4').style.minHeight 			= asideAndarticleHeight
document.querySelector('#container-form :nth-child(1)').style.minHeight = asideAndarticleHeight


/*  */