// All of the Node.js APIs are available in the preload process.
// It has the same sandbox as a Chrome extension.

/*
  notice :
   the preload file gets executed on each html file that is loaded on the window automaticly
   which means that i need make if conditions to check whitch html file is loaded before
   exchanging data between the server and the client using this preload file because
   the preload.js file is the single link between the client and the server.
*/

//the function that contains each html file function :
function ifItsThePage(statement,callBack) {
  if (statement) {
  	callBack()
  }
}

const { ipcRenderer } = require('electron')

window.addEventListener('DOMContentLoaded', () => {

  let indexPage = document.body.classList[0] == 'index-main'
  ifItsThePage(indexPage,jsForIndexPage)

  let addProductsPage = document.body.classList[0] == 'add-products'
  ifItsThePage(addProductsPage, jsForAddProductsPage)

  let tablesPage = document.body.classList[0] == 'tables-prods'
  ifItsThePage(tablesPage, gettingTablesData)

  let ordersPage = document.body.classList[0] == 'orders'
  ifItsThePage(ordersPage, sendingOrdersToDb)

  let creditePage = document.body.classList[0] == 'credit'
  ifItsThePage(creditePage, showingCredits)
  
})

function jsForIndexPage() {
  //document.body.addEventListener('click', sendingFormDataToDatabase2)
  gettingTablesData2()
  gettingProductsData()

  validateOrder()
}


function validateOrder(prodsSel = []) {
  let validBtn = document.querySelector('.btn-valid')

  let prodsSelected = prodsSel
  validBtn.onclick = function () {

    let prx_ttl_prdsElem = document.querySelector('.prds')
    let ttl_benef_prds = document.querySelector('.benef-prds')
    let eouv_prds = document.querySelector('.eouv-prds')
    let benef_eouv_prds = document.querySelector('.benef-eouv-prds')

    let prx_ttl_prds = parseFloat(prx_ttl_prdsElem.innerText)
    let ttl_bnf_prds = parseFloat(ttl_benef_prds.innerText)
    let prx_ttl = parseFloat(eouv_prds.innerText)
    let ttl_bnf = parseFloat(benef_eouv_prds.innerText)

    let vehicule = document.querySelector('.vehicule').value
    let telephone = document.querySelector('.teleph').value

    let eouv = document.querySelector('.oeuv').value
    let eouvVal = parseFloat(document.querySelector('.mont-oeuv').value)

    //handle the credit :
    let credit = document.querySelector('.form-check input[type=checkbox]')
    let credCkeck = credit.value
    console.log(credCkeck)
    if (credCkeck == 'on') {
      credCkeck = false
    }
    let creditPack = {}
    creditPack.credit = false
    if (credCkeck == 'true') {
      creditPack.credit = true
      creditPack.name = document.querySelector('.name').value
      creditPack.mont = document.querySelector('.total-mont').value
    }
    if (prx_ttl > 0) {
      //sends necessary data to the server side
      let packet = {
        coordonnes: {
          telephone,
          vehicule
        },
        oeuvre: {
          eouv,
          eouvVal
        },
        creditPack,

        prx_ttl_prds,
        ttl_bnf_prds,
        prx_ttl,
        ttl_bnf
      }
      //now i will take the products selected from the table
      let idsProducts = document.querySelectorAll('#table-7 tbody tr input[type=hidden]')
      let quantElemts = document.querySelectorAll('#table-7 tbody tr input[type=number]')
      let prices = document.querySelectorAll('#table-7 tbody tr :nth-child(3)')
      let arrProds = []
      console.log('pp', prices)
      for (let i = 0 ; i < idsProducts.length ; ++i) {
        arrProds.push({
          id_prod: idsProducts[i].value,
          prix_vent_actuel: parseFloat(quantElemts[i].value),
          quantite: parseFloat(prices[i].innerText)/parseFloat(quantElemts[i].value)
        })
      }

      //now arrProds contains arrays that conatin id of product quantity selled and the price of sell per product
      packet.prodsSelected = arrProds

      let inpVehicule = document.querySelector('.vehicule')
      let nomVehicule = inpVehicule.value
      if (nomVehicule != '') {
        // send
        console.log(packet)
        send('ch29', packet)
        ipcRenderer.on('ch62', (e, args) => {
          //location.reload()
          //show that the day is an off inside the modal
          let showOffBtn = document.querySelector('#showoff')
          showOffBtn.click()
        })
        /*
          now if the order is successfuly stored in the day and db ...
        */
        ipcRenderer.on('ch63', (e, args) => {
          //reload the page
          location.reload()
        })

        ipcRenderer.on('ch64', (e, args) => {
          //reload the page
          location.reload()
        })
      }
      else {
        inpVehicule.style.borderColor = 'red'
        console.log('noo')
      }
      inpVehicule.onkeypress = function() {
        inpVehicule.style.borderColor = '#ced4da'
      }
    }
  }
}

/* ch2 */
let data
function jsForAddProductsPage() {
  //on this function we will work on submitting the form data to the database
  let selectCategories = document.querySelector('article #container-form :first-child select')
  data = {
        product: 1/*'huile'*/,
        fullData: [] /*{}*/
      }
  // all button's forms
  let forms = document.querySelectorAll('form')
  console.log(forms)
  forms.forEach((form) => {
    form.onsubmit = function (ev) {
      sendingFormDataToDatabase(ev)
    }
  })
}



function sendingFormDataToDatabase(e) {
  e.preventDefault()
  //precising the product category
  let product =  document.querySelector('.prdt')
  data.product = product.value

  let containersOfInputs = [...document.querySelectorAll('form.show > div')]
  for (let i = 0 ; i < containersOfInputs.length ; ++i) {
    let itsInput = containersOfInputs[i].firstElementChild.tagName.toLowerCase()
    if (itsInput == 'input') {//handling the inputs
      let name  = containersOfInputs[i].children[1].innerText.toLowerCase()
      let value = containersOfInputs[i].firstElementChild.value
      data.fullData.push(value)//[name, value]
      //data.fullData[name] = value
    }
    else {//handling selects
      //some work here now
      let name        = containersOfInputs[i].children[0].innerText
      //abstrating the name
      name = /\w+/.exec(name)[0].toLowerCase()
      let value
      let optionValue = containersOfInputs[i].children[1].value
      let options     = [...containersOfInputs[i].children[1].children]
      
      for (let j = 0 ; j < options.length ; ++j) {
        if (options[j].value == optionValue)
          value = options[j].innerText
        else if (optionValue == '')
          value = ''
      }
      //data.fullData[name] = value
      data.fullData.push(value)//[name,value]
    }
  }
  console.log(data)
  //sending data to the main process using channel 'ch1' :
  send('ch1',data)
  //data = {
    //product: '',
    //fullData: {}
  //}
  data.fullData = []//{}
  location.reload()
}


