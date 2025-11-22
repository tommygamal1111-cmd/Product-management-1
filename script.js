//cruds (create , read , update , delete , search)


//varibles

let title = document.getElementById("title");
let price = document.getElementById("price");
let taxes = document.getElementById("taxes");
let ads = document.getElementById("ads");
let discount = document.getElementById("discount");
let total = document.getElementById("total");
let count = document.getElementById("count");
let category = document.getElementById("category");
let submit = document.getElementById("submit");
let mood = 'create';
let tmp;

//get total

function gettotal() 
{
  if(price.value != ''){
    let result =( +price.value + +ads.value + +taxes.value) - +discount.value;
    total.innerHTML = result;
    total.style.background="#040";
  }else {
    total.innerHTML = "";
    total.style.background="#a00d02";
  }
}


//create product
let datapro;
//اسهل مكان لحفظ بيانات هو arry
if(localStorage.product != null) {
  datapro = JSON.parse(localStorage.product)
}else {
  datapro = []
}


submit.onclick = function() {
  let newpro = {
    title:title.value.toLowerCase(),
    price:price.value,
     taxes:taxes.value,
       ads:ads.value,
        discount:discount.value,
          //عشان هو مش input فهاخذ بيانات اللي جواه عن طريق innderHTML
          total:total.innerHTML,
           count:count.value,
            category:category.value.toLowerCase(),
  }
  

if(title.value != '' 
  && price.value != '' 
  && category.value != '') {
    if(mood === 'create') {
      if(newpro.count > 1){
    for(let i = 0; i < newpro.count; i++){
      datapro.push(newpro);
    }
  }else {
    //push دي بضيف منتجات 
    datapro.push(newpro);
  }
  }else {
    datapro[tmp] = newpro;
    mood = 'create';
    submit.innerHTML = 'create';
    count.style.display='block';
  }
  clearData()
}

  
//لو عتدي متغير تحت وعايز استخدمه فوق بس مش هعرف فبلجا لاستخدام متغير وهمي


localStorage.setItem('product' ,  JSON.stringify(datapro));
showData()
}

// clear inputs


function clearData()
{
  title.value = '';
  price.value = '';
  ads.value = '';
  taxes.value = '';
  count.value = '';
  category.value = '';
  discount.value = '';
  total.innerHTML = '';
}


//read

function showData()
{
  let table = '';
  for(let i = 0; i < datapro.length;i++){
    table += `
      <tr>
        <td>${i+1}</td> <td>${datapro[i].title}</td>
        <td>${datapro[i].price}</td>
        <td>${datapro[i].taxes}</td>
        <td>${datapro[i].ads}</td>
        <td>${datapro[i].discount}</td>
        <td>${datapro[i].total}</td>
        <td>${datapro[i].category}</td>
        <td><button onclick="updateData(${i})" id="update">update</button></td>
        <td><button onclick="deleteData(${i})" id="delete">delete</button></td>
      </tr>
    `;
  }
  gettotal()
  document.getElementById("tbody").innerHTML = table;
  let btnDelete = document.getElementById("deleteAll"); // ✅ سيجد العنصر الآن

  if(datapro.length > 0) {
    btnDelete.innerHTML = `
      <button onclick="deleteAll()">delete All    (${datapro.length})</button> `
  }else {
    btnDelete.innerHTML = '';
  }

}

showData()


//delete

function deleteData(i)
{
  datapro.splice(i,1);
  localStorage.product = JSON.stringify(datapro);
  showData()
}


//deleteAll

function deleteAll() 
{
  // للحذف الآمن والتأكد من مسح جميع البيانات
  localStorage.clear();
  datapro.length = 0; // أو datapro.splice(0)
  showData()
}


//update

function updateData(i)
{
  title.value = datapro[i].title;
  price.value = datapro[i].price;
  taxes.value = datapro[i].taxes;
  ads.value = datapro[i].ads;
  discount.value = datapro[i].discount;
  gettotal() 
  count.style.display='none';
  category.value = datapro[i].category;
  submit.innerHTML= 'update'
  mood = 'update';
  tmp = i;
  //scroll
  scroll({
    top:0,
    behavior:'smooth'
  })
}


//search


//defult value
let searchMoode = 'title';

function getsearchMood(id) 
{
  let search = document.getElementById("search");
  if(id == 'searchtitle') {
    searchMoode = 'title';
    //change placeholder to input
    //to change type to input write in code this (input.type)
    search.placeholder = 'search by title';
  }else {
    searchMoode = 'category';
    search.placeholder = 'search by category';
  }

  //نخلي input = focus
  search.focus()
  search.value = '';
  showData()
}

//onkeyup معناها عندما اكتب في input وفي هذه الخوه مش هيشتغل function searchData() الا عند الكتابه

function searchData(value)
{
  let table = '';
  if(searchMoode == 'title') {
    for(let i = 0; i < datapro.length; i++){
      if(datapro[i].title.includes(value.toLowerCase())){
            table += `
      <tr>
        <td>${i+1}</td> <td>${datapro[i].title}</td>
        <td>${datapro[i].price}</td>
        <td>${datapro[i].taxes}</td>
        <td>${datapro[i].ads}</td>
        <td>${datapro[i].discount}</td>
        <td>${datapro[i].total}</td>
        <td>${datapro[i].category}</td>
        <td><button onclick="updateData(${i})" id="update">update</button></td>
        <td><button onclick="deleteData(${i})" id="delete">delete</button></td>
      </tr>
    `;
      }
    }
  }else {
        for(let i = 0; i < datapro.length; i++){
      if(datapro[i].category.includes(value)){
            table += `
      <tr>
        <td>${i+1}</td> <td>${datapro[i].title}</td>
        <td>${datapro[i].price}</td>
        <td>${datapro[i].taxes}</td>
        <td>${datapro[i].ads}</td>
        <td>${datapro[i].discount}</td>
        <td>${datapro[i].total}</td>
        <td>${datapro[i].category}</td>
        <td><button onclick="updateData(${i})" id="update">update</button></td>
        <td><button onclick="deleteData(${i})" id="delete">delete</button></td>
      </tr>
    `;
      }
    }
  }

  document.getElementById("tbody").innerHTML = table;
}


//clean data

