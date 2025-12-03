<template>
  <div class="min-h-screen bg-pink-50" style="background-color: #fff5f7;">
    <router-view />
    <nav class="fixed bottom-0 left-0 right-0 bg-white border-t border-pink-100 flex justify-around py-3 shadow-lg">
      <router-link to="/" class="flex flex-col items-center text-pink-500" active-class="router-link-exact-active">
        <el-icon><timer /></el-icon>
        <span class="text-xs mt-1">计时</span>
      </router-link>
      <router-link to="/album" class="flex flex-col items-center text-pink-500" active-class="router-link-exact-active">
        <el-icon><picture /></el-icon>
        <span class="text-xs mt-1">相册</span>
      </router-link>
      <router-link to="/game" class="flex flex-col items-center text-pink-500" active-class="router-link-exact-active">
        <el-icon><set-up /></el-icon>
        <span class="text-xs mt-1">游戏</span>
      </router-link>
      <router-link to="/diary" class="flex flex-col items-center text-pink-500" active-class="router-link-exact-active">
        <el-icon><edit /></el-icon>
        <span class="text-xs mt-1">日记</span>
      </router-link>
      <router-link to="/settings" class="flex flex-col items-center text-pink-500" active-class="router-link-exact-active">
        <el-icon><setting /></el-icon>
        <span class="text-xs mt-1">设置</span>
      </router-link>
    </nav>
  </div>
</template>

<script>
import { Timer, Picture, SetUp, Edit, Setting } from '@element-plus/icons-vue'
import { RouterView, RouterLink } from 'vue-router'

export default {
  name: 'App',
  components: {
    Timer,
    Picture,
    SetUp,
    Edit,
    Setting,
    RouterView,
    RouterLink
  }
}
</script>

<style>
.router-link-exact-active {
  color: #ec4899 !important;
}
</style>