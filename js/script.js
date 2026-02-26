/* Ciclos: Es una serie de pasos que el programa repite hasta que se alcance una condición,
existen varios tipos de ciclos*/

const generar=()=>{
    let lista = document.getElementById("lista");
    lista.innerHTML = "";
    const menu = ["Sopa", "Arroz", "Pasta", "Carne"];

    let len = menu.length;

    /*Las partes del ciclo for son:
    for(inicialización; condición; incremento){
    acción a realisar}*/

    for (let i = 0;i < len; i++) {  
        lista.innerHTML += `<li>${menu[i]}</li>`;    
        // return;
    }
}