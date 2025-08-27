//runing electron app on cmd using: npm start main.js

// Modules to control application life and create native browser window
const {app, BrowserWindow, ipcMain} = require('electron')
let electron = require('electron')
const path = require('path')
const uniqId = require('uniqid')
let   mysql = require('mysql')

var moment = require('moment-timezone')

let setingAlgiersTimeZone = moment.tz.setDefault("Africa/Algiers")

let now = moment(moment().valueOf()) //geting the right moment in algeria this is what i am talking about
let nowMS = moment().valueOf()

let mainWindow, devtools


console.log(uniqId().toString())
/*
let connection = mysql.createConnection({
  host     : 'localhost',
  user     : 'jardin',
  password : 'smailChakibYacine1',
  database : 'carRepar',
  multipleStatements: true
});*/

let connection = mysql.createConnection({
  host: 'localhost',
  user     : 'root',
  password : 'smailKhodja_1998',
  database : 'carrepar',
  multipleStatements: true
})

connection.connect();


// Enable live reload for Electron too
require('electron-reload')(__dirname, {
    // Note that the path to electron may vary according to the main file
    electron: require(`${__dirname}/node_modules/electron`)
})


// for passthrought is not supported error
app.disableHardwareAcceleration()

/* lowdb initialization is finished */

function createWindow () {
  // Create the browser window.
  mainWindow = new BrowserWindow({
    minWidth: 500,/*962*/
    minHeight: 600,
    backgroundColor: "white",
    webPreferences: {
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js')
    },
    icon: path.join(__dirname, 'car.png')
    // reset the header and borders.
    //frame: false
  })
  

  // recieving data from the back end under channel 'ch2'
  ipcMain.on('ch1', (e,args) => {

   // inserting huile
   if (args.product == '1') {

    let elems = []
    elems.push(parseInt(args.fullData[1]))
    elems.push(parseInt(args.fullData[2]))
    elems.push(parseInt(args.fullData[5]))
    elems.push(parseInt(args.fullData[6]))

    if (areElementsNumbers(elems)) {
      let id = uniqId().toString()
      let obj = {
       id_prod   : id,
       no_cat    : parseInt(args.product),
       prix_ach  : parseInt(args.fullData[5]),
       prix_vent : parseInt(args.fullData[6])
      }

      let obj2 = {

        id_prod: id,
        type: args.fullData[0],
        vol: parseInt(args.fullData[1]),
        vol_alrt: parseInt(args.fullData[2]),
        marq: args.fullData[3],
        ref: args.fullData[4]
      }
      console.log(obj, obj2)
      connection.query('INSERT INTO produits SET ?', obj, function (error, results, fields) {
        if (error) throw error
        console.log("done",results)
      })
      connection.query('INSERT INTO huile SET ?', obj2, function (error, results, fields) {
        if (error) throw error;
        console.log('made',results)
      })
      //send back the products to the frontal side
      //e.sender.send('ch3', products)
    }
    else
      return
   }
   // inserting glaciol
   else if (args.product == '2') {

    let elems = []
    elems.push(parseInt(args.fullData[2]))
    elems.push(parseInt(args.fullData[3]))
    elems.push(parseInt(args.fullData[4]))
    elems.push(parseInt(args.fullData[5]))
    elems.push(parseInt(args.fullData[6]))

    if (areElementsNumbers(elems)) {
      let id = uniqId().toString()
      let obj = {
       id_prod   : id,
       no_cat    : parseInt(args.product),
       prix_ach  : parseInt(args.fullData[5]),
       prix_vent : parseInt(args.fullData[6])
      }

      let obj2 = {

        id_prod: id,
        marq: args.fullData[0],
        couleur: args.fullData[1],
        volum: parseInt(args.fullData[2]),
        quant: parseInt(args.fullData[3]),
        quant_alrt: parseInt(args.fullData[4])
      }
      console.log(obj, obj2)
      connection.query('INSERT INTO produits SET ?', obj, function (error, results, fields) {
        if (error) throw error
        console.log("done",results)
      })
      connection.query('INSERT INTO glaciol SET ?', obj2, function (error, results, fields) {
        if (error) throw error;
        console.log('made',results)
      })
      //send back the products to the frontal side
      //e.sender.send('ch3', products)
    }
    else
      return
   }
   // inserting additif
   else if (args.product == '3') {

    let elems = []
    elems.push(parseInt(args.fullData[2]))
    elems.push(parseInt(args.fullData[3]))
    elems.push(parseInt(args.fullData[4]))
    elems.push(parseInt(args.fullData[5]))

    if (areElementsNumbers(elems)) {
      let id = uniqId().toString()
      let obj = {
       id_prod   : id,
       no_cat    : parseInt(args.product),
       prix_ach  : parseInt(args.fullData[4]),
       prix_vent : parseInt(args.fullData[5])
      }

      let obj2 = {

        id_prod: id,
        type: args.fullData[0],
        marq: args.fullData[1],
        quant: parseInt(args.fullData[2]),
        quant_alrt: parseInt(args.fullData[3])
      }
      console.log(obj, obj2)
      connection.query('INSERT INTO produits SET ?', obj, function (error, results, fields) {
        if (error) throw error
        console.log("done",results)
      })
      connection.query('INSERT INTO additif SET ?', obj2, function (error, results, fields) {
        if (error) throw error;
        console.log('made',results)
      })
      //send back the products to the frontal side
      //e.sender.send('ch3', products)
    }
    else
      return
   }
   // inserting filtre
   else if (args.product == '4') {

    let elems = []
    elems.push(parseInt(args.fullData[4]))
    elems.push(parseInt(args.fullData[5]))
    elems.push(parseInt(args.fullData[6]))
    elems.push(parseInt(args.fullData[7]))

    if (areElementsNumbers(elems)) {
      let id = uniqId().toString()
      let obj = {
       id_prod   : id,
       no_cat    : parseInt(args.product),
       prix_vent : parseInt(args.fullData[6]),
       prix_ach  : parseInt(args.fullData[7])
      }

      let obj2 = {

        id_prod: id,
        categ: args.fullData[0],
        nom_voit: args.fullData[1],
        marq: args.fullData[2],
        ref: args.fullData[3],
        quant: parseInt(args.fullData[4]),
        quant_alrt: parseInt(args.fullData[5])
      }
      console.log(obj, obj2)
      connection.query('INSERT INTO produits SET ?', obj, function (error, results, fields) {
        if (error) throw error
        console.log("done",results)
      })
      connection.query('INSERT INTO filtre SET ?', obj2, function (error, results, fields) {
        if (error) throw error;
        console.log('made',results)
      })
      //send back the products to the frontal side
      //e.sender.send('ch3', products)
    }
    else
      return
   }
   // inserting plaquette de frein
   else if (args.product == '5') {

    let elems = []
    elems.push(parseInt(args.fullData[2]))
    elems.push(parseInt(args.fullData[3]))
    elems.push(parseInt(args.fullData[4]))
    elems.push(parseInt(args.fullData[5]))

    if (areElementsNumbers(elems)) {
      let id = uniqId().toString()
      let obj = {
       id_prod   : id,
       no_cat    : parseInt(args.product),
       prix_vent : parseInt(args.fullData[4]),
       prix_ach  : parseInt(args.fullData[5])
      }

      let obj2 = {
        id_prod: id,
        nom_voit: args.fullData[0],
        marq: args.fullData[1],
        quant: parseInt(args.fullData[2]),
        quant_alrt: parseInt(args.fullData[3])
      }
      console.log(obj, obj2)
      connection.query('INSERT INTO produits SET ?', obj, function (error, results, fields) {
        if (error) throw error
        console.log("done",results)
      })
      connection.query('INSERT INTO plaq_frein SET ?', obj2, function (error, results, fields) {
        if (error) throw error;
        console.log('made',results)
      })
      //send back the products to the frontal side
      //e.sender.send('ch3', products)
    }
    else
      return
   }
   else {

    let elems = []
    elems.push(parseInt(args.fullData[1]))
    elems.push(parseInt(args.fullData[2]))
    elems.push(parseInt(args.fullData[3]))
    elems.push(parseInt(args.fullData[4]))

    if (areElementsNumbers(elems)) {
      let id = uniqId().toString()
      let obj = {
       id_prod   : id,
       no_cat    : parseInt(args.product),
       prix_vent : parseInt(args.fullData[3]),
       prix_ach  : parseInt(args.fullData[4])
      }

      let obj2 = {
        id_prod: id,

        volum: parseInt(args.fullData[0]),
        quant: parseInt(args.fullData[1]),
        quant_alrt: parseInt(args.fullData[2])
      }
      console.log(obj, obj2)
      connection.query('INSERT INTO produits SET ?', obj, function (error, results, fields) {
        if (error) throw error
        console.log("done",results)
      })
      connection.query('INSERT INTO eau_dest SET ?', obj2, function (error, results, fields) {
        if (error) throw error;
        console.log('made',results)
      })
      //send back the products to the frontal side
      //e.sender.send('ch3', products)
    }
    else
      return
   }
  })

  // recieving data from the back end under channel 'ch2'
  ipcMain.on('ch2', (e,args) => {
    //this chanel is a signe that the frontal side of products page is loaded
    //geting all products back from the database

    makingQueries('ch3',e)
    //send back products to the frontal side
  })

  ipcMain.on('ch4', (e,args) => {
    //geting all products back from the database
    console.log('args',args)
    //sendingProductsToChanel('ch5',e ,true ,args)
    selectingProducts('ch5', e, true , args)

    //send back products to the frontal side
  })

  // recieving data from the back-end under channel 'ch6'
  ipcMain.on('ch6', (e, args) => {
   //this channel is a signe that the frontal side of products page is loaded
   let pr = parseInt(args.newPrice)
   let id = args.idOfProd
   console.log(pr,id)
   connection.query("update produits set prix_vent = ? where id_prod = ?",[pr, id], function (error, results, fields) {
     if (error) throw error
     console.log(results)
     e.sender.send('ch7',{altered: true})
   })
    //send back products to the frontal side
  })

  //deleting product
  ipcMain.on('ch8', (e,args) => {
   connection.query("update produits set suppression = true where id_prod = ?",[args], function (error, results, fields) {
     if (error) throw error
     e.sender.send('ch7',{altered: true})
   })
  })

  //changing the selling price of a product
  ipcMain.on('ch9', (e,args) => {
    let data = [
      args.prix_vent,
      args.id_prod
    ]
    console.log(data)
   connection.query("update produits set prix_vent = ? where id_prod = ?",data, function (error, results, fields) {
     if (error) throw error
     e.sender.send('ch11',{altered: true})
   })
  })

  //changing the price of a product
  ipcMain.on('ch10', (e,args) => {
    let data = [
      args.prix_ach,
      args.id_prod
    ]
   connection.query("update produits set prix_ach = ? where id_prod = ?", data, function (error, results, fields) {
     if (error) throw error
     e.sender.send('ch12',{altered: true})
   })
  })

  //changing the price of a product
  ipcMain.on('ch13', (e,args) => {
    let storeTheQuant = (quant, nameOfIt, id, nomCateg = 'huile') => {
     connection.query("update "+ nomCateg +" set "+ nameOfIt +" = "+ quant +"  where id_prod = ?", id, function (error, results1, fields) {
       if (error) throw error
        //let sum = quant + results1[0].quant
       console.log(results1)
       e.sender.send('ch15',{altered: true})
     })      
    }
    let getQuantAndUpdate = (tableName, id, quantAdded) => {
     connection.query("select quant from "+ tableName +" where id_prod = ?", id, function (error, results1, fields) {
       if (error) throw error
       let sum = quantAdded + results1[0].quant
       storeTheQuant(sum,'quant', id, tableName)
     })
    }
    let getVolOrQuantAndUpdate = (id) => {
     connection.query("select no_cat from produits where id_prod = ?", id, function (error, results, fields) {
       if (error) throw error
       if (results[0].no_cat == 1) {
         connection.query("select vol from huile where id_prod = ?", id, function (error, results1, fields) {
           if (error) throw error
           let sum = results1[0].vol + args.quant
           storeTheQuant(sum, 'vol', args.id_prod)
         })
       }
       else {
         connection.query("select categorie.nom_cat from categorie inner join produits on produits.no_cat = categorie.no_cat where id_prod = ?", id, function (error, results1, fields) {
           if (error) throw error
           getQuantAndUpdate(results1[0].nom_cat, id, args.quant)
         })
       }
     })
    }
    if (args.quant > 0)
      getVolOrQuantAndUpdate(args.id_prod)
    else
      e.sender.send('ch15',{altered: true})
  })

























/* order's handling and storing functions */
function handle(args, newDay = false , e) {
  //console.log(args)
  let id = uniqId()
  let nowInMilliSec = moment().valueOf()
  let order = {
    id_ordre: id,
    id_jr: nowInMilliSec,
    credit: args.creditPack.credit,
    prx_ttl: args.prx_ttl,
    ttl_bnf: args.ttl_bnf,
    vehicule: args.coordonnes.vehicule,
    nmbr_prds_vend: args.prodsSelected.length
  }
  let jr = {
      id_jr: nowInMilliSec
    }
  if (newDay) {
    if (args.oeuvre.eouvVal)
      jr.ttl_main_oeuv_jr = args.oeuvre.eouvVal
    if (args.ttl_bnf_prds)
      jr.ttl_bnf_prdt_jr = args.ttl_bnf_prds
    if (args.ttl_bnf_prds && args.ttl_bnf_prds)
      jr.ttl_bnf_jr = args.oeuvre.eouvVal + args.ttl_bnf_prds
  }
  jr.mois = moment(nowInMilliSec).month()+1
  jr.an = moment(nowInMilliSec).year()
  console.log('jjjj', jr)
  //add the phone number if it exists
  if (args.coordonnes.telephone)
    order.no_teleph = args.coordonnes.telephone
  //i should start storing data
  connection.query('INSERT INTO jour SET ?', jr, function (error, results, fields) {
    if (error) throw error

    //handle the produts prices in order's tables
    if (args.prx_ttl_prds) {
      order.prx_ttl_prds = args.prx_ttl_prds
      order.ttl_bnf_prds = args.ttl_bnf_prds
      //handling the product's array
      args.prodsSelected.forEach(prod => {
        prod.id_ordre = id
      })
      //console.log(args.prodsSelected)
    }
    else {
      order.prx_ttl_prds = 0
      order.ttl_bnf_prds = 0
    }
    console.log("it",order)
    // now we should store the orders data into its table
    connection.query('INSERT INTO ordre SET ?', order, function (error, results, fields) {
      if (error) throw error
      console.log("done", results)
    })

    //and now we should store products sellected after storing the order data
    if (args.prx_ttl_prds) {
      let prodsSelected = args.prodsSelected.reduce((a, i) => [...a, Object.values(i)], []);
      //inserting products selected inside 'selectionne' table
      connection.query('INSERT INTO selection (id_prod, quantite, prix_vent_actuel, id_ordre) values ?', [prodsSelected], function (error, results, fields) {
        if (error) throw error
      })
    }
    //if eouvre is a number
    if (args.oeuvre.eouvVal) {
      //insert eouvre data into main_eouv table
      let main_oeuv = {
        id_ordre: id,
        main_oeuvre: args.oeuvre.eouvVal
      }
      if (args.oeuvre.eouv)
        main_oeuv.oeuvre = args.oeuvre.eouv
      console.log(main_oeuv)
      //store the (main oeuvre) data into its table
      connection.query('INSERT INTO main_eouv SET ?', main_oeuv, function (error, results, fields) {
        if (error) throw error
      })
    }
    if (order.credit == true) {
      //insert credit data to credit's table
      let credit = {
        id_ordre: id
      }
      if (args.creditPack.name)
        credit.nom = args.creditPack.name
      if (!isNaN(parseInt(args.creditPack.mont)))
        credit.montant_a_paye = args.creditPack.mont
      //insert into the credit table its data
      connection.query('INSERT INTO credit SET ?', credit, function (error, results, fields) {
        if (error) throw error
      })
    }
    e.sender.send('ch64', 'sent')
  })
}



function handleInSameDay(args, packet, e) {

  let id = uniqId()
  let order = {
    id_ordre: id,
    id_jr: packet.id_jr,
    credit: args.creditPack.credit,
    prx_ttl: args.prx_ttl,
    ttl_bnf: args.ttl_bnf,
    vehicule: args.coordonnes.vehicule,
    nmbr_prds_vend: args.prodsSelected.length
  }

  let ttl_main_oeuv_jr = packet.ttl_main_oeuv_jr + args.oeuvre.eouvVal,
      ttl_bnf_prdt_jr = packet.ttl_bnf_prdt_jr + args.ttl_bnf_prds,
      ttl_bnf_jr = packet.ttl_bnf_jr + args.oeuvre.eouvVal + args.ttl_bnf_prds,
      id_jr = packet.id_jr

  let jr = []
  if (ttl_main_oeuv_jr) {
    connection.query('UPDATE jour SET ttl_main_oeuv_jr = ? where id_jr = ?' , [ttl_main_oeuv_jr, id_jr], function (error, results, fields) {
      if (error) throw error
    })
  }
  if (ttl_bnf_prdt_jr) {
    connection.query('UPDATE jour SET ttl_bnf_prdt_jr = ? where id_jr = ?' , [ttl_bnf_prdt_jr, id_jr], function (error, results, fields) {
      if (error) throw error
    })
  }
  if (ttl_bnf_jr) {
    connection.query('UPDATE jour SET ttl_bnf_jr = ? where id_jr = ?' , [ttl_bnf_jr, id_jr], function (error, results, fields) {
      if (error) throw error
    })
  }

  //add the phone number if it exists
  if (args.coordonnes.telephone)
    order.no_teleph = args.coordonnes.telephone
    //handle the produts prices in order's tables
    if (args.prx_ttl_prds) {
      order.prx_ttl_prds = args.prx_ttl_prds
      order.ttl_bnf_prds = args.ttl_bnf_prds
      //handling the product's array
      args.prodsSelected.forEach(prod => {
        prod.id_ordre = id
      })
      //console.log(args.prodsSelected)
    }
    else {
      order.prx_ttl_prds = 0
      order.ttl_bnf_prds = 0
    }
    console.log("it",order)
    // now we should store the orders data into its table
    connection.query('INSERT INTO ordre SET ?', order, function (error, results, fields) {
      if (error) throw error
      console.log("done", results)
    })

    //and now we should store products sellected after storing the order data
    if (args.prx_ttl_prds) {
      let prodsSelected = args.prodsSelected.reduce((a, i) => [...a, Object.values(i)], []);
      //inserting products selected inside 'selectionne' table
      console.log('prds', prodsSelected)
      connection.query('INSERT INTO selection (id_prod, quantite, prix_vent_actuel, id_ordre) values ?', [prodsSelected], function (error, results, fields) {
        if (error) throw error
      })
    }
    //if eouvre is a number
    if (args.oeuvre.eouvVal) {
      //insert eouvre data into main_eouv table
      let main_oeuv = {
        id_ordre: id,
        main_oeuvre: args.oeuvre.eouvVal
      }
      if (args.oeuvre.eouv)
        main_oeuv.oeuvre = args.oeuvre.eouv
      console.log("main",main_oeuv)
      //store the (main oeuvre) data into its table
      connection.query('INSERT INTO main_eouv SET ?', main_oeuv, function (error, results, fields) {
        if (error) throw error
      })
    }
    if (order.credit == true) {
      //insert credit data to credit's table
      let credit = {
        id_ordre: id
      }
      if (args.creditPack.name)
        credit.nom = args.creditPack.name
      if (!isNaN(parseInt(args.creditPack.mont)))
        credit.montant_a_paye = args.creditPack.mont
      //insert into the credit table its data
      connection.query('INSERT INTO credit SET ?', credit, function (error, results, fields) {
        if (error) throw error
      })
    }
    e.sender.send('ch63','sent')
}


/*
  storing orders
*/

ipcMain.on('ch29', (e, args) => {
  connection.query('select * from jour order by id_jr', function (error, results, fields) {
    if (error) throw error
    console.log(args)
    console.log('-----------')
    let day, month, year
    let day1, month1, year1

    today = moment(moment().valueOf()).day()
    thisMonth = moment(moment().valueOf()).month()
    thisYear = moment(moment().valueOf()).year()

    if (results.length == 0) {
      let newDay = true
      handle(args, newDay)
    }
    else {
      lastDay = moment(results[results.length-1].id_jr).day()
      lastMonth = moment(results[results.length-1].id_jr).month()
      lastYear = moment(results[results.length-1].id_jr).year()

      console.log("reee"+ results)
      console.log(thisYear + '/' + today + '/' + thisMonth)
      console.log(lastYear + '/' + lastDay + '/' + lastMonth)

      //check if the last day stored is today
      if (today == lastDay && thisMonth == lastMonth && thisYear == lastYear) {
        //the last id_jr
        if (results[results.length-1].off == true) {
          //show that the day is an off
          let off = true
          e.sender.send('ch62', off)
        }
        else {
        let packet = {}
          packet.id_jr = results[results.length-1].id_jr
          packet.ttl_main_oeuv_jr = results[results.length-1].ttl_main_oeuv_jr
          packet.ttl_bnf_prdt_jr = results[results.length-1].ttl_bnf_prdt_jr
          packet.ttl_bnf_jr = results[results.length-1].ttl_bnf_jr
          console.log(packet)
          handleInSameDay(args, packet, e)
        }
      }
      else {
      // so else create new date with initial values for sells
      let newDay = true
        handle(args, newDay)
      }
    }
  })
})


















// -------------------------- start working with the order's page





console.log(now)//regular date ex : 2023-08-24T16:24:32+01:00
console.log(moment().valueOf())//now in millisecods should be stored in db as id of the day
console.log(now.second())
console.log(now.minute())
console.log(now.hour())
// days are zero indexed starting by "dimanche" :
console.log(now.day())
// months are zero indexed :
console.log(now.month())
console.log(now.year())





/*
  workin with order's page
*/

ipcMain.on('ch30', (e, args) => {
  connection.query('select distinct an from jour order by an desc', function (error, results, fields) {
    console.log(results)
    //if there is data
    if (results.length) {
      e.sender.send('ch31', results)
      //select months of every year :
      connection.query('select distinct mois, an from jour where an = ? order by mois desc', results[0].an, function (error, results1, fields) {
          e.sender.send('ch32', results1)
      })
      ipcMain.on('ch33', (e, args2) => {
        connection.query('select distinct mois, an from jour where an = ? order by mois desc', args2, function (error, results2, fields) {
            e.sender.send('ch34', results2)
        })
      })
    }
    //if there is no data yet
    else {
      let noOrdersYet = false
      e.sender.send('ch31', noOrdersYet)
    }
  })
})


ipcMain.on('ch36', (e, args) => {
  //console.log(args)
  let yearAndMonth = [args.an, args.mois]
  connection.query( `select * from jour where an = ? and mois = ?`, yearAndMonth, function (error, results2, fields) {
      //console.log('reee', results2)

      let arr = Object.values(JSON.parse(JSON.stringify(results2)))
      if (results2.length) {
        for (let i = 0 ; i < arr.length ; ++i) {
          arr[i].jour = moment(arr[i].id_jr).date()
          connection.query( `select * from ordre where id_jr = ?`, arr[i].id_jr, function (error, results3, fields) {
            if (results3.length) {
              let arr2 = Object.values(JSON.parse(JSON.stringify(results3)))
              //the day number
              arr[i].orders = arr2 || []
              console.log('wch', arr)
              e.sender.send('ch37', arr)
            }
          })
        }
      }
  })
})



/* 37 */
//receive the order's id from the db :

ipcMain.on('ch38', (e, args) => {

  //getting ordre its main_oeuvre and credit data
  connection.query( 'select * from ordre where id_ordre = ?', args, function (error, results, fields) {
    connection.query( 'select * from main_eouv where id_ordre = ?', args, function (error, results1, fields) {
      connection.query( 'select * from credit where id_ordre = ?', args, function (error, results2, fields) {
        let ordersData = Object.values(JSON.parse(JSON.stringify(results)))

        ordersData[0].main_oeuv = Object.values(JSON.parse(JSON.stringify(results1)))
        if (ordersData[0].main_oeuv.length == 0)
          ordersData[0].main_oeuv[0] = {}

        ordersData[0].credit = Object.values(JSON.parse(JSON.stringify(results2)))
        if (ordersData[0].credit.length == 0)
          ordersData[0].credit[0] = {}

        //getting ordre's products
        let sql2 = `
         select produits.*, selection.*, categorie.nom_cat , huile.* from produits inner join huile 
         on produits.id_prod = huile.id_prod
         inner join categorie on categorie.no_cat = produits.no_cat
         inner join selection on selection.id_prod = produits.id_prod
         where produits.suppression = false && selection.id_ordre = ?;

         select produits.*, selection.*, categorie.nom_cat , glaciol.* from produits inner join glaciol 
         on produits.id_prod = glaciol.id_prod
         inner join categorie on categorie.no_cat = produits.no_cat
         inner join selection on selection.id_prod = produits.id_prod
         where produits.suppression = false && selection.id_ordre = ?;

         select produits.*, selection.*, categorie.nom_cat , additif.* from produits inner join additif 
         on produits.id_prod = additif.id_prod
         inner join categorie on categorie.no_cat = produits.no_cat
         inner join selection on selection.id_prod = produits.id_prod
         where produits.suppression = false && selection.id_ordre = ?;

         select produits.*, selection.*, categorie.nom_cat , filtre.* from produits inner join filtre 
         on produits.id_prod = filtre.id_prod
         inner join categorie on categorie.no_cat = produits.no_cat
         inner join selection on selection.id_prod = produits.id_prod
         where produits.suppression = false && selection.id_ordre = ?;

         select produits.*, selection.*, categorie.nom_cat , plaq_frein.* from produits inner join plaq_frein 
         on produits.id_prod = plaq_frein.id_prod
         inner join categorie on categorie.no_cat = produits.no_cat
         inner join selection on selection.id_prod = produits.id_prod
         where produits.suppression = false && selection.id_ordre = ?;

         select produits.*, selection.*, categorie.nom_cat , eau_dest.* from produits inner join eau_dest 
         on produits.id_prod = eau_dest.id_prod
         inner join categorie on categorie.no_cat = produits.no_cat
         inner join selection on selection.id_prod = produits.id_prod
         where produits.suppression = false && selection.id_ordre = ?; `

         let arr = [args, args, args, args, args, args]
        connection.query( sql2, arr, function (error, results3, fields) {
          let products = Object.values(JSON.parse(JSON.stringify(results3)))
          //console.log("lll", args)
          ordersData[0].products = products
          /*console.log('haha',ordersData)
          console.log('haha',ordersData[0].main_oeuv)
          console.log('haha',ordersData[0].credit)
          console.log('haha',ordersData[0].products)*/
          e.sender.send('ch39', ordersData)
          console.log("pst", products)
        })
      })
    })
    //let arr = Object.values(JSON.parse(JSON.stringify(results)))

  })
})

/* insert into jour */

//working with off's days
ipcMain.on('ch40', (e, args) => {
  //console.log(args)
  let dayChosen = moment(args).date()
  let monthChosen = moment(args).month()+1
  let yearChosen = moment(args).year()
  //console.log(moment(args).date())
  //console.log(moment(args).month()+1)
  //console.log(moment(args).year())
  connection.query('select id_jr from jour', function (error, reslt, fields) {
    //console.log(moment(reslt[4].id_jr))
    for (let i = 0 ; i < reslt.length ; ++i) {
      let dayInDb = moment(reslt[i].id_jr).date()
      let monthInDb = moment(reslt[i].id_jr).month()+1
      let yearInDb = moment(reslt[i].id_jr).year()

      if (dayChosen == dayInDb && monthInDb == monthChosen && yearInDb == yearChosen) {
        console.log('it exists')
        let itExists = true
        e.sender.send('ch41', itExists)
        break
      }
      //if the day doesn't exist inside db then we shouls store it
      if ( i == reslt.length-1 && (dayChosen != dayInDb || monthInDb != monthChosen || yearInDb != yearChosen)) {
        let jr = {}
        jr.id_jr = moment(args).valueOf()
        jr.off = true
        jr.an = moment(args).year()
        jr.mois = moment(args).month()+1
        //store the day in db
        connection.query('INSERT INTO jour SET ?', jr, function (error, results, fields) {
          if (error) throw error
          let refresh = true
          e.sender.send('ch42', refresh)
        })
      }
      //console.log(yearInDb, monthInDb, dayInDb)
    }
  })
})

//working with delete offs
ipcMain.on('ch43', (e, args) => {
  connection.query('delete from jour where id_jr = ?', args, function (error, results, fields) {
    if (error) throw error
    let refresh = true
    e.sender.send('ch44', refresh)
  })
})

/*ch29*/

/*deleting orders*/

ipcMain.on('ch66', (e, args) => {

  // delete the day from jour table if it's the last order
  connection.query('select id_jr from ordre where id_ordre = ?', args, function (error, results, fields) {
    if (error) throw error
    connection.query('select count(id_jr) as count from ordre where id_jr = ?', results[0].id_jr, function (error, results1, fields) {
      if (error) throw error
      console.log(results1[0].count)

      //delete the order from selection table
      connection.query('delete from selection where id_ordre = ?', args, function (error, results, fields) {
        if (error) throw error
        let refresh = true
        //e.sender.send('ch67', refresh)
      })

      //delete the order from main_oeuv table
      connection.query('delete from main_eouv where id_ordre = ?', args, function (error, results, fields) {
        if (error) throw error
        let refresh = true
        //e.sender.send('ch67', refresh)
      })

      //delete the order from credit table
      connection.query('delete from credit where id_ordre = ?', args, function (error, results, fields) {
        if (error) throw error
        let refresh = true
        //e.sender.send('ch67', refresh)
      })

      //delete the order from order's table
      connection.query('delete from ordre where id_ordre = ?', args, function (error, results, fields) {
        if (error) throw error
        let refresh = true
        e.sender.send('ch67', refresh)
      })

      //delete the order from credit table
      let numberOfOrdersStill = results1[0].count
      if (numberOfOrdersStill == 1) {
        connection.query('delete from jour where id_jr = ?', results[0].id_jr, function (error, results, fields) {
          if (error) throw error
        })
      }

    })
  })


})




















/* working with the dept page*/

ipcMain.on('ch50', (e, args) => {
  connection.query('select distinct an from jour order by an desc', function (error, results, fields) {
    console.log(results)
    //if there is data
    if (results.length) {
      e.sender.send('ch51', results)
      //select months of every year :
      connection.query('select distinct mois, an from jour where an = ? order by mois desc', results[0].an, function (error, results1, fields) {
          e.sender.send('ch52', results1)
      })
      ipcMain.on('ch53', (ee, args2) => {
        connection.query('select distinct mois, an from jour where an = ? order by mois desc', args2, function (error, results2, fields) {
          console.log(results2)
          ee.sender.send('ch54', results2)
        })
      })
    }
    //if there is no data yet
    else {
      let noOrdersYet = false
      e.sender.send('ch55', noOrdersYet)
    }
  })
})

//looking for credits inside days and their products selled and other info
ipcMain.on('ch56', (e, args) => {

   let sql = `
   select ordre.*, jour.*, credit.nom, credit.montant_a_paye,
   main_eouv.oeuvre, main_eouv.main_oeuvre from ordre

   inner join jour on ordre.id_jr = jour.id_jr
   left join credit on ordre.id_ordre = credit.id_ordre
   left join main_eouv on main_eouv.id_ordre = ordre.id_ordre
   where ordre.credit = 1 && jour.an = ? && jour.mois = ?`

   connection.query(sql, [args.year, args.month], function (error, result, fields) {
    let arrDepts = Object.values(JSON.parse(JSON.stringify(result)))
    //send the array containing depts inside their days
    e.sender.send('ch57', arrDepts)

  })
})


//show the products selled for one a dept
ipcMain.on('ch58', (e, args) => {
  let arrOfIdProds = [ args, args, args, args, args, args ]
  //console.log('---', arrOfIdProds)
  //getting ordre's products
  let sql = `
   select produits.*, selection.*, categorie.nom_cat , huile.* from produits inner join huile 
   on produits.id_prod = huile.id_prod
   inner join categorie on categorie.no_cat = produits.no_cat
   inner join selection on selection.id_prod = produits.id_prod
   where produits.suppression = false && selection.id_ordre = ?;

   select produits.*, selection.*, categorie.nom_cat , glaciol.* from produits inner join glaciol 
   on produits.id_prod = glaciol.id_prod
   inner join categorie on categorie.no_cat = produits.no_cat
   inner join selection on selection.id_prod = produits.id_prod
   where produits.suppression = false && selection.id_ordre = ?;

   select produits.*, selection.*, categorie.nom_cat , additif.* from produits inner join additif 
   on produits.id_prod = additif.id_prod
   inner join categorie on categorie.no_cat = produits.no_cat
   inner join selection on selection.id_prod = produits.id_prod
   where produits.suppression = false && selection.id_ordre = ?;

   select produits.*, selection.*, categorie.nom_cat , filtre.* from produits inner join filtre 
   on produits.id_prod = filtre.id_prod
   inner join categorie on categorie.no_cat = produits.no_cat
   inner join selection on selection.id_prod = produits.id_prod
   where produits.suppression = false && selection.id_ordre = ?;

   select produits.*, selection.*, categorie.nom_cat , plaq_frein.* from produits inner join plaq_frein 
   on produits.id_prod = plaq_frein.id_prod
   inner join categorie on categorie.no_cat = produits.no_cat
   inner join selection on selection.id_prod = produits.id_prod
   where produits.suppression = false && selection.id_ordre = ?;

   select produits.*, selection.*, categorie.nom_cat , eau_dest.* from produits inner join eau_dest 
   on produits.id_prod = eau_dest.id_prod
   inner join categorie on categorie.no_cat = produits.no_cat
   inner join selection on selection.id_prod = produits.id_prod
   where produits.suppression = false && selection.id_ordre = ?; `

  connection.query(sql , arrOfIdProds, function (error, results1, fields) {
    let prods = Object.values(JSON.parse(JSON.stringify(results1)))
    //send products to the frontal side
    e.sender.send('ch59', prods)
  })
})

/*ch29*/
//working with the payed orders when we make them payed from dept's page
ipcMain.on('ch60', (e, args) => {
  //we should update the order's table to make the row payed by make credit to true
  let sql = `
    update ordre set credit = false where id_ordre = ?
  `
  connection.query(sql , args, function (error, results1, fields) {
    let prods = Object.values(JSON.parse(JSON.stringify(results1)))
    //send products to the frontal side
    let refreshPage = true
    e.sender.send('ch61', refreshPage)
  })
})

























  //100% of width and 100% of height.
  mainWindow.maximize()

  //and load the index.html of the app.
  mainWindow.loadFile('index.html')

  // Open the DevTools.
  //mainWindow.webContents.openDevTools()

  // second choice of opening the dev tools :

  devtools = new BrowserWindow()
  mainWindow.webContents.setDevToolsWebContents(devtools.webContents)
  mainWindow.webContents.openDevTools({ mode: 'detach' })


  // clean the ram after closing the window.
  mainWindow.on('closed', () => {
    mainWindow = null
    //devtools = null
  })
}

