<template>
  <div class="product-detail">
    <router-link to="/" class="back-link">← 返回商品列表</router-link>

    <div v-if="product" class="detail-container">
      <h1 class="product-name">{{ product.name }}</h1>
      <p class="product-description">{{ product.description }}</p>
      <p class="price">¥{{ product.price.toFixed(2) }}</p>
    </div>

    <div v-else class="no-product">
      商品不存在
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useProductStore } from '../stores/products'

const route = useRoute()
const productStore = useProductStore()

const product = ref<any>(null)

onMounted(() => {
  // 从路由参数中获取ID并转为数字
  const productId = parseInt(route.params.id as string)
  product.value = productStore.productById(productId)
})
</script>

<style scoped>
.product-detail {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 20px 40px;
}

.back-link {
  display: inline-block;
  margin-bottom: 30px;
  color: #4caf50;
  text-decoration: none;
}

.detail-container {
  background-color: white;
  padding: 30px;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.product-name {
  font-size: 28px;
  color: #333;
}

.product-description {
  color: #666;
  line-height: 1.6;
}

.price {
  font-size: 24px;
  font-weight: 700;
  color: #ff6b6b;
}

.no-product {
  text-align: center;
  padding: 60px 20px;
  font-size: 18px;
  color: #999;
}
</style>