/*ch16*/
function gettingTablesData() {
  //telling the main.js that the tables page has loaded successfully
  send('ch2',true)
  ipcRenderer.on('ch3', (e, args) => {
    //data received from the frontale side are inside args parametter
    let containerTables = [...document.querySelectorAll('article > div')]
    for (let i = 0 ; i < args.length ; ++i) {
      let table = containerTables[i].firstElementChild
      if (table.lastElementChild.tagName == 'TBODY')
        table.removeChild(table.lastElementChild)
      switch(args[i].product) {
        case i+1 :
          creatingDataTables(table,args[i].data,args[i].product)
        break
      }
    }
    //deletingBlankTables()
  })

  //the same treatement but with another channel
  ipcRenderer.on('ch17', (e, args) => {
    //data received from the frontale side are inside args parametter
    let containerTables = [...document.querySelectorAll('article > div')]
    for (let i = 0 ; i < args.length ; ++i) {
      let table = containerTables[i].firstElementChild
      if (table.lastElementChild.tagName == 'TBODY')
        table.removeChild(table.lastElementChild)
      switch(args[i].product) {
        case i+1 :
          creatingDataTables(table,args[i].data,args[i].product)
        break
      }
    }
    let filterTables = document.querySelector('.filter-tables')
    filterTables.value = -1
    let tables = document.querySelectorAll('article table')

    //the setTimeout is usefull for the best performance :
    setTimeout(() => {
      for (let i = 0 ; i < tables.length ; ++i) {
        tables[i].classList.add('show')
        tables[i].classList.remove('hide')
      }
    },0)
    //making the for loop executes first
    setTimeout(() => {
      deletingBlankTables()
    },0)
  })

  //and now for the search button :
  let searchBtn = document.querySelector('.btn-search')
  searchBtn.onclick = function () {
    let searchInp = document.querySelector('.search-inp')
    let value = searchInp.value
    if (searchInp.value != '') {
      send('ch16', value)
      //searchInp
    }
    let closeBtn = document.querySelector('.cls')
    closeBtn.onclick = () => {
      console.log('hellllo')
      gettingTablesData()
      showBlankTables()
      searchInp.value = ''
    }
  }
}

/*these two functions are for the list of products page*/
let deletingBlankTables = () => {
  let tables = document.querySelectorAll('table')
  for (let i = 0 ; i < tables.length ; ++i) {
    let childrenLength = tables[i].querySelector('tbody').firstElementChild.children.length
    console.log(childrenLength)
    if (childrenLength == 1) {
      tables[i].classList.add('hide')
      tables[i].classList.remove('show')
    }
  }
}

let showBlankTables = () => {
  let tables = document.querySelectorAll('table')
  for (let i = 0 ; i < tables.length ; ++i) {
    let childrenLength = tables[i].querySelector('tbody').firstElementChild.children.length
    console.log(childrenLength)
    if (childrenLength == 1) {
      tables[i].classList.remove('hide')
      tables[i].classList.add('show')
    }
  }
}



/*these two functions are for the index page (order's page) products*/
/*let deletingBlankTables2 = () => {
  let tables = document.querySelectorAll('.cont-tables table')
  for (let i = 0 ; i < tables.length ; ++i) {
    let childrenLength = tables[i].querySelector('tbody').firstElementChild.children.length
    console.log(childrenLength)
    if (childrenLength == 1) {
      tables[i].classList.add('hide')
      tables[i].classList.remove('show')
    }
  }
}*/

/*let showBlankTables2 = () => {
  let tables = document.querySelectorAll('.cont-tables table')
  for (let i = 0 ; i < tables.length ; ++i) {
    let childrenLength = tables[i].querySelector('tbody').firstElementChild.children.length
    console.log(childrenLength)
    if (childrenLength == 1) {
      tables[i].classList.remove('hide')
      tables[i].classList.add('show')
    }
  }
}*/

//the same function but for the order's page
function gettingTablesData2() {
  //telling the main.js that the tables page has loaded successfully
  send('ch2', true)
  ipcRenderer.on('ch3', (e, args) => {
    //data received from the frontale side are inside args parametter
    let containerTables = [...document.querySelectorAll('article .cont-tables .modal-body > div')]
    for (let i = 0 ; i < args.length ; ++i) {
      let table = containerTables[i].firstElementChild
      if (table.lastElementChild.tagName == 'TBODY')
        table.removeChild(table.lastElementChild)
      switch(args[i].product) {
        case i+1 :
          creatingDataTables(table,args[i].data,args[i].product)
        break
      }
    }
  })


/* parseFloat */

  //the same treatement but with another channel
  /*ipcRenderer.on('ch17', (e, args) => {
    //data received from the frontale side are inside args parametter
    let containerTables = [...document.querySelectorAll('article .cont-tables .modal-body > div')]
    for (let i = 0 ; i < args.length ; ++i) {
      let table = containerTables[i].firstElementChild
      if (table.lastElementChild.tagName == 'TBODY')
        table.removeChild(table.lastElementChild)
      switch(args[i].product) {
        case i+1 :
          creatingDataTables(table,args[i].data,args[i].product)
        break
      }
    }
    gettingProductsData()
    let filterTables = document.querySelector('.filter-tables')
    filterTables.value = -1
    let tables = document.querySelectorAll('article .cont-tables table')

    //the setTimeout is usefull for the best performance :
    setTimeout(() => {
      for (let i = 0 ; i < tables.length ; ++i) {
        tables[i].classList.add('show')
        tables[i].classList.remove('hide')
      }
    },0)
    //making the for loop executes first
    setTimeout(() => {
      deletingBlankTables2()
    },0)
  })*/

  //and now for the search button :
  /*let searchBtn = document.querySelector('.btn-search')
  searchBtn.onclick = function () {
    let searchInp = document.querySelector('.search-inp')
    let value = searchInp.value
    if (searchInp.value != '') {
      send('ch16', value)
      //searchInp
    }
    let closeBtn = document.querySelector('.cls')
    closeBtn.onclick = () => {
      console.log('hellllo')
      gettingTablesData2()
      gettingProductsData()
      showBlankTables2()
      searchInp.value = ''
    }
  }*/
}

function showTheMoreModal(th, arr, inde, prodType) {
  th.onclick = () => {
    let btn = document.querySelector('.offcan-btn')
    let input = document.querySelector('.offcanvas input')
    //the id of the element
    input.value = arr[inde][arr[inde].length-1]
    btn.click()
    //and now manipulating the suppression and modification of each product's price
    let supp = document.querySelector('.supp')
    let modifVente = document.querySelector('.modif1')
    let modifAchat = document.querySelector('.modif2')

    let elementId = arr[inde][arr[inde].length-1]
    //deleting a product
    supp.onclick = () => {
      send('ch8', elementId)
      ipcRenderer.on('ch7', (e, args) => {
        if (args.altered) {
          location.reload()
        }
      })
    }
    //modifier le prix de vente
    modifVente.onclick = () => {
      let btnVente = document.querySelector('.btn-vente')
      btnVente.click()
      let btnMdf = document.querySelector('.btn-mdf-v')
      btnMdf.onclick = function () {
        let inp = this.parentNode.parentNode.querySelector('input')
        let val = parseFloat(inp.value)
        if (isNaN(val))
          location.reload()
        else {
          let packet = {
            id_prod: arr[inde][arr[inde].length-1],
            prix_vent: val
          }
          send('ch9',packet)
          ipcRenderer.on('ch11', (e, args) => {
            if (args.altered) {
              location.reload()
            }
          })
        }
      }
    }
    //modifier le prix d'achat
    modifAchat.onclick = () => {
      let btnAchat = document.querySelector('.btn-ach')
      btnAchat.click()
      let btnMdf = document.querySelector('.btn-mdf-a')
      btnMdf.onclick = function () {
        let inp = this.parentNode.parentNode.querySelector('input')
        let val = parseFloat(inp.value)
        if (isNaN(val))
          location.reload()
        else {
          let packet = {
            id_prod: arr[inde][arr[inde].length-1],
            prix_ach: val
          }
          send('ch10',packet)
          ipcRenderer.on('ch12', (e, args) => {
            if (args.altered) {
              location.reload()
            }
          })
        }
      }
    }

    ipcRenderer.on('ch15', (e, args) => {
      if (args.altered) {
        location.reload()
      }
    }) 

    //ajouter une quantité
    let quantBtn = document.querySelector('.modif3')
    let volumBtn = document.querySelector('.modif4')
    if (prodType == 1) {
      volumBtn.classList.remove('hide')
      volumBtn.classList.add('show')

      quantBtn.classList.remove('show')
      quantBtn.classList.add('hide')

      volumBtn.onclick = handlingQuantity
    }
    else {
      volumBtn.classList.remove('show')
      volumBtn.classList.add('hide')

      quantBtn.classList.remove('hide')
      quantBtn.classList.add('show')

      quantBtn.onclick = handlingQuantity
    }

    function handlingQuantity() {
      let btnVol = document.querySelector('.btn-vol')
      let btnQuant = document.querySelector('.btn-quant')
      let btnMdfVol = document.querySelector('.btn-mdf-vol')
      let btnMdfQuant = document.querySelector('.btn-mdf-quant')
      if (prodType == 1) {
        btnVol.click()
        btnMdfVol.onclick = sendingQuantity
      }
      else {
        btnQuant.click()
        btnMdfQuant.onclick = sendingQuantity
      }

      function sendingQuantity() {
        let inp = this.parentNode.parentNode.querySelector('input')
        let val = parseFloat(inp.value)
        if (isNaN(val))
          location.reload()
        else {
          let packet = {
            id_prod: arr[inde][arr[inde].length-1],
            quant: val
          }
          send('ch13',packet)
          /*ipcRenderer.on('ch14', (e, args) => {
            if (args.altered) {
              location.reload()
            }
          })*/
        }
      }
    }

  }
}

