let title = document.getElementById('title');
let price = document.getElementById('price');
let taxes = document.getElementById('taxes');
let ads = document.getElementById('ads');
let discount = document.getElementById('discount');
let count = document.getElementById('count');
let total = document.getElementById('total');
let catagory = document.getElementById('catagory');
let submit = document.getElementById('submits');
let mode = 'create'; // create or update
let temp; // for update
//get total
function gettotal(){
    if(price.value !=''){
        let result = (+price.value + +taxes.value + +ads.value) - +discount.value;
        total.innerHTML = result;
        total.style.background = '#040';
    }
    else {
       total.innerHTML = '';
        total.style.background = '#a00d02';
    }
}
// create product
let dataproducts;
if(localStorage.products != null){
    dataproducts = JSON.parse(localStorage.products);
}
else {
    dataproducts = [];
}
submits.onclick = function(){
    let newproduct = {
        title: title.value,
        price: price.value,
        taxes: taxes.value,
        ads: ads.value,
        discount: discount.value,
        count: count.value,
        total: total.innerHTML,
        catagory: catagory.value,
    }
    //count
    if(title.value != '' && price.value != '' && catagory.value != '') {
        if(mode === 'create') {
            // check if count is empty
            if(newproduct.count > 1) {
                for(let i = 0; i < newproduct.count; i++) {
                    dataproducts.push(newproduct);
        }
    }
            else {
                   dataproducts.push(newproduct);
                }
        }      
         else {
        dataproducts[temp] = newproduct;
        mode = 'create';
        submit.innerHTML = 'create';
        count.style.display = 'block';
    }
       cleardata();   
    // save local storage
    localStorage.setItem('products', JSON.stringify(dataproducts));
    
    showdata();
}}

// clear inputs
function cleardata() {
    title.value = '';
    price.value = '';
    taxes.value = '';
    ads.value = '';
    discount.value = '';
    count.value = '';
    total.innerHTML = '';
    catagory.value = '';
}


//show products


function showdata() {
    gettotal();
    let table = '';
    for(let i = 0; i < dataproducts.length; i++)
        {
            table += `
            <tr>
                
            <td>${i + 1}</td>
            <td>${dataproducts[i].title}</td>
            <td>${dataproducts[i].price}</td>
            <td>${dataproducts[i].taxes}</td>
            <td>${dataproducts[i].ads}</td> 
            <td>${dataproducts[i].discount}</td>
            <td>${dataproducts[i].total}</td>      
            <td>${dataproducts[i].catagory}</td>
            <td><button onclick="updateproduct(${i})" id="update">update</button></td>
            <td><button onclick="deleteproduct(${i})" id="delete">delete</button></td>
        </tr>`;
    }
    document.getElementById('tbody').innerHTML = table;
    let btndelete = document.getElementById('deleteall');
    if(dataproducts.length > 0) {
        btndelete.innerHTML = `<button onclick="deleteall()">delete all</button>`;
    }
    else {
        btndelete.innerHTML = '';
    }   
}
showdata();
// delete product
function deleteproduct(i) {
    
    dataproducts.splice(i, 1);
    localStorage.products = JSON.stringify(dataproducts);
    // refresh the table    
    showdata();
}
// delete all products
function deleteall() {
    localStorage.removeItem('products');
    dataproducts.splice(0);
    showdata();
}
// update product
function updateproduct(i) {
    title.value = dataproducts[i].title;
    price.value = dataproducts[i].price;
    taxes.value = dataproducts[i].taxes;
    ads.value = dataproducts[i].ads;
    discount.value = dataproducts[i].discount;
    count.value = dataproducts[i].count;
    gettotal();
    count.style.display = 'none';
    catagory.value = dataproducts[i].catagory;
    submit.innerHTML = 'update';
    mode = 'update';
    temp = i;
    scroll({
        top: 0,
        behavior: 'smooth'
    });
}
// search
let searchmode = 'title'; // title or catagory
function getsearchmode(id) {
    let search = document.getElementById('search');
    if(id === 'searchtitle') {
        searchmode = 'title';

    }
    else {
        searchmode = 'catagory';
    }
    searchtext.placeholder = `search by ${searchmode}`;
    searchtext.focus();
    searchtext.value = '';
    showdata();
}
function searchdata(value) {
    let table = '';
    for(let i = 0; i < dataproducts.length; i++) {
         if(searchmode === 'title') {
        
            if(dataproducts[i].title.includes(value.toLowerCase())) {
                table += `
            <tr>
                
            <td>${i + 1}</td>
            <td>${dataproducts[i].title}</td>
            <td>${dataproducts[i].price}</td>
            <td>${dataproducts[i].taxes}</td>
            <td>${dataproducts[i].ads}</td> 
            <td>${dataproducts[i].discount}</td>
            <td>${dataproducts[i].total}</td>      
            <td>${dataproducts[i].catagory}</td>
            <td><button onclick="updateproduct(${i})" id="update">update</button></td>
            <td><button onclick="deleteproduct(${i})" id="delete">delete</button></td>
        </tr>`;
            }
        }
         else{
             if(dataproducts[i].catagory.includes(value.toLowerCase())) {
                table += `
            <tr>
                
            <td>${i + 1}</td>
            <td>${dataproducts[i].title}</td>
            <td>${dataproducts[i].price}</td>
            <td>${dataproducts[i].taxes}</td>
            <td>${dataproducts[i].ads}</td> 
            <td>${dataproducts[i].discount}</td>
            <td>${dataproducts[i].total}</td>      
            <td>${dataproducts[i].catagory}</td>
            <td><button onclick="updateproduct(${i})" id="update">update</button></td>
            <td><button onclick="deleteproduct(${i})" id="delete">delete</button></td>
        </tr>`;
            }

    }
   document.getElementById('tbody').innerHTML = table;
    
}}
//clear data
