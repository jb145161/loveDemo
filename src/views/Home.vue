<template>
  <div class="min-h-screen pb-20">
    <!-- 顶部背景 -->
    <div class="h-48 bg-gradient-to-r from-pink-400 to-pink-600 rounded-b-3xl flex items-center justify-center relative">
      <div class="text-center text-white">
        <h1 class="text-3xl font-bold">我们的恋爱时光</h1>
        <p class="mt-2 text-pink-100">记录每一个甜蜜瞬间</p>
      </div>
      <div class="absolute -bottom-8 left-1/2 transform -translate-x-1/2 w-16 h-16 rounded-full bg-white border-4 border-pink-300 overflow-hidden">
        <img src="https://www.weavefox.cn/api/bolt/unsplash_image?keyword=couple&width=200&height=200&random=couple_200_200" alt="情侣头像" class="w-full h-full object-cover">
      </div>
    </div>

    <!-- 计时器卡片 -->
    <div class="mt-12 mx-4 bg-white rounded-2xl shadow-md p-6">
      <div class="text-center">
        <h2 class="text-xl font-semibold text-pink-600">恋爱计时器</h2>
        <div class="mt-4 text-4xl font-bold text-pink-500">{{ loveDays }}<span class="text-lg">天</span></div>
        <div class="mt-2 text-gray-500">从 {{ startDate }} 开始</div>
      </div>
    </div>

    <!-- 纪念日倒计时 -->
    <div class="mt-6 mx-4 bg-white rounded-2xl shadow-md p-6">
      <h2 class="text-xl font-semibold text-pink-600 mb-4">纪念日倒计时</h2>
      <div v-if="anniversaries.length > 0" class="space-y-4">
        <div v-for="(item, index) in anniversaries" :key="index" class="flex justify-between items-center py-2 border-b border-pink-50">
          <div>
            <div class="font-medium">{{ item.title }}</div>
            <div class="text-sm text-gray-500">{{ item.date }}</div>
          </div>
          <div class="text-pink-500 font-bold">{{ item.days }}天</div>
        </div>
      </div>
      <div v-else class="text-center py-4 text-gray-500">
        暂无纪念日，快去设置吧
      </div>
    </div>

    <!-- 快捷功能 -->
    <div class="mt-6 mx-4">
      <h2 class="text-xl font-semibold text-pink-600 mb-4 px-2">快捷功能</h2>
      <div class="grid grid-cols-2 gap-4">
        <div @click="$router.push('/album')" class="bg-white rounded-2xl shadow-md p-4 flex items-center cursor-pointer hover:shadow-lg transition">
          <div class="w-10 h-10 rounded-full bg-pink-100 flex items-center justify-center">
            <el-icon class="text-pink-500 text-xl"><picture /></el-icon>
          </div>
          <div class="ml-3">
            <div class="font-medium text-gray-800">情侣相册</div>
            <div class="text-sm text-gray-500 mt-1">{{ photoCount }}张照片</div>
          </div>
        </div>
        <div @click="$router.push('/game')" class="bg-white rounded-2xl shadow-md p-4 flex items-center cursor-pointer hover:shadow-lg transition">
          <div class="w-10 h-10 rounded-full bg-pink-100 flex items-center justify-center">
            <el-icon class="text-pink-500 text-xl"><set-up /></el-icon>
          </div>
          <div class="ml-3">
            <div class="font-medium text-gray-800">互动游戏</div>
            <div class="text-sm text-gray-500 mt-1">{{ gameCount }}个游戏</div>
          </div>
        </div>
        <div @click="$router.push('/diary')" class="bg-white rounded-2xl shadow-md p-4 flex items-center cursor-pointer hover:shadow-lg transition">
          <div class="w-10 h-10 rounded-full bg-pink-100 flex items-center justify-center">
            <el-icon class="text-pink-500 text-xl"><edit /></el-icon>
          </div>
          <div class="ml-3">
            <div class="font-medium text-gray-800">情感日记</div>
            <div class="text-sm text-gray-500 mt-1">{{ diaryCount }}篇日记</div>
          </div>
        </div>
        <div @click="$router.push('/settings')" class="bg-white rounded-2xl shadow-md p-4 flex items-center cursor-pointer hover:shadow-lg transition">
          <div class="w-10 h-10 rounded-full bg-pink-100 flex items-center justify-center">
            <el-icon class="text-pink-500 text-xl"><setting /></el-icon>
          </div>
          <div class="ml-3">
            <div class="font-medium text-gray-800">设置中心</div>
            <div class="text-sm text-gray-500 mt-1">管理功能</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue'
import { Picture, SetUp, Edit, Setting } from '@element-plus/icons-vue'

export default {
  name: 'Home',
  components: {
    Picture,
    SetUp,
    Edit,
    Setting
  },
  setup() {
    // 恋爱天数计算
    const startDate = ref('2023-01-01')
    const loveDays = ref(0)

    // 纪念日数据
    const anniversaries = ref([
      { title: '恋爱纪念日', date: '2023-01-01', days: 15 },
      { title: '第一次约会', date: '2023-01-15', days: 30 },
      { title: '相识周年', date: '2022-05-20', days: 45 }
    ])

    // 统计数据
    const photoCount = ref(24)
    const gameCount = ref(3)
    const diaryCount = ref(12)

    // 计算恋爱天数
    const calculateLoveDays = () => {
      const start = new Date(startDate.value)
      const now = new Date()
      const diffTime = Math.abs(now - start)
      loveDays.value = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    }

    onMounted(() => {
      calculateLoveDays()
    })
    
    return {
      startDate,
      loveDays,
      anniversaries,
      photoCount,
      gameCount,
      diaryCount
    }
  }
}
</script>

<style scoped>
/* 添加一些额外的样式确保组件正常显示 */
</style>