function creatingDataTables(elem,arr,productType) {
  let tBody
  if (arr.length == 0) {
    tBody = document.createElement('tbody')
    let tr    = document.createElement('tr')
    let th    = document.createElement('th')
    th.innerText = 'vide'
    th.setAttribute('colspan','12')
    tr.appendChild(th)
    tBody.appendChild(tr)
  }
  else {
    tBody = document.createElement('tbody')
    for (let i = 0 ; i < arr.length ; ++i) {
      let tr    = document.createElement('tr')
      let th    = document.createElement('th')
      if (document.body.classList[0] == 'tables-prods') {
        th.innerHTML = "<span class='material-icons-outlined'>more_horiz</span>"
        th.style.cursor = 'pointer'
        showTheMoreModal(th, arr, i, productType)
      }
      else {
        let checkbox = document.createElement('input')
        checkbox.type = 'checkbox'
        th.appendChild(checkbox)
      }
      tr.appendChild(th)
      for (let j = 0 ; j < arr[i].length-1/*(-1) is to ignore the id of each product*/ ; ++j) {
        let td = document.createElement('td')
        if (arr[i][j] == "")
          td.innerText = '/'
        else
          td.innerText = arr[i][j]
        tr.appendChild(td)
        console.log(arr[i][j])
      }

      let productIdHiddenInput = createHiddenInput(arr[i][arr[i].length-1])
      tr.appendChild(productIdHiddenInput)

      tBody.appendChild(tr)
    }
  }
  elem.appendChild(tBody)
}



function gettingProductsData() {
  setTimeout(() => {
    //styling the modal tables and making them usable
    let trElements = document.querySelectorAll('article .modal-body tbody > tr')
    let allTr = [...trElements]
    let selectedProducts = []
    let badge = document.querySelector('.badge')
    for (let a of allTr) {
      a.addEventListener('mouseover', function () {
      this.style.backgroundColor = 'grey'
      })
      a.addEventListener('mouseout', function () {
      this.style.backgroundColor = 'white'
      })

      let inp = [...a.querySelectorAll('input')]
      for (let a of inp) {
        a.onclick = function () {
          let id = a.parentElement.parentElement.querySelector('input[type=hidden]').value
          if (a.value == 'on'){
            a.value = 'true'
            //add the product to array
            selectedProducts.push(id)
          }
          else if (a.value == 'true') {
            a.value = 'false'
            for (let i = 0 ; i < selectedProducts.length ; ++i) {
              if (id == selectedProducts[i]) {
                //delete product from array
                selectedProducts.splice(i, 1)
              }
            }
          }
          else {
            a.value = 'true'
            //add product to the array
            selectedProducts.push(id)
          }

          //console.log(a.value)
          //send('ch20', selectedProducts)
          badge.innerText = selectedProducts.length
          gettingProductsSelledData(selectedProducts)
          //validateOrder(selectedProducts)
          /*ipcRenderer.on('ch21', (e, args) => {
            badge.innerText = args.length
            //console.log(args)
            //gettingProductsSelledData(args)

          })*/
        }
      }
    }
  }, 800)
}
/* ch1 */

