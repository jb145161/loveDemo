<template>
  <div class="min-h-screen pb-20">
    <div class="p-4">
      <h1 class="text-2xl font-bold text-pink-600 mb-4">情侣相册</h1>
      
      <!-- 上传区域 -->
      <div class="mb-6 bg-white rounded-2xl shadow-md p-4">
        <el-upload
          action="#"
          list-type="picture-card"
          :auto-upload="false"
          :on-change="handleFileChange"
          :on-remove="handleRemove"
          :file-list="fileList"
          multiple
        >
          <el-icon><plus /></el-icon>
          <div class="el-upload__text">点击上传照片</div>
        </el-upload>
      </div>
      
      <!-- 相册分类 -->
      <div class="mb-4 flex overflow-x-auto pb-2 space-x-2">
        <div 
          v-for="(category, index) in categories" 
          :key="index"
          @click="selectCategory(index)"
          :class="[
            'px-4 py-2 rounded-full whitespace-nowrap cursor-pointer',
            selectedCategory === index 
              ? 'bg-pink-500 text-white' 
              : 'bg-pink-100 text-pink-600'
          ]"
        >
          {{ category.name }} ({{ category.count }})
        </div>
      </div>
      
      <!-- 照片网格 -->
      <div class="grid grid-cols-3 gap-2">
        <div 
          v-for="(photo, index) in displayedPhotos" 
          :key="index"
          class="aspect-square rounded-lg overflow-hidden bg-pink-100 relative group"
        >
          <img 
            :src="photo.url" 
            :alt="photo.title" 
            class="w-full h-full object-cover"
          >
          <div class="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
            <el-icon 
              @click="deletePhoto(index)" 
              class="text-white text-2xl cursor-pointer"
            >
              <delete />
            </el-icon>
          </div>
        </div>
        
        <!-- 空状态 -->
        <div 
          v-if="displayedPhotos.length === 0" 
          class="col-span-3 py-12 text-center text-gray-500"
        >
          <el-icon class="text-4xl mb-2"><picture /></el-icon>
          <p>暂无照片，快去上传吧</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue'
import { Plus, Delete, Picture } from '@element-plus/icons-vue'

export default {
  name: 'Album',
  components: {
    Plus,
    Delete,
    Picture
  },
  setup() {
    // 分类数据
    const categories = ref([
      { name: '全部', count: 24 },
      { name: '旅行', count: 8 },
      { name: '约会', count: 10 },
      { name: '日常', count: 6 }
    ])

    const selectedCategory = ref(0)

    // 照片数据
    const photos = ref([
      { url: 'https://www.weavefox.cn/api/bolt/unsplash_image?keyword=love,couple&width=300&height=300&random=love_couple_300_300', title: '甜蜜时光' },
      { url: 'https://www.weavefox.cn/api/bolt/unsplash_image?keyword=romantic,dinner&width=300&height=300&random=romantic_dinner_300_300', title: '浪漫晚餐' },
      { url: 'https://www.weavefox.cn/api/bolt/unsplash_image?keyword=beach,vacation&width=300&height=300&random=beach_vacation_300_300', title: '海边度假' },
      { url: 'https://www.weavefox.cn/api/bolt/unsplash_image?keyword=mountain,hiking&width=300&height=300&random=mountain_hiking_300_300', title: '登山之旅' },
      { url: 'https://www.weavefox.cn/api/bolt/unsplash_image?keyword=city,night&width=300&height=300&random=city_night_300_300', title: '城市夜景' },
      { url: 'https://www.weavefox.cn/api/bolt/unsplash_image?keyword=snow,winter&width=300&height=300&random=snow_winter_300_300', title: '冬日雪景' }
    ])

    const displayedPhotos = ref([...photos.value])

    // 上传相关
    const fileList = ref([])

    const handleFileChange = (file, fileList) => {
      // 模拟上传成功
      console.log('文件上传:', file)
    }

    const handleRemove = (file, fileList) => {
      // 处理文件移除
      console.log('文件移除:', file)
    }

    const selectCategory = (index) => {
      selectedCategory.value = index
      // 这里可以添加筛选逻辑
    }

    const deletePhoto = (index) => {
      displayedPhotos.value.splice(index, 1)
      // 实际项目中需要调用API删除照片
    }

    onMounted(() => {
      // 初始化数据
    })
    
    return {
      categories,
      selectedCategory,
      displayedPhotos,
      fileList,
      handleFileChange,
      handleRemove,
      selectCategory,
      deletePhoto
    }
  }
}
</script>

<style scoped>
/* 确保样式正常 */
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>