function areElementsNumbers(arr) {
  for (let elem of arr) {
    if (isNaN(elem))
      return false
  }
  return true
}

//selecting products with an elegant manner :
function selectingProducts(prod, callBackOrEvent, selected = false, ids = []) {
  let obj
  let Query
  /*if (!selected) {

  }
  else {*/
    //first of all it's better to make this scope inside a separated function
    //and now this peace of code is for ch4 and 5
    //and we should give the selected products another name i think
    //whene we send it to the client side based on what is going on
    //inside the preload function
     //the original query
    Query = `select produits.*, huile.*
     from produits
     inner join huile on huile.id_prod = produits.id_prod
     inner join categorie on categorie.no_cat = produits.no_cat
     where produits.suppression = false && produits.id_prod in (?)
     order by produits.disponibilite desc
    `
    let Query2 = `select produits.*, glaciol.*
     from produits
     inner join glaciol on glaciol.id_prod = produits.id_prod
     inner join categorie on categorie.no_cat = produits.no_cat
     where produits.suppression = false && produits.id_prod in (?)
     order by produits.disponibilite desc
    `
    let Query3 = `select produits.*, additif.*
     from produits
     inner join additif on additif.id_prod = produits.id_prod
     inner join categorie on categorie.no_cat = produits.no_cat
     where produits.suppression = false && produits.id_prod in (?)
     order by produits.disponibilite desc
    `
    let Query4 = `select produits.*, filtre.*
     from produits
     inner join filtre on filtre.id_prod = produits.id_prod
     inner join categorie on categorie.no_cat = produits.no_cat
     where produits.suppression = false && produits.id_prod in (?)
     order by produits.disponibilite desc
    `
    let Query5 = `select produits.*, plaq_frein.*
     from produits
     inner join plaq_frein on plaq_frein.id_prod = produits.id_prod
     inner join categorie on categorie.no_cat = produits.no_cat
     where produits.suppression = false && produits.id_prod in (?)
     order by produits.disponibilite desc
    `
    let Query6 = `select produits.*, eau_dest.*
     from produits inner join eau_dest on eau_dest.id_prod = produits.id_prod
     inner join categorie on categorie.no_cat = produits.no_cat
     where produits.suppression = false && produits.id_prod in (?)
     order by produits.disponibilite desc
    `
    connection.query(Query,[ids], function (error, results, fields) {
      let products = []
      if (error) throw error
      if (results.length) {
        for (let i = 0 ; i < results.length ; ++i) {
          let huile = {}
          huile.category = results[0].no_cat
          huile.productData = convHuile([results[i]])
          products.push(huile)
        }
      }
      connection.query(Query2,[ids], function (error, results2, fields) {
       if (error) throw error
       for (let i = 0 ; i < results2.length ; ++i) {
         if (results2.length) {
            let glaciol = {}
            glaciol.category = results2[0].no_cat
            glaciol.productData = convGlaciol([results2[i]])
            products.push(glaciol)
         }
       }
        connection.query(Query3,[ids], function (error, results3, fields) {
         if (error) throw error
         for (let i = 0 ; i < results3.length ; ++i) {
           if (results3.length) {
            let additif = {}
            additif.category = results3[0].no_cat
            additif.productData = convAdditif([results3[i]])
            products.push(additif)
           }
         }
         connection.query(Query4,[ids], function (error, results4, fields) {
           if (error) throw error
           for (let i = 0 ; i < results4.length ; ++i) {
             if (results4.length) {
              let filtre = {}
              filtre.category = results4[0].no_cat
              filtre.productData = convFiltre([results4[i]])
              products.push(filtre)
             }
           }
           connection.query(Query5,[ids], function (error, results5, fields) {
             if (error) throw error
             for (let i = 0 ; i < results5.length ; ++i) {
               if (results5.length) {
                let plaq_frein = {}
                plaq_frein.category = results5[0].no_cat
                plaq_frein.productData = convPlaqFrein([results5[i]])
                products.push(plaq_frein)
               }
             }
             connection.query(Query6,[ids], function (error, results6, fields) {
               if (error) throw error
               for (let i = 0 ; i < results6.length ; ++i) {
                 if (results6.length) {
                   let eau_dest = {}
                   eau_dest.category = results6[0].no_cat
                   eau_dest.productData = convEauDest([results6[i]])
                   products.push(eau_dest)
                 }
               }
               callBackOrEvent.sender.send('ch5',products)
               console.log(products)
             })
           })
          })
         })
        })
      })
  /*}*/
}
  function searchingProducts(ch, evn, keyword) {
    Query = `
     select produits.*, categorie.nom_cat , huile.* from produits inner join huile 
     on produits.id_prod = huile.id_prod
     inner join categorie on categorie.no_cat = produits.no_cat
     where produits.suppression = false && 
     produits.id_prod in (select id_prod from huile where marq = ? || ref = ?)
     order by produits.disponibilite desc ;

     select produits.*, categorie.nom_cat , glaciol.* from produits inner join glaciol 
     on produits.id_prod = glaciol.id_prod
     inner join categorie on categorie.no_cat = produits.no_cat
     where produits.suppression = false && 
     produits.id_prod in (select id_prod from glaciol where marq = ?)
     order by produits.disponibilite desc ;
     
     select produits.*, categorie.nom_cat , additif.* from produits inner join additif 
     on produits.id_prod = additif.id_prod
     inner join categorie on categorie.no_cat = produits.no_cat
     where produits.suppression = false && 
     produits.id_prod in (select id_prod from additif where marq = ?)
     order by produits.disponibilite desc;

     select produits.*, categorie.nom_cat , filtre.* from produits inner join filtre 
     on produits.id_prod = filtre.id_prod
     inner join categorie on categorie.no_cat = produits.no_cat
     where produits.suppression = false && 
     produits.id_prod in (select id_prod from filtre where marq = ? || ref = ?)
     order by produits.disponibilite desc;

     select produits.*, categorie.nom_cat , plaq_frein.* from produits inner join plaq_frein 
     on produits.id_prod = plaq_frein.id_prod
     inner join categorie on categorie.no_cat = produits.no_cat
     where produits.suppression = false && 
     produits.id_prod in (select id_prod from plaq_frein where marq = ?)
     order by produits.disponibilite desc;

     select produits.*, categorie.nom_cat , eau_dest.* from produits inner join eau_dest 
     on produits.id_prod = eau_dest.id_prod
     inner join categorie on categorie.no_cat = produits.no_cat
     where produits.suppression = false && produits.id_prod = 'prrrrr'
     order by produits.disponibilite desc
    `
    let k = keyword
    let ar = [k,k,k,k,k,k,k]
    connection.query(Query, ar, function(error, results, fields) {
      if (error) throw error
      let products = []
      let data = []
      //huile traitement
      let product
      for (let i = 0 ; i < results[0].length ; ++i) {
        product = [
          results[0][i].type,
          results[0][i].vol,
          results[0][i].vol_alrt,
          results[0][i].marq,
          results[0][i].ref,
          results[0][i].prix_ach,
          results[0][i].prix_vent,
          results[0][i].id_prod
        ]
        data.push(product)
      }
      let obj = {
        product: 1,
        data
      }
      products.push(obj)
      //glaciol
      data = []
      for (let i = 0 ; i < results[1].length ; ++i) {
        product = [
          results[1][i].marq,
          results[1][i].couleur,
          results[1][i].volum,
          results[1][i].quant,
          results[1][i].quant_alrt,
          results[1][i].prix_ach,
          results[1][i].prix_vent,
          results[1][i].id_prod
        ]
        data.push(product)
      }
      obj = {
        product: 2,
        data
      }
      products.push(obj)

      //glaciol
      data = []
      for (let i = 0 ; i < results[2].length ; ++i) {
        product = [
          results[2][i].type,
          results[2][i].marq,
          results[2][i].quant,
          results[2][i].quant_alrt,
          results[2][i].prix_ach,
          results[2][i].prix_vent,
          results[2][i].id_prod
        ]
        data.push(product)
      }
      obj = {
        product: 3,
        data
      }
      products.push(obj)

      //glaciol
      data = []
      for (let i = 0 ; i < results[3].length ; ++i) {
        product = [
          results[3][i].categ,
          results[3][i].nom_voit,
          results[3][i].marq,
          results[3][i].ref,
          results[3][i].quant,
          results[3][i].quant_alrt,
          results[3][i].prix_ach,
          results[3][i].prix_vent,
          results[3][i].id_prod
        ]
        data.push(product)
      }
      obj = {
        product: 4,
        data
      }
      products.push(obj)

      //glaciol
      data = []
      for (let i = 0 ; i < results[4].length ; ++i) {
        product = [
          results[4][i].nom_voit,
          results[4][i].marq,
          results[4][i].quant,
          results[4][i].quant_alrt,
          results[4][i].prix_ach,
          results[4][i].prix_vent,
          results[4][i].id_prod
        ]
        data.push(product)
      }
      obj = {
        product: 5,
        data
      }
      products.push(obj)

      //glaciol
      data = []
      for (let i = 0 ; i < results[5].length ; ++i) {
        product = [
          results[5][i].volum,
          results[5][i].quant,
          results[5][i].quant_alrt,
          results[5][i].prix_ach,
          results[5][i].prix_vent,
          results[5][i].id_prod
        ]
        data.push(product)
      }
      obj = {
        product: 6,
        data
      }
      products.push(obj)
      //console.log(products)

      evn.sender.send(ch, products)
    })
  }
  ipcMain.on('ch16', (e, args) => {
    searchingProducts('ch17', e, args)
  })
  /*ipcMain.on('ch20', (e, args) => {
    connection.query('delete from ids', function (error, results, fields) {
      if (error) throw error
    })
    let packet = []
    args.forEach(e => {
      //packet.push({id_prod: e})
      packet.push([e])
    })
    if (packet.length) {
     connection.query('INSERT INTO ids (id_prod) values ?', [packet], function (error, results, fields) {
      if (error) throw error
     })
    }
    connection.query('select * from ids', function (error, results, fields) {
      if (error) throw error
      console.log("done", results)
      let arr = []
      if (results.length) {
       results.forEach(e => {
        arr.push(e.id_prod)
       })
      }
      e.sender.send('ch21', arr)
    })
  })*/
  ipcMain.on('ch20', (e, args) => {
    console.log(args)
    connection.query('INSERT INTO ids (id_prod) values ?', [[[args]]], function (error, results, fields) {
      if (error) throw error
      console.log(true)
    })
  })

  ipcMain.on('ch25', (e, args) => {
    connection.query('delete from ids where id_prod = ?', args, function (error, results, fields) {
      if (error) throw error
        console.log('deleted')
    })
  })

  ipcMain.on('ch22', (e, args) => {
    connection.query('select distinct id_prod from ids', function (error, results, fields) {
      if (error) throw error
      console.log("done", results)
      let arr = []
      if (results.length) {
       results.forEach(e => {
        arr.push(e.id_prod)
       })
      }
      e.sender.send('ch23', arr)
    })
  })
  ipcMain.on('ch26', (e, args) => {
    connection.query('select distinct id_prod from ids', function (error, results, fields) {
      if (error) throw error
      console.log("done", results)
      let arr = []
      if (results.length) {
       results.forEach(e => {
        arr.push(e.id_prod)
       })
      }
      e.sender.send('ch27', arr)
    })
  })



  function makingQueries(ch, evn) {
    Query = `
     select produits.*, categorie.nom_cat , huile.* from produits inner join huile 
     on produits.id_prod = huile.id_prod
     inner join categorie on categorie.no_cat = produits.no_cat
     where produits.suppression = false
     order by produits.disponibilite desc ;

     select produits.*, categorie.nom_cat , glaciol.* from produits inner join glaciol 
     on produits.id_prod = glaciol.id_prod
     inner join categorie on categorie.no_cat = produits.no_cat
     where produits.suppression = false
     order by produits.disponibilite desc ;

     select produits.*, categorie.nom_cat , additif.* from produits inner join additif 
     on produits.id_prod = additif.id_prod
     inner join categorie on categorie.no_cat = produits.no_cat
     where produits.suppression = false
     order by produits.disponibilite desc;

     select produits.*, categorie.nom_cat , filtre.* from produits inner join filtre 
     on produits.id_prod = filtre.id_prod
     inner join categorie on categorie.no_cat = produits.no_cat
     where produits.suppression = false
     order by produits.disponibilite desc;

     select produits.*, categorie.nom_cat , plaq_frein.* from produits inner join plaq_frein 
     on produits.id_prod = plaq_frein.id_prod
     inner join categorie on categorie.no_cat = produits.no_cat
     where produits.suppression = false
     order by produits.disponibilite desc;

     select produits.*, categorie.nom_cat , eau_dest.* from produits inner join eau_dest 
     on produits.id_prod = eau_dest.id_prod
     inner join categorie on categorie.no_cat = produits.no_cat
     where produits.suppression = false
     order by produits.disponibilite desc
    `
    connection.query(Query, function(error, results, fields) {
      if (error) throw error
      let products = []
      let data = []
      //huile traitement
      let product
      for (let i = 0 ; i < results[0].length ; ++i) {
        product = [
          results[0][i].type,
          results[0][i].vol,
          results[0][i].vol_alrt,
          results[0][i].marq,
          results[0][i].ref,
          results[0][i].prix_ach,
          results[0][i].prix_vent,
          results[0][i].id_prod
        ]
        data.push(product)
      }
      let obj = {
        product: 1,
        data
      }
      products.push(obj)
      //glaciol
      data = []
      for (let i = 0 ; i < results[1].length ; ++i) {
        product = [
          results[1][i].marq,
          results[1][i].couleur,
          results[1][i].volum,
          results[1][i].quant,
          results[1][i].quant_alrt,
          results[1][i].prix_ach,
          results[1][i].prix_vent,
          results[1][i].id_prod
        ]
        data.push(product)
      }
      obj = {
        product: 2,
        data
      }
      products.push(obj)

      //glaciol
      data = []
      for (let i = 0 ; i < results[2].length ; ++i) {
        product = [
          results[2][i].type,
          results[2][i].marq,
          results[2][i].quant,
          results[2][i].quant_alrt,
          results[2][i].prix_ach,
          results[2][i].prix_vent,
          results[2][i].id_prod
        ]
        data.push(product)
      }
      obj = {
        product: 3,
        data
      }
      products.push(obj)

      //glaciol
      data = []
      for (let i = 0 ; i < results[3].length ; ++i) {
        product = [
          results[3][i].categ,
          results[3][i].nom_voit,
          results[3][i].marq,
          results[3][i].ref,
          results[3][i].quant,
          results[3][i].quant_alrt,
          results[3][i].prix_ach,
          results[3][i].prix_vent,
          results[3][i].id_prod
        ]
        data.push(product)
      }
      obj = {
        product: 4,
        data
      }
      products.push(obj)

      //glaciol
      data = []
      for (let i = 0 ; i < results[4].length ; ++i) {
        product = [
          results[4][i].nom_voit,
          results[4][i].marq,
          results[4][i].quant,
          results[4][i].quant_alrt,
          results[4][i].prix_ach,
          results[4][i].prix_vent,
          results[4][i].id_prod
        ]
        data.push(product)
      }
      obj = {
        product: 5,
        data
      }
      products.push(obj)

      //glaciol
      data = []
      for (let i = 0 ; i < results[5].length ; ++i) {
        product = [
          results[5][i].volum,
          results[5][i].quant,
          results[5][i].quant_alrt,
          results[5][i].prix_ach,
          results[5][i].prix_vent,
          results[5][i].id_prod
        ]
        data.push(product)
      }
      obj = {
        product: 6,
        data
      }
      products.push(obj)

      evn.sender.send(ch, products)
    })
  }