function gettingProductsSelledData(arrayOfids) {
  //let btn = document.querySelectorAll('article button')[1]
  //btn.onclick = function () {
    let indexProductAndPrice = []
    let tBody = document.querySelector('#table2 tbody')
    let benificePrices = []
    let totalBenificePri = 0

/*    let ButtonChangePriceOfProduct = document.querySelector('.mod-prix')
    ButtonChangePriceOfProduct.onclick = function () {
      if (this.previousElementChild.value > 0) {
      }
    }*/

    if (arrayOfids.length) {
      send('ch4', arrayOfids)
      //here is our job :
      ipcRenderer.on('ch5', (e, args) => {
        //console.log('dataaa', args)
        for (let i = 0 ; i < args.length ; ++i) {
          let pureBinificePerProd = args[i].productData[args[i].productData.length-2] - args[i].productData[args[i].productData.length-3]
          benificePrices.push({pureBenif: pureBinificePerProd})
          totalBenificePri += benificePrices[i].pureBenif
        }
        //console.log("pure : ",benificePrices,totalBenificePri)

        document.querySelector('.prices-table thead:nth-child(2) th').innerText = totalBenificePri + ' DA'

        let mainOeuvre = document.querySelectorAll('article input')[3]
        if (mainOeuvre.value >= 0 && mainOeuvre.value != '') {
          let T = totalBenificePri + parseFloat(mainOeuvre.value) + ' DA'
          document.querySelector('.prices-table thead:nth-child(4) th').innerText = T
        }
        else if (mainOeuvre.value == ''){
          let T = totalBenificePri + ' DA'
          document.querySelector('.prices-table thead:nth-child(4) th').innerText = T
        }

        //console.log(args)
        let table = document.querySelector('#table-7')

        tBody.innerText = ''
        
        let containerTd = []
        for (let i = 0 ; i < args.length ; ++i) {
          let tr = document.createElement('tr')
          let td = document.createElement('td')

          switch (args[i].category) {
            case 1:
              td.innerText = 'huile'
            break;

            case 2:
              td.innerText = 'glaciol'
            break;

            case 3:
              td.innerText = 'additif'
            break;

            case 4:
              td.innerText = 'filtre'
            break;

            case 5:
              td.innerText = 'plaquette de frein'
            break;

            case 6:
              td.innerText = 'eau déstillée'
            break;
          }
          tr.appendChild(td)

          let td2 = document.createElement('td')
          let inputNumber = document.createElement('input')
          inputNumber.type = 'number'
          inputNumber.value = 1
          inputNumber.setAttribute('min','1')
          //if the product is oil we should then set the step as .25
          if (args[i].category == 1)
            inputNumber.setAttribute('step','0.25')

          td2.appendChild(inputNumber)
          tr.appendChild(td2)

          let td3 = document.createElement('td')
          let sellingPrice = args[i].productData[args[i].productData.length-2]
          td3.innerText = sellingPrice + ' DA'
          tr.appendChild(td3)
          containerTd.push(td3)

          // and now we should make each element id inside an hidden input
          let idElement = args[i].productData[args[i].productData.length-1]
          let hiddInp = createHiddenInput(idElement)
          console.log(hiddInp)
          tr.appendChild(hiddInp)

          //
          indexProductAndPrice.push({
            indexProd: i,
            price: sellingPrice,
            priAfterChangQuant: sellingPrice,
            productQuantity: 1
          })
          if (i == args.length-1) {
            let totalPriceCount = 0
            for (let a of indexProductAndPrice) {
              totalPriceCount += parseFloat(a.price)
            }
            let tpElement = document.querySelector('.totalPrice')
            tpElement.innerText = totalPriceCount + ' DA'
            // 1: setting the price inside the all prices table
            let prodPrices = document.querySelector('.prices-table thead:nth-child(1) th')
            let totalProdPrices = document.querySelector('.totalPrice')
            prodPrices.innerText = totalProdPrices.innerText

            // 2: setting main d'oeuvre and products prices whene selecting products
            let mainOeuvreAndProducts = document.querySelector('.prices-table thead:nth-child(3) th')
            let mainOeuvre = document.querySelectorAll('article input')[3]

            if (totalProdPrices.innerText == '') {
              if (mainOeuvre.value >= 0 && mainOeuvre.value != '')
                mainOeuvreAndProducts.innerText = parseFloat(mainOeuvre.value) + ' DA'
              else if (mainOeuvre.value == '')
                mainOeuvreAndProducts.innerText = 0 + ' DA'
            }
            else {
              if (mainOeuvre.value >= 0 && mainOeuvre.value != '')
                mainOeuvreAndProducts.innerText = parseFloat(mainOeuvre.value) + parseFloat(totalProdPrices.innerText) + ' DA'
              else if (mainOeuvre.value == '')
                mainOeuvreAndProducts.innerText = parseFloat(totalProdPrices.innerText) + ' DA'
            }


          }
          tBody.appendChild(tr)
          //to toggle a modal.
          //tr.setAttribute('data-bs-toggle','modal')
          //tr.setAttribute('data-bs-target','#productInfo')
          tr.onmouseover = () => {
            tr.style.backgroundColor = 'grey'
          }
          tr.onmouseout = () => {
            tr.style.backgroundColor = 'white'
          }
          inputNumber.onclick = function (e) {
            //whene clicking the input doesn't affect the entire parent (tr) element
            e.stopPropagation()//probleme has been solved
          }
          inputNumber.onchange = function () {
            indexProductAndPrice[i].productQuantity = this.value
            indexProductAndPrice[i].priAfterChangQuant = indexProductAndPrice[i].price * this.value
            // setting the price in the td html element
            containerTd[i].innerText = indexProductAndPrice[i].priAfterChangQuant + " DA"

            let ttPrice = 0
            for (let a of indexProductAndPrice) {
              ttPrice += parseFloat(a.priAfterChangQuant)
            }
            let tpElement2 = document.querySelector('.totalPrice')
            tpElement2.innerText = ttPrice + ' DA'
            //setting the price inside the all prices table
            let prodPrices = document.querySelector('.prices-table thead:nth-child(1) th')
            let totalProdPrices = document.querySelector('.totalPrice')
            prodPrices.innerText = totalProdPrices.innerText

            // 2: setting main d'oeuvre and products prices whene selecting products
            // hear where i am stuck
            let mainOeuvreAndProducts = document.querySelector('.prices-table thead:nth-child(3) th')
            let mainOeuvre = document.querySelectorAll('article input')[3]

            if (totalProdPrices.innerText == '') {
              if (mainOeuvre.value >= 0 && mainOeuvre.value != '')
                mainOeuvreAndProducts.innerText = parseFloat(mainOeuvre.value) + ' DA'
              else if (mainOeuvre.value == '')
                mainOeuvreAndProducts.innerText = 0 + ' DA'
            }
            else {
              if (mainOeuvre.value >= 0 && mainOeuvre.value != '')
                mainOeuvreAndProducts.innerText = parseFloat(mainOeuvre.value) + parseFloat(totalProdPrices.innerText) + ' DA'
              else if (mainOeuvre.value == '')
                mainOeuvreAndProducts.innerText = parseFloat(totalProdPrices.innerText) + ' DA'
            }

            // handling total products benifits
            let totBen = 0
            for (let j = 0 ; j < benificePrices.length ; ++j) {
              if (j == i)//whene the quantity of product changes, multiply the pure benifit
                totBen += benificePrices[j].pureBenif * this.value
              else//else don't multiply the benifit
                totBen += benificePrices[j].pureBenif
            }
            document.querySelector('.prices-table thead:nth-child(2) th').innerText = totBen + ' DA'

            if (mainOeuvre.value >= 0 && mainOeuvre.value != '') {
              let T = totBen + parseFloat(mainOeuvre.value) + ' DA'
              document.querySelector('.prices-table thead:nth-child(4) th').innerText = T
            }
            else if (mainOeuvre.value == ''){
              let T = totBen + ' DA'
              document.querySelector('.prices-table thead:nth-child(4) th').innerText = T/*0 + ' DA'*/
            }
          }


          /*
              new start
          */
          tr.onclick = function(e) {
            let btn = document.querySelector('#trBtn')
            btn.click()
            //console.log(args[i].productData)
            switch(args[i].category) {
              //let ar
              case 1:
                let fullProductData
                if (args[i].productData[1] == 'piece') {
                  ar = ['type','volume',"quantité","quantité d'alert",'marque','refference',"prix d'achat","prix de vente"]
                  if (args[i].productData.length > 10){
                    fullProductData = deletCasesFromArray(args[i].productData,4,3)
                  }
                  else {
                    fullProductData = args[i].productData
                  }
                  console.log(fullProductData)
                  showDataInThemodal(ar,fullProductData,arrayOfids,args[i].category)
                }
                else {
                  ar = ['type','volume',"volume d'alert",'marque','refference',"prix d'achat","prix de vente"]
                  if (args[i].productData.length > 9){
                    fullProductData = deletCasesFromArray(args[i].productData,6,5,2)
                  }
                  else {
                    fullProductData = args[i].productData
                  }
                  console.log(fullProductData.length)
                  showDataInThemodal(ar,fullProductData,arrayOfids,args[i].category)
                }
              break;
              case 2:
                ar = ['marque','couleur','volume','quantité',"quantité d'alert","prix d'achat",'prix de vente']
                showDataInThemodal(ar,args[i].productData,arrayOfids,args[i].category)
              break;
              case 3:
                ar = ['type','marque','quantité',"quantité d'alert","prix d'achat",'prix de vente']
                showDataInThemodal(ar,args[i].productData,arrayOfids,args[i].category)
              break;
              case 4:
                ar = ['catégorie','nom de voiture','marque', 'refference' ,'quantité',"quantité d'alert","prix d'achat",'prix de vente']
                showDataInThemodal(ar,args[i].productData,arrayOfids,args[i].category)
              break;
              case 5:
                ar = ['nom de voiture','marque','quantité',"quantité d'alert","prix d'achat",'prix de vente']
                showDataInThemodal(ar,args[i].productData,arrayOfids,args[i].category)
              break;
              case 6:
                ar = ['volume','quantité',"quantité d'alert","prix d'achat",'prix de vente']
                showDataInThemodal(ar,args[i].productData,arrayOfids,args[i].category)
              break;
            }
            //the rest of your life
          }
         }
        table.appendChild(tBody)
      })
    }
    else if (arrayOfids.length == 0) {//now if there is no products whene selecting (unchecking products)

      let mainOeuvreAndProducts = document.querySelector('.prices-table thead:nth-child(3) th')
      let totalProducts = document.querySelector('.prices-table thead:nth-child(1) th')
      let totalBenif = document.querySelector('.prices-table thead:nth-child(2) th')
      let mainOeuvreAndProductsBenif = document.querySelector('.prices-table thead:nth-child(4) th')

      mainOeuvreAndProducts.innerText = parseFloat(mainOeuvreAndProducts.innerText) - parseFloat(totalProducts.innerText) + ' DA'
      totalProducts.innerText = '0 DA'
      mainOeuvreAndProductsBenif.innerText = parseFloat(mainOeuvreAndProducts.innerText) - parseFloat(totalProducts.innerText) + ' DA'/*'0 DA'*/
      totalBenif.innerText = '0 DA'

      document.querySelector('.totalPrice').innerText = ''
      let tr = document.createElement('tr')
      let th = document.createElement('th')
      th.innerText = 'Vide'
      tr.appendChild(th)
      while (tBody.firstElementChild) {
        tBody.removeChild(tBody.lastElementChild)
      }
      tBody.appendChild(tr)
    }
  //}
}


