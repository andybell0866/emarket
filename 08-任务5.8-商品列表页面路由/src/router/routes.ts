import type { RouteRecordRaw } from 'vue-router'
import Home from '../pages/Home.vue'
import ProductDetail from '../pages/ProductDetail.vue'
import Category from '../pages/Category.vue'
import Cart from '../pages/Cart.vue'
import Checkout from '../pages/Checkout.vue'
import UserCenter from '../pages/UserCenter.vue'
import NewProducts from '../pages/NewProducts.vue'
import HotSales from '../pages/HotSales.vue'
import About from '../pages/About.vue'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/product/:id',
    name: 'ProductDetail',
    component: ProductDetail
  },
  {
    path: '/category/:type?',
    name: 'Category',
    component: Category
  },
  {
    path: '/cart',
    name: 'Cart',
    component: Cart
  },
  {
    path: '/checkout',
    name: 'Checkout',
    component: Checkout
  },
  {
    path: '/user',
    name: 'UserCenter',
    component: UserCenter
  },
  {
    path: '/new-products',
    name: 'NewProducts',
    component: NewProducts
  },
  {
    path: '/hot-sales',
    name: 'HotSales',
    component: HotSales
  },
  {
    path: '/about',
    name: 'About',
    component: About
  }
]

export default routes
