interface Producto {
  nombre: string;
  precio: number;
  categoria: string;
}

const productos: Producto[] = [
  { nombre: "Laptop", precio: 2500, categoria: "Electrónica" },
  { nombre: "Camisa", precio: 50, categoria: "Ropa" },
  { nombre: "Libro", precio: 30, categoria: "Educación" },
];

console.log(productos);