// new start
function showDataInThemodal(ar1,ar2,arids,categ) {//the (i) is the index of the product that we are working on
  let modalBody = document.querySelector('#productInfo .modal-body')
  console.log(ar1)
  console.log(ar2)
  let ul = document.createElement('ul')
  modalBody.innerText = ''
  for (let i = 0 ; i < ar1.length ; ++i) {
    //console.log(ar1[i])
    let li = document.createElement('li')
    let span = document.createElement('span')
    span.style.fontWeight = 'bold'
    span.innerText = ar1[i]
    li.appendChild(span)
    li.innerHTML += ': ' + ar2[i]
    ul.appendChild(li)
  }
  modalBody.appendChild(ul)

  console.log(modalBody.parentElement.lastElementChild)
  let input = document.createElement('input')
  input.type = 'text'
  input.placeholder = 'modifier le prix'
  input.classList.add('col-8')
  let button = document.createElement('button')
  button.innerText = 'modifier'
  button.classList.add('btn','btn-danger','col-3')
  
  let modal_footer = modalBody.parentElement.lastElementChild

  //removing elements inside the parent if they exist
  while (modal_footer.firstElementChild) {
    modal_footer.removeChild(modal_footer.lastElementChild)
  }

  modal_footer.appendChild(input)
  modal_footer.appendChild(button)

  button.onclick = function () {
    if (input.value > 0) {
      console.log(ar2[ar2.length-1], ' ')
      let theChange = {
        idOfProd: ar2[ar2.length-1],
        newPrice: input.value,
        category: categ
      }
      console.log('the cat is : ',theChange.category)
      send('ch6',theChange)
      ipcRenderer.on('ch7', (e, args) => {
        if (args.altered) {
          let btnClose = document.querySelector('.closed')
          btnClose.click()
          //console.log('saaaaaalut')
        }
      })
      //recursively calling the function and everything works fine
      gettingProductsSelledData(arids)
    }
  }
  
}

//function to delete unused cases from the array :
function deletCasesFromArray(ar,...indx) {
  for (let i of indx) {
    //we should start indexes from the end to the start
    ar.splice(i,1)
  }
  return ar
}

function createHiddenInput (value) {
  let inp = document.createElement('input')
  inp.type = "hidden"
  inp.value = value
  return inp
}

//function to send data to main.js via a channel
function send(channelName,data) {
  ipcRenderer.send(channelName,data)
}










/* remove */

// ---------------------------------------- working with the order's page

let sendingOrdersToDb = () => {
  console.log('order')
  let getYear = true
  send('ch30', getYear)
  ipcRenderer.on('ch31', (e, args) => {
    let years = args
    let theSelectyear = document.querySelector('.an')
    let theSelectMonth = document.querySelector('.mois')
      //removing elements inside the parent if they exist
    deleteChildren(theSelectyear)
    deleteChildren(theSelectMonth)
    if (years.length) {
      //handling the year select
      for (let i = 0 ; i < args.length ; ++i) {
        let yearOption = document.createElement('option')
        yearOption.innerText = args[i].an
        yearOption.value = args[i].an
        theSelectyear.appendChild(yearOption)
      }
      //and now working with month's select
      ipcRenderer.on('ch32', (e, args) => {
        console.log(args)
        deleteChildren(theSelectMonth)
        for (let j = 0 ; j < args.length ; ++j) {
          let monthOption = document.createElement('option')
          monthOption.innerText = args[j].mois
          monthOption.value = args[j].mois
          theSelectMonth.appendChild(monthOption)
        }

        gettingDays()
        //calling gettingDays whene changing the month
        //theSelectMonth.addEventListener("change", gettingDays)
      })
      
      theSelectyear.addEventListener('change', function () {
        gettingDays()
        let year = this.value
        send('ch33', year)
        //get months inside the year select
        ipcRenderer.on('ch34', (e, args2) => {
          deleteChildren(theSelectMonth)
          for (let j = 0 ; j < args2.length ; ++j) {
            let monthOption = document.createElement('option')
            monthOption.innerText = args2[j].mois
            monthOption.value = args2[j].mois
            theSelectMonth.appendChild(monthOption)
          }
        })
        //calling gettingDays whene changing the year
        
      })
    }
    else {//there is no years

      let yearOption = document.createElement('option')
      yearOption.innertext = 'an'
      let moisOption = document.createElement('option')
      moisOption.innertext = 'mois'

      theSelectyear.appendChild(yearOption)
      theSelectMonth.appendChild(moisOption)
    }
  })
  //use search btn
  let search = document.querySelector('.search')
  search.onclick = gettingDays

  //and now inside this function we'll make the off's days function so
  offDays()
}


function deleteChildren(parent) {
  while (parent.firstElementChild) {
    parent.removeChild(parent.lastElementChild)
  }
}