//converting products objects to arrays to a make it compatible with what's going on the frontal side
function convHuile(huile) {
  let data = []
  let product
  for (let i = 0 ; i < huile.length ; ++i) {
    product = [
      huile[i].type,
      huile[i].vol,
      huile[i].vol_alrt,
      huile[i].marq,
      huile[i].ref,
      huile[i].prix_ach,
      huile[i].prix_vent,
      huile[i].id_prod
    ]
    data.push(product)
  }
  return product
}

function convGlaciol(glaciol) {
  let data = []
  let product
  for (let i = 0 ; i < glaciol.length ; ++i) {
    product = [
      glaciol[i].marq,
      glaciol[i].couleur,
      glaciol[i].volum,
      glaciol[i].quant,
      glaciol[i].quant_alrt,
      glaciol[i].prix_ach,
      glaciol[i].prix_vent,
      glaciol[i].id_prod
    ]
    data.push(product)
  }
  return product
}

function convAdditif(additif) {
  let data = []
  let product
  for (let i = 0 ; i < additif.length ; ++i) {
    product = [
      additif[i].type,
      additif[i].marq,
      additif[i].quant,
      additif[i].quant_alrt,
      additif[i].prix_ach,
      additif[i].prix_vent,
      additif[i].id_prod
    ]
    data.push(product)
  }
  return product
}

