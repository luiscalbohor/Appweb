<template>
  <div class="card">
    <img :src="producto.imagen" :alt="producto.nombre" />
    <h3>{{ producto.nombre }}</h3>
    <p class="descripcion">{{ producto.descripcion }}</p>
    <p class="precio">{{ formatCurrency(producto.precio) }}</p>
  </div>
</template>

<script setup>
defineProps({
  producto: Object,
})

function formatCurrency(value) {
  return new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' }).format(value)
}
</script>

<style scoped>
.card {
  background: white;
  border-radius: 12px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
  padding: 20px;
  text-align: center;
  transition:
    transform 0.25s ease,
    box-shadow 0.25s ease;
}
.card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
}
.card img {
  width: 100%;
  height: 180px;
  object-fit: cover;
  border-radius: 10px;
}
h3 {
  margin: 15px 0 5px;
  color: #222;
}
.descripcion {
  color: #555;
  font-size: 0.9rem;
  margin-bottom: 10px;
}
.precio {
  font-weight: bold;
  color: #0078d4;
  font-size: 1.1rem;
}
</style>