function gettingDays() {
  let moisSelect = document.querySelector('.mois')
  let anSelect   = document.querySelector('.an')
  let obj = {
    mois: moisSelect.value,
    an: anSelect.value
  }
  send('ch36', obj)
  ipcRenderer.on('ch37', (e, args) => {

    let parrentAccordion = document.querySelector('.accordion')
    deleteChildren(parrentAccordion)

    console.log('args', args)
    if (args.length) {//if there is days
       for (let i = 0 ; i < args.length ; ++i) {
        if (args[i].off == 1) {
          // show the day as off 
          let html =` 
          <div class="accordion-item row">
            <h2 class="accordion-header col-10" id="headingOne" style="margin-left: 12px">
              <button class="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne" aria-expanded="true" aria-controls="collapseOne">
                le ${args[i].jour} <span class="badge bg-danger" style="margin-left: 12px"> off</span>
              </button>
            </h2>
            <div class="col-1 delete-offs" style="margin: 15px 0px 0px 15px; cursor: pointer" id=${args[i].id_jr}> <span class="material-icons-outlined">delete</span> </div>
           </div>`
          let accordion = document.querySelector('.accordion')
          accordion.innerHTML += html 
        }
        else {//show the days as a normal day
         let html = `
          <div class="accordion-item">
            <h2 class="accordion-header" id="headingOne-${i}">
              <button class="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne-${i}" aria-expanded="true" aria-controls="collapseOne-${i}">
                le ${args[i].jour}
              </button>
            </h2>
            <div id="collapseOne-${i}" class="accordion-collapse collapse" aria-labelledby="headingOne-${i}" data-bs-parent="#accordionExample">
              <div class="accordion-body">
                <div class="list-group">
                <div class="row">
                  <div class="col-4">
                    <div id="list-example" class="list-group">
                      <a class="list-group-item list-group-item-action btn-secondary">les ordres</a>
                      <a class="list-group-item list-group-item-action">les montants de la journée</a>
                    </div>
                  </div>
                  <!-- </div> -->
                  <div class="col-8">
                    <div data-bs-spy="scroll" data-bs-target="#list-example" data-bs-smooth-scroll="true" class="scrollspy-example" tabindex="0">
                      <input type="hidden" name="" value="">
                      <div>
                        <!-- <h4>les ordres :</h4> -->
                        <div class="list-group-0">
                          ${makeOrders(args[i].orders)}
                        </div>
                      </div>

                      <div class="container-jardin" style="display: none">
                        <h4>les montants de la journée :</h4>
                        <div style="text-decoration: underline; line-height: 2">total main d'oeuvre de la journée : ${args[i].ttl_main_oeuv_jr}</div>
                        <div style="text-decoration: underline; line-height: 2">total benefice des produits de la journée : ${args[i].ttl_bnf_prdt_jr}</div>
                        <div style="text-decoration: underline; line-height: 2">total bénéfice net de la journée : ${args[i].ttl_bnf_jr}</div>
                      </div>

                    </div>
                  </div>
                </div>
              </div>
            </div>
            <hr>
            </div>
          </div>
        `
        let accordion = document.querySelector('.accordion')
        accordion.innerHTML += html
       }
      }
      function makeOrders(orders) {
        contDiv = document.createElement('div')
        for (let i = 0 ; i < orders.length ; ++i) {
          let div = document.createElement('div')
          div.style.display = 'flex'
          let btn = document.createElement('button')
          btn.type = 'button'
          btn.classList.add('list-group-item')
          btn.classList.add('list-group-item-action')
          btn.innerText = 'ordre ' + (i+1)

          let span = document.createElement('span')
          span.innerText = 'delete'
          span.classList.add('material-icons-outlined')
          span.style.marginTop = "8px"
          span.style.cursor = "pointer"
          //the code whene deleting an order

          div.appendChild(btn)
          div.appendChild(span)
          let idOrder = orders[i].id_ordre
          btn.id = idOrder

          btn.onclick = function() {
            let idOrder = orders[i].id_ordre
            console.log("wch,", idOrder)
            let modalBtn = document.querySelector('#ordersBtn')
            send('ch38', orderId)
            ipcRenderer.on('ch39', (e, args2) => {

            })
          }
          contDiv.appendChild(div)
        }
        return contDiv.outerHTML
      }
      //working with delete offs
      let offs = document.querySelectorAll('.delete-offs')
      for (let i = 0 ; i < offs.length ; ++i) {
        offs[i].onclick = function () {
          let idOffDay = this.id
          send('ch43', idOffDay)
          ipcRenderer.on('ch44', (e, args2) => {
            location.reload()
          })
        }
      }

      let orderDelete = document.querySelectorAll('.list-group-0 span')
      console.log('deletee', orderDelete)
      for (let k = 0 ; k < orderDelete.length ; ++k) {
        orderDelete[k].onclick = function () {
          let idOrder = this.previousElementSibling.id
          send('ch66', idOrder)
          ipcRenderer.on('ch67', (e, args2) => {
            location.reload()
          })
        }
      }

      // working with orders
      let ordersBtns = document.querySelectorAll('.list-group-0 button')
      for (let i = 0 ; i < ordersBtns.length ; ++i) {
        ordersBtns[i].onclick = function () {
          let modalBtn = document.querySelector('#ordersBtn')
          let orderId  = this.id
          //send the order's id to get his info from the database
          send('ch38', orderId)
          ipcRenderer.on('ch39', (e, args2) => {
            console.log(args2)
            //commancer le traitement du model
            let oeuv = document.querySelector('.oeuv')
            let montOeuv = document.querySelector('.mont-oeuv')
            let vehic = document.querySelector('.vihic')
            let tel = document.querySelector('.tel')
            let credit = document.querySelector('.credit')
            let montCred = document.querySelector('.mont-credit')
            let nom = document.querySelector('.nom')

            oeuv.innerText     = args2[0].main_oeuv[0].oeuvre || '/'
            montOeuv.innerText = (args2[0].main_oeuv[0].main_oeuvre || '0') + ' DA'
            vehic.innerText    = args2[0].vehicule || '/'
            tel.innerText      = args2[0].no_teleph || '/'
            //handling credit
            if (args2[0].credit[0].id_ordre) {
              credit.innerText   = 'oui'
              montCred.innerText = (args2[0].credit[0].montant_a_paye || '0') + ' DA'
              nom.innerText      = args2[0].credit[0].nom || '/'
            } else {
              credit.innerText   = 'non'
              montCred.innerText = '/'
              nom.innerText      = '/'
            }

            let prx_ttl_prds         = document.querySelector('.pr_ttl_prds span')
            let ttl_bnf_prds         = document.querySelector('.ttl_bnf_prds span')
            let main_oeuv_prds       = document.querySelector('.main_oeuv_prds span')
            let benef_main_oeuv_prds = document.querySelector('.benef_main_oeuv_prds span')
            prx_ttl_prds.innerText         = args2[0].prx_ttl_prds + ' DA'
            ttl_bnf_prds.innerText         = args2[0].ttl_bnf_prds + ' DA'
            main_oeuv_prds.innerText       = args2[0].prx_ttl + ' DA'
            benef_main_oeuv_prds.innerText = args2[0].ttl_bnf + ' DA'

            //now trying to show products selled in the model
            let products = args2[0].products
            showingProdsSelledInModel(products)

            //now showing the model that contains informations
            modalBtn.click()
          })
        }
      }
    }
    else {//if there is no days
      document.body.innerText = 'there is no data available'
    }

    // switch whene clicking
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
    }
  })
}