function convFiltre(filtre) {
  let data = []
  let product
  for (let i = 0 ; i < filtre.length ; ++i) {
    product = [
      filtre[i].categ,
      filtre[i].nom_voit,
      filtre[i].marq,
      filtre[i].ref,
      filtre[i].quant,
      filtre[i].quant_alrt,
      filtre[i].prix_ach,
      filtre[i].prix_vent,
      filtre[i].id_prod
    ]
    data.push(product)
  }
  return product
}

function convPlaqFrein(plaq_frein) {
  let data = []
  let product
  for (let i = 0 ; i < plaq_frein.length ; ++i) {
    product = [
      plaq_frein[i].nom_voit,
      plaq_frein[i].marq,
      plaq_frein[i].quant,
      plaq_frein[i].quant_alrt,
      plaq_frein[i].prix_ach,
      plaq_frein[i].prix_vent,
      plaq_frein[i].id_prod
    ]
    data.push(product)
  }
  return product
}

function convEauDest(eau_dest) {
  let data = []
  let product
  for (let i = 0 ; i < eau_dest.length ; ++i) {
    product = [
      eau_dest[i].volum,
      eau_dest[i].quant,
      eau_dest[i].quant_alrt,
      eau_dest[i].prix_ach,
      eau_dest[i].prix_vent,
      eau_dest[i].id_prod
    ]
    data.push(product)
  }
  return product
}
// This method will be called when Electron has finished
// initialization and is ready to create browser windows.
// Some APIs can only be used after this event occurs.
app.whenReady().then(() => {
  createWindow()
  app.on('activate', function () {
    // On macOS it's common to re-create a window in the app when the
    // dock icon is clicked and there are no other windows open.
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

// Quit when all windows are closed, except on macOS. There, it's common
// for applications and their menu bar to stay active until the user quits
// explicitly with Cmd + Q.
app.on('window-all-closed', function () {
  if (process.platform !== 'darwin') app.quit()
})
// In this file you can include the rest of your app's specific main process
// code. You can also put them in separate files and require them here.


/* ch21 */






