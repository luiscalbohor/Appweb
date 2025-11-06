<template>
  <div class="app">
    <!-- 🔹 Header -->
    <header class="header">
      <h1>Bienvenido a Mi Tienda</h1>
      <p>Encuentra los mejores productos al mejor precio</p>
    </header>

    <div class="contenedor">
      <!-- 🔹 Filtro lateral -->
      <aside class="filtros">
        <h2>Buscar</h2>
        <input v-model="busqueda" type="text" placeholder="Buscar por nombre..." />

        <h2>Filtrar por precio</h2>

        <div class="rango">
          <label for="minPrecioInput">Desde: </label>
          <input id="minPrecioInput" v-model.number="minPrecio" type="number" min="0" />

          <label for="maxPrecioInput">Hasta: </label>
          <input id="maxPrecioInput" v-model.number="maxPrecio" type="number" min="0" />
        </div>

        <!-- 🔘 Botón de limpiar -->
        <button class="btn-limpiar" @click="limpiarFiltros">Limpiar filtros</button>
      </aside>

      <!-- 🔹 Productos -->
      <section class="productos">
        <ProductCard
          v-for="(producto, index) in productosFiltrados"
          :key="index"
          :producto="producto"
        />

        <p v-if="productosFiltrados.length === 0" class="no-resultados">
          No se encontraron productos.
        </p>
      </section>
    </div>

    <!-- 🔹 Footer -->
    <footer class="footer">
      <p>© 2025 Mi Tienda. Todos los derechos reservados.</p>
    </footer>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import ProductCard from './components/ProductCard.vue'

const busqueda = ref('')
const minPrecio = ref(0)
const maxPrecio = ref(0)



function limpiarFiltros() {
  busqueda.value = ''
  minPrecio.value = 0
  maxPrecio.value = 0
}

const productos = [
  {
    nombre: 'Camisa Azul',
    descripcion: 'Camisa de algodón suave.',
    precio: 25.99,
    imagen: '/camisa.jpg',
  },
  {
    nombre: 'Pantalón Negro',
    descripcion: 'Pantalón cómodo de vestir.',
    precio: 39.99,
    imagen: '/pantalon.jpg',
  },
  {
    nombre: 'Zapatos Cafés',
    descripcion: 'Calzado de cuero resistente.',
    precio: 59.99,
    imagen: '/zapatos.jpg',
  },
  {
    nombre: 'Chaqueta Roja',
    descripcion: 'Chaqueta moderna y abrigada.',
    precio: 49.99,
    imagen: '/chaqueta.jpg',
  },

  // 🔹 Segunda fila
  {
    nombre: 'Camiseta Blanca',
    descripcion: 'Básica, fresca y ligera.',
    precio: 19.99,
    imagen: '/camiseta.jpg',
  },
  {
    nombre: 'Gorra Negra',
    descripcion: 'Gorra ajustable de algodón.',
    precio: 15.99,
    imagen: '/gorra.jpg',
  },
  {
    nombre: 'Sudadera Gris',
    descripcion: 'Ideal para días fríos.',
    precio: 34.99,
    imagen: '/sudadera.jpg',
  },
  {
    nombre: 'Jeans Azul',
    descripcion: 'Jeans clásicos corte regular.',
    precio: 44.99,
    imagen: '/jeans.jpg',
  },
]

// puted: aplica filtros combinados (nombre + precio)
const productosFiltrados = computed(() => {
  return productos.filter((p) => {
    const coincideNombre = p.nombre.toLowerCase().includes(busqueda.value.toLowerCase())
    const dentroDePrecio =
      (minPrecio.value === 0 || p.precio >= minPrecio.value) &&
      (maxPrecio.value === 0 || p.precio <= maxPrecio.value)

    return coincideNombre && dentroDePrecio
  })
})
</script>

<style scoped>
.app {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background: #f9f9f9;
}

.header {
  background: #112661;
  color: white;
  text-align: center;
  padding: 40px 20px;
}

.contenedor {
  display: flex;
  align-items: flex-start;
  justify-content: flex-start;
  gap: 30px;
  width: 100%;
  margin: 0;
  padding: 0;
}

/* 🔹 Filtros laterales */

.filtros {
  width: 250px;
  background: white;
  border-radius: 0 12px 12px 0;
  box-shadow: 2px 4px 15px rgba(0, 0, 0, 0.08);
  padding: 25px 20px;
  height: 100vh;
  margin: 0;
  position: sticky;
  top: 0;
  left: 0;
}

.filtros h2 {
  margin: 10px 0 8px;
  color: #0078d4;
  font-size: 18px;
  font-weight: bold;
  border-bottom: 2px solid #0078d4;
  padding-bottom: 4px;
}

.filtros input[type='text'],
.filtros input[type='number'] {
  width: 35%; /* 🔹 reduce el largo al 85% del panel */
  padding: 8px;
  border: 1px solid #ccc;
  border-radius: 6px;
  margin-bottom: 15px;
  font-size: 14px;
  transition:
    border-color 0.3s ease,
    box-shadow 0.3s ease;
  margin-left: 5px; /* 🔹 pequeño espacio a la izquierda */
}

.filtros input[type='text']:focus,
.filtros input[type='number']:focus {
  border-color: #0078d4;
  box-shadow: 0 0 5px rgba(0, 120, 212, 0.3);
  outline: none;
}

.rango label {
  display: block;
  margin-bottom: 5px;
  font-size: 14px;
}

.productos {
  flex: 1;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  padding: 40px;
  max-width: 1200px;
  margin: 0 auto;
}

.no-resultados {
  grid-column: 1 / -1;
  text-align: center;
  color: #888;
}

.footer {
  background: #0078d4;
  color: white;
  text-align: center;
  padding: 20px;
  margin-top: auto;
}

/* 🔘 Botón limpiar */
.btn-limpiar {
  width: 100%;
  background: #f44336; /* rojo */
  color: white;
  border: none;
  padding: 10px;
  border-radius: 6px;
  cursor: pointer;
  font-weight: bold;
  transition: background 0.3s ease;
}

.btn-limpiar:hover {
  background: #d32f2f; /* tono rojo más oscuro al pasar el mouse */
}
</style>
