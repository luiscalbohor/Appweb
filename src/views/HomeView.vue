<template>
  <div class="tienda">
    <h1>Mi Tienda de Productos</h1>

    <div class="productos">
      <div
        v-for="(producto, index) in productos.slice(0, 4)"
        :key="index"
        class="producto"
      >
        <img :src="producto.imagen" :alt="producto.nombre" />
        <h3>{{ producto.nombre }}</h3>
        <p>{{ producto.descripcion }}</p>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'HomeView',
  data() {
    return {
      productos: [
        { nombre: 'Camisa Azul', descripcion: 'Camisa de algodón suave.', imagen: '/camisa.jpg' },
        { nombre: 'Pantalón Negro', descripcion: 'Pantalón cómodo de vestir.', imagen: '/pantalon.jpg' },
        { nombre: 'Zapatos Cafés', descripcion: 'Calzado de cuero resistente.', imagen: '/zapatos.jpg' },
        { nombre: 'Chaqueta Roja', descripcion: 'Chaqueta moderna y abrigada.', imagen: '/chaqueta.jpg' }
      ]
    }
  }
}
</script>

<style scoped>
.tienda {
  text-align: center;
  padding: 20px;
}

.tienda h1 {
  font-size: 2rem;
  margin-bottom: 30px;
  color: #333;
}

/* 🔹 Contenedor de productos en una sola fila */
.productos {
  display: grid;
  grid-template-columns: repeat(4, 1fr); /* exactamente 4 columnas */
  gap: 25px;
  justify-items: center;
  align-items: stretch;
}

/* 🔹 Tarjeta de producto */
.producto {
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  width: 230px;
  padding: 15px;
  text-align: center;
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}

.producto:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 18px rgba(0, 0, 0, 0.15);
}

/* 🔹 Imagen del producto */
.producto img {
  width: 100%;
  height: 180px;
  object-fit: cover;
  border-radius: 10px;
  margin-bottom: 10px;
}

/* 🔹 Texto */
.producto h3 {
  margin: 10px 0 5px;
  font-size: 1.1rem;
  color: #222;
}

.producto p {
  color: #666;
  font-size: 0.9rem;
}
</style>
