const nombre = document.getElementById("nombreProyecto");
const descripcion = document.getElementById("descripcionProyecto");
const precio = document.getElementById("precioProyecto");
const img = document.getElementById("imagenProyecto");
const contenedor =document.getElementById("grid");

const template = document.createElement("template");

template.innerHTML = `
<style>

.card{
    width: 300px;
    height: 530px;
    margin: 0px 0px 50px 0px;
    background-color: rgb(243, 236, 232);
    border-radius: 12px;
    overflow: hidden;
    box-shadow: 0 4px 12px rosybrown;
    transition: transform 0.3s;
}

.card:hover{
    transform: translateY(-5px)
    ;
}

img{
    width: 100%;
    height: 50%;
    object-fit: cover;
}

.content{
    padding: 15px;
}

h2{
    font-family: Impact, Haettenschweiler, 'Arial Narrow Bold', sans-serif;
    text-align: center;
    margin: 0 0 10px;
    font-size: 35px;
    color: rgb(96, 59, 3);
}

h3{
    font-size: 21px;
    text-align: center;
    color:#5e320e;
    font-family:'Gill Sans', 'Gill Sans MT', Calibri, 'Trebuchet MS', sans-serif;
}

p{
    text-align: center;
    font-family: 'Trebuchet MS';
    color: rgb(96, 59, 3);
    font-size: 16px;
    margin-bottom: 15px;
}

button{
    font-size: 100%;
    font-family: 'Trebuchet MS';
    padding: 10px 15px;
    border: none;
    background: rgb(237, 217, 189);
    color: rgb(96, 59, 3);
    border-radius: 8px;
    cursor: pointer;
    display: block;
    margin: 0 auto;
}

button:hover{
    opacity: 0.8;
}

</style>

<article class="card">
    <img>

    <div class="content">
        <h2></h2>
        <h3></h3>
        <p></p>
        <button>AGREGAR</button>
    </div>
</article>
`;

let carrito = [];

const datosGuardados = localStorage.getItem("carrito_isaris");

if (datosGuardados != null) {
    carrito = JSON.parse(datosGuardados);
}

function abrirCarrito() {
    const ventana = document.getElementById("ventana-carrito");
    ventana.className = "carrito-visible";
}

function cerrarCarrito() {
    const ventana = document.getElementById("ventana-carrito");
    ventana.className = "carrito-oculto";
}

function agregarAlCarrito(nombreProducto, precioProducto) {
    let encontrado = false;
    for (let i = 0; i < carrito.length; i++) {
        if (carrito[i].nombre === nombreProducto) {
            carrito[i].cantidad =
                carrito[i].cantidad + 1;
            encontrado = true;
        }
    }
    if (encontrado == false) {
        const nuevoItem = {
            nombre: nombreProducto,
            precio: precioProducto,
            cantidad: 1
        };
        carrito.push(nuevoItem);
    }
    localStorage.setItem(
        "carrito_isaris",
        JSON.stringify(carrito)
    );
    dibujarCarrito();
}

function dibujarCarrito() {
    const listaHTML=document.getElementById("lista-articulos");
    const totalHTML=document.getElementById("total-precio");
    listaHTML.innerHTML = "";
    let sumaTotal = 0;
    for (let i = 0; i < carrito.length; i++) {
        const item = carrito[i];
        const subtotal = item.precio * item.cantidad;
        sumaTotal = sumaTotal + subtotal;
        const li = document.createElement("li");
        li.textContent = "x" + item.cantidad + item.nombre +" - $" +subtotal;
        listaHTML.appendChild(li);
    }
    
    totalHTML.textContent = sumaTotal;
}

function procesarPagoAsincrono() {
    if (carrito.length == 0) {
        alert("TU CARRITO ESTA VACIO!!");
        return;
    }
    const botonPagar = document.getElementById("btn-pagar");
    botonPagar.textContent = "PROCESANDO PAGO...";
    const Promesa = new Promise((resolve, reject) => {
        setTimeout(() => {
            if (carrito.length > 0) {
                resolve("PAGO EXITOSO!");
            } else {
                reject("ERROR");
            }
        }, 3000);
    });
    Promesa.then((mensaje) => {
        alert(mensaje);
        carrito = [];
        localStorage.setItem("carrito_isaris",JSON.stringify(carrito));
        dibujarCarrito();
        cerrarCarrito();
        botonPagar.textContent = "FINALIZAR PEDIDO";
    })
        .catch((error) => {
        console.error(error);
        botonPagar.textContent ="FINALIZAR PEDIDO";
    });
}
dibujarCarrito();

function abrirPanel() {
    const ventana = document.getElementById("contenedorProyectos");
    ventana.className = "panel-visible";
}

function cerrarPanel() {
    const ventana = document.getElementById("contenedorProyectos");
    ventana.className = "panel-oculto";
}

function eliminarPedido() {
    localStorage.removeItem("carrito_isaris");
    carrito = [];
    dibujarCarrito();
    alert("Pedido eliminado");
}

function agregarProyectoFinal() {
    const nombreValor = nombre.value;
    const descripcionValor = descripcion.value;
    const precioValor = precio.value;
    const archivo = img.files[0];
    if (nombreValor === "" ||descripcionValor === "" ||precioValor === "" || !archivo) 
        {
        alert("Completa todos los campos");
        return;
    }
    const lector = new FileReader();
    lector.onload = function (e) {
        const nuevaCard = document.createElement("article-card");
        nuevaCard.setAttribute("img",e.target.result);
        nuevaCard.setAttribute("titulo",nombreValor);
        nuevaCard.setAttribute("descripcion",descripcionValor);
        nuevaCard.setAttribute("precio",precioValor);
        contenedor.appendChild(nuevaCard);
        nombre.value = "";
        descripcion.value = "";
        precio.value = "";
        img.value = "";
        cerrarPanel();
    };
    lector.readAsDataURL(archivo);
}

function eliminarUltimoProyecto() {
    const tarjetas = contenedor.querySelectorAll("article-card");
    if (tarjetas.length > 0) {
        tarjetas[tarjetas.length - 1].remove();
    } else {
        alert("No hay tarjetas");
    }
}

class ArticleCard extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: "open" });
        this.shadowRoot.appendChild(template.content.cloneNode(true));
    }
    connectedCallback() {
        const imagen =this.getAttribute("img");
        const titulo =this.getAttribute("titulo");
        const descripcion =this.getAttribute("descripcion");
        const precio =this.getAttribute("precio");

        this.shadowRoot.querySelector("img").src =imagen;
        this.shadowRoot.querySelector("h2").textContent =titulo;
        this.shadowRoot.querySelector("h3").textContent ="$" + precio;
        this.shadowRoot.querySelector("p").textContent =descripcion;
        this.shadowRoot.querySelector("button").addEventListener("click", () => {
                agregarAlCarrito(titulo,Number(precio));
            });
    }
}

customElements.define("article-card",ArticleCard);
