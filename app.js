/*Seleccionar elementos .getElementById() */
/*const contenedor = document.getElementById('contenedor');
console.log(typeof contenedor.innerHTML);*/
/*.getElementsByTagName por elemento*/
/*const misToppings = document.getElementsByTagName('li');
console.log(misToppings);

const toppingsFondoMarron = document.getElementsByClassName('fondo-marron');
console.log(toppingsFondoMarron);*/

/*.querySelector y.querySelectorAll por selectores
const primerToppingNaranja = document.querySelector('.topping.fondo-naranja');
const primerToppingNaranja = document.querySelector('ul li.fondo-naranja'); otro ejemplo
const primerToppingNaranja = document.querySelector('ul li:not(.fondo-marron)');
console.log(primerToppingNaranja);/*acá solo el primer elemento*/

/*
const toppingsNaranja = document.querySelectorAll('.topping.fondo-naranja');
console.log(toppingsNaranja[0]);
console.log(toppingsNaranja[1]);
*/

/*"#####################################################
ASIGNAR ESTILOS DESDE JS*/
//const primerTopping = document.querySelector('.topping');
/*console.log(primerTopping.style);    si funciona el .style aunque no aparezca xD*/
//primerTopping.style.backgroundColor = 'blue';/* También funciona xD*/

/*"#####################################################
TEXTO EN EL DOM, las 3 formas de ACCEDER AL TEXTO*/
//const listaDeToppings = document.getElementById('lista-toppings');
//INNERTEXT
//console.log(listaDeToppings.innerText); //muestra el texto de la lista
//TEXTCONTENT
//console.log(listaDeToppings.textContent); // con toda e identación
//INNERHTML
//console.log(listaDeToppings.innerHTML); // con su estructura

/*"#####################################################
MODIFICAR EL TEXTO*/
//const titulo = document.getElementById('titulo');
//titulo.innerText = 'Mis toppings Favoritos';

/*"#####################################################
MODIFICAR ATRIBUTOS*/
//const enlaces = document.getElementsByTagName('a');
//console.log(enlaces[0].getAttribute('href'));
//console.log(enlaces[0].removeAttribute('href'));
//console.log('href', 'https://freecodecamp.org');
//################# CLASES AGREGAR Y MODIFICAR
//const primerTopping = document.querySelector('.topping');
//primerTopping.classList.contains('fondo-marron');//verifica si tiene la clase fondo-marron
//primerTopping.classList.add('texto-verde');// agrega clase
//primerTopping.classList.remove('topping');//elimina la clase topping
//console.log(primerTopping.classList);


//###################### CREAR UN ELEMENTO DESDE 0
//const listaDeToppings = document.getElementById('lista-toppings');
//const toppingNuevo = document.createElement('li');
//toppingNuevo.classList.add('topping','fondo-marron');
//toppingNuevo.innerText = 'Queso Extra';
//listaDeToppings.append(toppingNuevo);
//toppingNuevo.remove();//elimino el elemento que cree :´v

//############### EVENTOS DEL DOM
//const listaDeToppings = document.getElementById('lista-toppings');


//################################ EVENTOS EN EL DOM

// .addEventListener()
// acá solo seleccionamos el elemento albahaca
//const albahaca = document.getElementById('albahaca');
// acá seleccionamos todos los toppings
const toppings = document.getElementsByClassName('topping');
function mostrarClick(e){
    console.log(e.target.innerText);
}

for (const topping of toppings){
    topping.addEventListener('click', mostrarClick);
}

//albahaca.addEventListener('click', mostrarClick);//escribir la función sin parentesis