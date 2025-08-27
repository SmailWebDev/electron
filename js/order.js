"use strict"

window.addEventListener('DOMContentLoaded',() => {

  let checkInput = document.querySelector('#flexCheckChecked')

  checkInput.onchange = function () {
    let inputName = document.querySelector('.name')
    let inputPhoneNumber = document.querySelector('.phone-number')
    console.log(inputName,inputPhoneNumber)

  	if (this.value == 'on') {
  	  this.value = true
  	  inputName.removeAttribute('disabled','disabled')
  	  inputPhoneNumber.removeAttribute('disabled','disabled')
  	}
  	else if (this.value == 'true') {
  	  this.value = false
  	  inputName.setAttribute('disabled','disabled')
  	  inputPhoneNumber.setAttribute('disabled','disabled')
      inputName.value = ''
      inputPhoneNumber.value = ''
  	}
  	else {
  	  this.value = true
  	  inputName.removeAttribute('disabled','disabled')
  	  inputPhoneNumber.removeAttribute('disabled','disabled')
  	}
  }

  //handling close btn whene trying to validate the order and the modal of the message of the day existe as of apears
  let modalAnnuler = document.querySelector('.annuler')
  modalAnnuler.onclick = function () {
    let modalClose = document.querySelector('.clo')
    modalClose.click()
    console.log('salut')
  }



    //le calcule de la main d'oeuvre et le prix total des produits
    let mainOeuvre = document.querySelectorAll('article input')[3]
    let totalProdPrices = document.querySelector('.totalPrice')
    let mainOeuvreAndProducts = document.querySelector('.prices-table thead:nth-child(3) th')
    let mainOeuvreAndProductsBenif = document.querySelector('.prices-table thead:nth-child(2) th')
    let productsBenifAndMainOeuv = document.querySelector('.prices-table thead:nth-child(4) th')

    mainOeuvre.onkeyup = function () {
      if (totalProdPrices.innerText == '') {
        if (this.value >= 0 && this.value != '') {
          mainOeuvreAndProducts.innerText = this.value + ' DA'
          productsBenifAndMainOeuv.innerText = this.value + ' DA'
        }

        else if (this.value == ''){
          mainOeuvreAndProducts.innerText = 0 + ' DA'
          productsBenifAndMainOeuv.innerText = 0 + ' DA'
        }
      }
      else {
        if (this.value >= 0 && this.value != '') {
          let total = parseFloat(totalProdPrices.innerText) + parseFloat(this.value)
          mainOeuvreAndProducts.innerText = total + ' DA'

          total = parseFloat(mainOeuvreAndProductsBenif.innerText) + parseFloat(this.value) + ' DA'
          productsBenifAndMainOeuv.innerText = total
        }
        else if (this.value == ''){
          let total = parseFloat(totalProdPrices.innerText)
          mainOeuvreAndProducts.innerText = total + ' DA'

          total = parseFloat(mainOeuvreAndProductsBenif.innerText) + ' DA'
          productsBenifAndMainOeuv.innerText = total
        }
      }
    }

  document.querySelector('.modal-dialog .modal-body').style.height = (window.innerHeight - 200) + 'px'

  //use the select to select tables :
  let filterTables = document.querySelector('.filter-tables')

  filterTables.onchange = function () {
    let tables = document.querySelectorAll('article .cont-tables table')
    console.log(tables)
    if (filterTables.value == -1) {
      for (let i = 0 ; i < tables.length; ++i) {
        tables[i].classList.add('show')
        tables[i].classList.remove('hide')
      }
    }
    else {
      for (let i = 0 ; i < tables.length ; ++i) {
        tables[i].classList.add('hide')
        tables[i].classList.remove('show')
      }
      tables[parseFloat(filterTables.value)].classList.add('show')
      tables[parseFloat(filterTables.value)].classList.remove('hide')
    }

  }
  
})



