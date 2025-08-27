"use strict"
let filterTables = document.querySelector('.filter-tables')

filterTables.onchange = function () {
  let tables = document.querySelectorAll('article table')
  console.log(tables)
  if (filterTables.value == -1) {
  	for (let i = 0 ; i < tables.length ; ++i) {
  	  tables[i].classList.add('show')
  	  tables[i].classList.remove('hide')
  	}
  }
  else {
  	for (let i = 0 ; i < tables.length ; ++i) {
  	  tables[i].classList.add('hide')
  	  tables[i].classList.remove('show')
  	}
  	tables[parseInt(filterTables.value)].classList.add('show')
  	tables[parseInt(filterTables.value)].classList.remove('hide')
  }

}