function showingProdsSelledInModel(prods) {
  let contProds = document.querySelector('.container-prods')
  //delete children if they eist first
  deleteChildren(contProds)
  let l = 0
  for (let i = 0 ; i < prods.length ; ++i) {
    //check first if it conatains data
    if (prods[i].length) {
      //and now treating each product separatlly
      switch(prods[i][0].no_cat) {
        case 1:
          for (let j = 0 ; j < prods[i].length ; ++j) {
            ++l
            let ul = `
                <ul><h5>+ produit: ${l} </h5>
                  <li>catégorie: ${prods[i][j].nom_cat}</li>
                  <li>type: ${prods[i][j].type}</li>
                  <li>prix de vente: ${prods[i][j].prix_vent_actuel} DA</li>
                  <li>prix d'achat: ${prods[i][j].prix_ach} DA</li>
                  <li>volume vendu: ${prods[i][j].quantite} L</li>
                  <li>volume disponible: ${prods[i][j].vol} L</li>
                </ul>
            `
            contProds.innerHTML += ul
          }
        break;
        case 2: 
          for (let j = 0 ; j < prods[i].length ; ++j) {
            ++l
            let ul = `
                <ul><h5>+ produit: ${l} </h5>
                  <li>Catégorie: ${prods[i][j].nom_cat}</li>
                  <li>Couleur: ${prods[i][j].couleur}</li>
                  <li>Prix de vente: ${prods[i][j].prix_vent_actuel} DA</li>
                  <li>Prix d'achat: ${prods[i][j].prix_ach} DA</li>
                  <li>Quantité vendu: ${prods[i][j].quantite} Piéces</li>
                  <li>Quantité disponible: ${prods[i][j].quant} Piéces</li>
                </ul>
            `
            contProds.innerHTML += ul
          }
        break;
        case 3: 
          for (let j = 0 ; j < prods[i].length ; ++j) {
            ++l
            let ul = `
                <ul><h5>+ produit: ${l} </h5>
                  <li>catégorie: ${prods[i][j].nom_cat}</li>
                  <li>type: ${prods[i][j].type}</li>
                  <li>prix de vente: ${prods[i][j].prix_vent_actuel} DA</li>
                  <li>prix d'achat: ${prods[i][j].prix_ach} DA</li>
                  <li>Quantité vendu: ${prods[i][j].quantite} Piéces</li>
                  <li>Quantité disponible: ${prods[i][j].quant} Piéces</li>
                </ul>
            `
            contProds.innerHTML += ul
          }
        break;
        case 4: 
          for (let j = 0 ; j < prods[i].length ; ++j) {
            ++l
            let ul = `
                <ul><h5>+ produit: ${l} </h5>
                  <li>catégorie: ${prods[i][j].nom_cat}</li>
                  <li>categorie: ${prods[i][j].categ}</li>
                  <li>prix de vente: ${prods[i][j].prix_vent_actuel} DA</li>
                  <li>prix d'achat: ${prods[i][j].prix_ach} DA</li>
                  <li>Quantité vendu: ${prods[i][j].quantite} Piéces</li>
                  <li>Quantité disponible: ${prods[i][j].quant} Piéces</li>
                </ul>
            `
            contProds.innerHTML += ul
          }
        break;
        case 5: 
          for (let j = 0 ; j < prods[i].length ; ++j) {
            ++l
            let ul = `
                <ul><h5>+ produit: ${l} </h5>
                  <li>catégorie: ${prods[i][j].nom_cat}</li>
                  <li>Nom du Vehicule: ${prods[i][j].nom_voit}</li>
                  <li>prix de vente: ${prods[i][j].prix_vent_actuel} DA</li>
                  <li>prix d'achat: ${prods[i][j].prix_ach} DA</li>
                  <li>Quantité vendu: ${prods[i][j].quantite} Piéces</li>
                  <li>Quantité disponible: ${prods[i][j].quant} Piéces</li>
                </ul>
            `
            contProds.innerHTML += ul
          }
        break;
        case 6: 
          for (let j = 0 ; j < prods[i].length ; ++j) {
            ++l
            let ul = `
                <ul><h5>+ produit: ${l} </h5>
                  <li>catégorie: ${prods[i][j].nom_cat}</li>
                  <li>Volume: ${prods[i][j].volum}</li>
                  <li>prix de vente: ${prods[i][j].prix_vent_actuel} DA</li>
                  <li>prix d'achat: ${prods[i][j].prix_ach} DA</li>
                  <li>Quantité vendu: ${prods[i][j].quantite} L</li>
                  <li>Quantité disponible: ${prods[i][j].quant} L</li>
                </ul>
            `
            contProds.innerHTML += ul
          }
        break;
      }
    }
  }
}

//making the offs days funtion
function offDays() {
  let btnOffs = document.querySelector('.add-off')
  //clicking the button of offs
  btnOffs.onclick = () => {
    let btnModel = document.querySelector('.add-off-1')
    btnModel.click()
    let offDone = document.querySelector('.appliquer-off')
    // clicking the button whene choosing the day
    offDone.onclick = function () {
      let inputOff = document.querySelector('.inp-off')

      let dateChosen = new Date(inputOff.value)
      //console.log(dateChosen)
      //if it's a valid date then send it
      if (dateChosen != 'Invalid Date') {
        console.log(dateChosen)
        send('ch40', dateChosen)
        //channel 41 if the day exists
        ipcRenderer.on('ch41', (e, args5) => {
          let btnShow = document.querySelector('.day-exists')
          btnShow.click()
        })
        //channel 42 if the day doesn't exist
        ipcRenderer.on('ch42', (e, args6) => {
          location.reload()
        })
      }
      else {
        console.log('invalid Date,', dateChosen)
      }
    }
  }
}
















// ---------------------------------------- working with the credit page

let showingCredits = () => {
  console.log('order')
  let getYear = true
  send('ch50', getYear)
  ipcRenderer.on('ch51', (e, args) => {
    let years = args
    let theSelectyear = document.querySelector('.an')
    let theSelectMonth = document.querySelector('.mois')
      //removing elements inside the parent if they exist
    deleteChildren(theSelectyear)
    deleteChildren(theSelectMonth)
    if (years.length) {
      //handling the year select
      for (let i = 0 ; i < args.length ; ++i) {
        let yearOption = document.createElement('option')
        yearOption.innerText = args[i].an
        yearOption.value = args[i].an
        theSelectyear.appendChild(yearOption)
      }
      //and now working with month's select
      ipcRenderer.on('ch52', (e, args) => {
        deleteChildren(theSelectMonth)
        for (let j = 0 ; j < args.length ; ++j) {
          let monthOption = document.createElement('option')
          monthOption.innerText = args[j].mois
          monthOption.value = args[j].mois
          theSelectMonth.appendChild(monthOption)
        }

        //calling getDepts whene changing the month
        getDepts()
      })
      
      theSelectyear.addEventListener('change', function () {
        let year = this.value
        send('ch53', year)
        //get months inside the year select
        ipcRenderer.on('ch54', (e, args2) => {
          deleteChildren(theSelectMonth)
          for (let j = 0 ; j < args2.length ; ++j) {
            let monthOption = document.createElement('option')
            monthOption.innerText = args2[j].mois
            monthOption.value = args2[j].mois
            theSelectMonth.appendChild(monthOption)
          }
        })
        //calling gettingDays whene changing the year
        
      })
    }
    else {//there is no years

      let yearOption = document.createElement('option')
      yearOption.innertext = 'an'
      let moisOption = document.createElement('option')
      moisOption.innertext = 'mois'

      theSelectyear.appendChild(yearOption)
      theSelectMonth.appendChild(moisOption)
    }
  })
  //use search btn
  let search = document.querySelector('.search')
  search.onclick = getDepts
}

