const productos = [
  { nombre: "Laptop", precio: 1200 },
  { nombre: "Mouse", precio: 25 },
  { nombre: "Teclado", precio: 50 },
  { nombre: "Monitor", precio: 300 },
  { nombre: "Silla Gamer", precio: 450 },
  { nombre: "Audífonos", precio: 80 },
  { nombre: "Webcam", precio: 60 },
  { nombre: "USB 128GB", precio: 30 },
  { nombre: "Impresora", precio: 200 },
  { nombre: "Tablet", precio: 500 },
];

console.log(productos);

productos.forEach(function (productos) {
  console.log(productos.nombre, productos.precio);
});

let productos_Disponibles = productos.map(function (productos) {
  return productos.nombre;
});

console.log(productos_Disponibles);

let Buscar_producto = "gpu";

if (productos_Disponibles.includes(Buscar_producto)) {
  console.log(Buscar_producto + " esta disponible");
} else {
  console.log(Buscar_producto + " no esta disponible");
}

let productosConDescuento = productos.map(function (producto) {
  return {
    nombre: producto.nombre,
    precio: producto.precio * 0.9,
  };
});

console.log(productosConDescuento);

let camping = [
  { name: "anzuelos", price: 5 },
  { name: "carnada", price: 10 },
  { name: "caña de pescar", price: 200 },
  { name: "Carpa", price: 350 },
  { name: "nylon", price: 7 },
  { name: "señuelo", price: 45 },
];

console.log(camping);

let precio_bajo = camping.filter(function (producto) {
  return producto.price <= 100;
});

console.log(precio_bajo);

let primeros_productos = camping.slice(0, 2);
console.log(primeros_productos);

camping.sort(function (a, b) {
  return a.price - b.price;
});

console.log(camping);

camping.reverse();
console.log(camping);
