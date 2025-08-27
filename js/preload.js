
/*
  this file contains a try of solving the front end selection products as you know
*/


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
  ifItsThePage(tablesPage,gettingTablesData)
  
})

function jsForIndexPage() {
  //document.body.addEventListener('click',sendingFormDataToDatabase2)
  gettingTablesData2()
  gettingProductsData()
}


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
      data.fullData.push(value)//[name,value]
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
    
    if (childrenLength == 1) {
      tables[i].classList.remove('hide')
      tables[i].classList.add('show')
    }
  }
}



/*these two functions are for the index page (order's page) products*/
let deletingBlankTables2 = () => {
  let tables = document.querySelectorAll('.cont-tables table')
  for (let i = 0 ; i < tables.length ; ++i) {
    let childrenLength = tables[i].querySelector('tbody').firstElementChild.children.length
    
    if (childrenLength == 1) {
      tables[i].classList.add('hide')
      tables[i].classList.remove('show')
    }
  }
}

let showBlankTables2 = () => {
  let tables = document.querySelectorAll('.cont-tables table')
  for (let i = 0 ; i < tables.length ; ++i) {
    let childrenLength = tables[i].querySelector('tbody').firstElementChild.children.length
    
    if (childrenLength == 1) {
      tables[i].classList.remove('hide')
      tables[i].classList.add('show')
    }
  }
}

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
          creatingDataTables(table, args[i].data, args[i].product)
        break
      }
    }
  })

  //the same treatement but with another channel
  ipcRenderer.on('ch17', (e, args) => {
    //data received from the frontale side are inside args parametter
    let containerTables = [...document.querySelectorAll('article .cont-tables .modal-body > div')]
    for (let i = 0 ; i < args.length ; ++i) {
      let table = containerTables[i].firstElementChild
      if (table.lastElementChild.tagName == 'TBODY')
        table.removeChild(table.lastElementChild)
      switch(args[i].product) {
        case i+1 :
          creatingDataTables(table, args[i].data, args[i].product)
        break
      }
    }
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
    let search = true
    gettingProductsData(search, false)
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
      gettingTablesData2()
      gettingProductsData(true, true)
      showBlankTables2()
      searchInp.value = ''
    }
  }
}

ipcRenderer.on('ch23', (e, ar) => {
  let tablesIds = document.querySelectorAll('.cont-tables input[type=hidden]')
  let selectedIds = ar
  console.log(ar)
  tablesIds.forEach((el) => {
    console.log(tablesIds.length)
    let checkbox = el.parentNode.querySelector('input[type=checkbox]')
    selectedIds.forEach((id) => {
      if (el.value == id) {
        //console.log(true)
        checkbox.click()
      }
    })
  })
})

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
        let val = parseInt(inp.value)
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
        let val = parseInt(inp.value)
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
        let val = parseInt(inp.value)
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

function creatingDataTables(elem, arr, productType) {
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
        
      }

      let productIdHiddenInput = createHiddenInput(arr[i][arr[i].length-1])
      tr.appendChild(productIdHiddenInput)

      tBody.appendChild(tr)
    }
  }
  elem.appendChild(tBody)
}



function gettingProductsData(search = false, close = false) {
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
            
            //inserting an id to db
            send("ch20", id)
          }
          else if (a.value == 'true') {
            a.value = 'false'
            //deleting an id to db
            send("ch25", id)
          }
          else {
            a.value = 'true'
            //inserting an id to db
            send("ch20", id)
          }
          send('ch26', true)
        }
      }
    }
    if (close) {
      //this is for clicking selected products listed in there table
      send('ch26', true)
    }
    if (search) {
      //this is for clicking selected products listed in there table
      setTimeout(() => { send('ch22', true) }, 200)
    }
  }, 300)
}

//this channel is responsible for
ipcRenderer.on('ch27', (e, args) => {
  let badge = document.querySelector('.badge')
  badge.innerText = args.length
  gettingProductsSelledData(args)
})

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
        
        for (let i = 0 ; i < args.length ; ++i) {
          let pureBinificePerProd = args[i].productData[args[i].productData.length-2] - args[i].productData[args[i].productData.length-3]
          benificePrices.push({pureBenif: pureBinificePerProd})
          totalBenificePri += benificePrices[i].pureBenif
        }
        

        document.querySelector('.prices-table thead:nth-child(2) th').innerText = totalBenificePri + ' DA'

        let mainOeuvre = document.querySelectorAll('article input')[3]
        if (mainOeuvre.value >= 0 && mainOeuvre.value != '') {
          let T = totalBenificePri + parseInt(mainOeuvre.value) + ' DA'
          document.querySelector('.prices-table thead:nth-child(4) th').innerText = T
        }
        else if (mainOeuvre.value == ''){
          let T = totalBenificePri + ' DA'
          document.querySelector('.prices-table thead:nth-child(4) th').innerText = T
        }

        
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
          td2.appendChild(inputNumber)
          tr.appendChild(td2)

          let td3 = document.createElement('td')
          let sellingPrice = args[i].productData[args[i].productData.length-2]
          td3.innerText = sellingPrice + ' DA'
          tr.appendChild(td3)
          containerTd.push(td3)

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
              totalPriceCount += parseInt(a.price)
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
                mainOeuvreAndProducts.innerText = parseInt(mainOeuvre.value) + ' DA'
              else if (mainOeuvre.value == '')
                mainOeuvreAndProducts.innerText = 0 + ' DA'
            }
            else {
              if (mainOeuvre.value >= 0 && mainOeuvre.value != '')
                mainOeuvreAndProducts.innerText = parseInt(mainOeuvre.value) + parseInt(totalProdPrices.innerText) + ' DA'
              else if (mainOeuvre.value == '')
                mainOeuvreAndProducts.innerText = parseInt(totalProdPrices.innerText) + ' DA'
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
              ttPrice += parseInt(a.priAfterChangQuant)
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
                mainOeuvreAndProducts.innerText = parseInt(mainOeuvre.value) + ' DA'
              else if (mainOeuvre.value == '')
                mainOeuvreAndProducts.innerText = 0 + ' DA'
            }
            else {
              if (mainOeuvre.value >= 0 && mainOeuvre.value != '')
                mainOeuvreAndProducts.innerText = parseInt(mainOeuvre.value) + parseInt(totalProdPrices.innerText) + ' DA'
              else if (mainOeuvre.value == '')
                mainOeuvreAndProducts.innerText = parseInt(totalProdPrices.innerText) + ' DA'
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
              let T = totBen + parseInt(mainOeuvre.value) + ' DA'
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

      mainOeuvreAndProducts.innerText = parseInt(mainOeuvreAndProducts.innerText) - parseInt(totalProducts.innerText) + ' DA'
      totalProducts.innerText = '0 DA'
      mainOeuvreAndProductsBenif.innerText = '0 DA'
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
  
  
  let ul = document.createElement('ul')
  modalBody.innerText = ''
  for (let i = 0 ; i < ar1.length ; ++i) {
    
    let li = document.createElement('li')
    let span = document.createElement('span')
    span.style.fontWeight = 'bold'
    span.innerText = ar1[i]
    li.appendChild(span)
    li.innerHTML += ': ' + ar2[i]
    ul.appendChild(li)
  }
  modalBody.appendChild(ul)

  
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
      
      let theChange = {
        idOfProd: ar2[ar2.length-1],
        newPrice: input.value,
        category: categ
      }
      
      send('ch6',theChange)
      ipcRenderer.on('ch7', (e, args) => {
        if (args.altered) {
          let btnClose = document.querySelector('.closed')
          btnClose.click()
          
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

/* ch21 */