function getDepts() {
  let theSelectyear  = document.querySelector('.an')
  let theSelectMonth = document.querySelector('.mois')
  let yearAndMonth = {
    year: theSelectyear.value,
    month: theSelectMonth.value
  }
  //send the year and month to get the depts orders from db
  send('ch56', yearAndMonth)
  //get depts orders from db
  ipcRenderer.on('ch57', (e, args) => {
    console.log(args)
    let containerDepts = document.querySelector('.container-depts')
    deleteChildren(containerDepts)
    if (args.length) {
      for (let i = 0 ; i < args.length ; ++i) {
        let html = `
          <div class="card" style="width: 28rem; margin-bottom: 4px">
           <div class="card-body">
            <h6 class="card-title">nom:                 ${args[i].nom || '/'}</h6>
            <h6 class="card-title">numero de téléphone: ${args[i].no_teleph || '/'}</h6>
            <h6 class="card-title">La main d'oeuvre:    ${args[i].oeuvre || '/'}</h6>
            <h6 class="card-title">montant de la main d'oeuvre: ${(args[i].main_oeuvre || '0') + ' DA'}</h6>
            <h6 class="card-title">le reste à payé:     ${(args[i].montant_a_paye || '0') + ' DA'}</h6>
            <h6 class="card-title">prix total des produits: ${(args[i].prx_ttl_prds || '0') + ' DA'}</h6>
            <h6 class="card-title">total bénéfice des produits: ${(args[i].ttl_bnf_prds || '0') + ' DA'}</h6>
            <h6 class="card-title">prix total:          ${(args[i].prx_ttl || '0') + ' DA'}</h6>
            <h6 class="card-title">total bénéfices:     ${(args[i].ttl_bnf || '0') + ' DA'}</h6>

            <div href="#" class="btn btn-primary prods" id=${args[i].id_ordre}>Produits Vendues</div>
            <div href="#" class="btn btn-success paye" id= ${args[i].id_ordre}>Payé</div>
           </div>
          </div>
        `
        containerDepts.innerHTML += html
      }
      //charger les produits vendue
      let prodsVend = document.querySelectorAll('.prods')
      
      for (let i = 0 ; i < prodsVend.length ; ++i) {
        prodsVend[i].onclick = function () {
          let id_ordre = this.id
          //send the id order to get its produts
          send('ch58', id_ordre)
          //recieving products
          ipcRenderer.on('ch59', (e, prods) => {
            let modalBtn = document.querySelector('.show-prods')
            //showing the products in the modal
            showingProdsInModal(prods)
            //showing the modal to the user
            modalBtn.click()
          })
        }
      }
      
      //and now make products payed
      let prodsPayed = document.querySelectorAll('.paye')
      for(let i = 0 ; i < prodsPayed.length ; ++i) {
        prodsPayed[i].onclick = function () {
          let btnPayed = document.querySelector('.payed')
          let annulerBtn = document.querySelector('.annuler')
          //close the modal if not confiirme the payment
          annulerBtn.onclick = function () {
            let closeBtn = document.querySelector('#coo')
            closeBtn.click()
          }
          //now working with the ok whene we confirme the payment

          let okBtn = document.querySelector('.ok')
          let idOrdreIsPayed = this.id
          okBtn.onclick = function () {
            console.log(idOrdreIsPayed)
            send('ch60', idOrdreIsPayed)
            //since the dept is payed now we should refresh the page
            ipcRenderer.on('ch61', (e, args) => {
              location.reload()
            })
          }
          btnPayed.click()
        }
      }
    }
    else {//if there is no depts in this month
      deleteChildren(containerDepts)
      containerDepts.innerHTML += "<h4>pas de depts</h4>"
    }
  })
  console.log(yearAndMonth)
}

//function to show the products that belongs to a dept order to the user inside the modal
function showingProdsInModal(prods) {
  let modal = document.querySelector('#exampleModal17 .modal-body')
  //looping throught categories
  deleteChildren(modal)
  modal.style.maxHeight = '425px'
  modal.style.overflowX = 'scroll'
  for (let j = 0 ; j < prods.length ; ++j) {
    if (prods[j].length) {//if the category contain products selled then
      //let ul = document.createElement('ul')
      let l = 0
      for (let k = 0 ; k < prods[j].length ; ++k) {
        let ul
        ++l
        switch(prods[j][k].no_cat) {
          case 1:
              ul = `
                  <ul><h5>+ produit: ${l} </h5>
                    <li>catégorie: ${prods[j][k].nom_cat}</li>
                    <li>type: ${prods[j][k].type}</li>
                    <li>prix de vente: ${prods[j][k].prix_vent_actuel} DA</li>
                    <li>prix d'achat: ${prods[j][k].prix_ach} DA</li>
                    <li>volume vendu: ${prods[j][k].quantite} L</li>
                    <li>volume disponible: ${prods[j][k].vol} L</li>
                  </ul>
              `
              modal.innerHTML += ul
          break;
          case 2:
             ul = `
                <ul><h5>+ produit: ${l} </h5>
                  <li>Catégorie: ${prods[j][k].nom_cat}</li>
                  <li>Couleur: ${prods[j][k].couleur}</li>
                  <li>Prix de vente: ${prods[j][k].prix_vent_actuel} DA</li>
                  <li>Prix d'achat: ${prods[j][k].prix_ach} DA</li>
                  <li>Quantité vendu: ${prods[j][k].quantite} Piéces</li>
                  <li>Quantité disponible: ${prods[j][k].quant} Piéces</li>
                </ul>
            `
              modal.innerHTML += ul
          break;
          case 3:
             ul = `
                <ul><h5>+ produit: ${l} </h5>
                  <li>catégorie: ${prods[j][k].nom_cat}</li>
                  <li>type: ${prods[j][k].type}</li>
                  <li>prix de vente: ${prods[j][k].prix_vent_actuel} DA</li>
                  <li>prix d'achat: ${prods[j][k].prix_ach} DA</li>
                  <li>Quantité vendu: ${prods[j][k].quantite} Piéces</li>
                  <li>Quantité disponible: ${prods[j][k].quant} Piéces</li>
                </ul>
            `
            modal.innerHTML += ul
          break;
          case 4:
             ul = `
                <ul><h5>+ produit: ${l} </h5>
                  <li>catégorie: ${prods[j][k].nom_cat}</li>
                  <li>categorie: ${prods[j][k].categ}</li>
                  <li>prix de vente: ${prods[j][k].prix_vent_actuel} DA</li>
                  <li>prix d'achat: ${prods[j][k].prix_ach} DA</li>
                  <li>Quantité vendu: ${prods[j][k].quantite} Piéces</li>
                  <li>Quantité disponible: ${prods[j][k].quant} Piéces</li>
                </ul>
            `
            modal.innerHTML += ul
          break;
          case 5:
             ul = `
                <ul><h5>+ produit: ${l} </h5>
                  <li>catégorie: ${prods[j][k].nom_cat}</li>
                  <li>Volume: ${prods[j][k].volum}</li>
                  <li>prix de vente: ${prods[j][k].prix_vent_actuel} DA</li>
                  <li>prix d'achat: ${prods[j][k].prix_ach} DA</li>
                  <li>Quantité vendu: ${prods[j][k].quantite} L</li>
                  <li>Quantité disponible: ${prods[j][k].quant} L</li>
                </ul>
            `
            modal.innerHTML += ul
          break;
          case 6:
             ul = `
                <ul><h5>+ produit: ${l} </h5>
                  <li>catégorie: ${prods[j][k].nom_cat}</li>
                  <li>Volume: ${prods[j][k].volum}</li>
                  <li>prix de vente: ${prods[j][k].prix_vent_actuel} DA</li>
                  <li>prix d'achat: ${prods[j][k].prix_ach} DA</li>
                  <li>Quantité vendu: ${prods[j][k].quantite} L</li>
                  <li>Quantité disponible: ${prods[j][k].quant} L</li>
                </ul>
            `
            modal.innerHTML += ul
          break;
        }
      }
    }
  }
}



/* ch21 */