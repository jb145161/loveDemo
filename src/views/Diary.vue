<template>
  <div class="min-h-screen pb-20">
    <div class="p-4">
      <div class="flex justify-between items-center mb-4">
        <h1 class="text-2xl font-bold text-pink-600">情感日记</h1>
        <el-button 
          type="primary" 
          @click="openDiaryEditor"
          class="bg-pink-500 border-pink-500 hover:bg-pink-600 hover:border-pink-600"
        >
          <el-icon><plus /></el-icon>
          写日记
        </el-button>
      </div>
      
      <!-- 日记列表 -->
      <div class="space-y-4">
        <div 
          v-for="(diary, index) in diaries" 
          :key="index"
          @click="viewDiary(diary)"
          class="bg-white rounded-2xl shadow-md p-4 cursor-pointer hover:shadow-lg transition"
        >
          <div class="flex justify-between items-start">
            <div>
              <div class="font-medium text-gray-800">{{ diary.title }}</div>
              <div class="text-sm text-gray-500 mt-1">{{ formatDate(diary.date) }}</div>
            </div>
            <div class="text-pink-500 text-sm font-medium">{{ diary.mood }}</div>
          </div>
          <div class="mt-3 text-gray-600 line-clamp-2 text-sm">
            {{ diary.content }}
          </div>
          <div v-if="diary.image" class="mt-3 w-16 h-16 rounded-lg overflow-hidden bg-pink-100">
            <img :src="diary.image" :alt="diary.title" class="w-full h-full object-cover">
          </div>
        </div>
        
        <!-- 空状态 -->
        <div 
          v-if="diaries.length === 0" 
          class="text-center py-12 text-gray-500"
        >
          <el-icon class="text-4xl mb-2"><edit /></el-icon>
          <p>暂无日记，快来记录你们的美好时光吧</p>
        </div>
      </div>
      
      <!-- 日记编辑弹窗 -->
      <el-dialog
        v-model="editorVisible"
        title="写日记"
        width="90%"
        class="rounded-2xl overflow-hidden"
      >
        <div class="space-y-4">
          <el-input 
            v-model="currentDiary.title" 
            placeholder="日记标题" 
            class="mb-2"
          />
          
          <div class="flex space-x-2">
            <el-date-picker
              v-model="currentDiary.date"
              type="date"
              placeholder="选择日期"
              class="flex-1"
            />
            
            <el-select v-model="currentDiary.mood" placeholder="心情">
              <el-option label="😊 开心" value="开心" />
              <el-option label="🥰 甜蜜" value="甜蜜" />
              <el-option label="😌 平静" value="平静" />
              <el-option label="😍 幸福" value="幸福" />
              <el-option label="😢 伤心" value="伤心" />
              <el-option label="😠 生气" value="生气" />
            </el-select>
          </div>
          
          <el-input
            v-model="currentDiary.content"
            type="textarea"
            :rows="6"
            placeholder="记录今天的美好时光..."
          />
          
          <div>
            <el-upload
              action="#"
              list-type="picture-card"
              :auto-upload="false"
              :on-change="handleImageChange"
              :file-list="imageFileList"
              :limit="1"
            >
              <el-icon><plus /></el-icon>
              <div class="el-upload__text">添加图片</div>
            </el-upload>
          </div>
          
          <div class="flex justify-end space-x-2 pt-4">
            <el-button @click="editorVisible = false">取消</el-button>
            <el-button 
              type="primary" 
              @click="saveDiary"
              class="bg-pink-500 border-pink-500 hover:bg-pink-600 hover:border-pink-600"
            >
              保存
            </el-button>
          </div>
        </div>
      </el-dialog>
      
      <!-- 日记查看弹窗 -->
      <el-dialog
        v-model="viewerVisible"
        :title="viewingDiary.title"
        width="90%"
        class="rounded-2xl overflow-hidden"
      >
        <div class="space-y-4">
          <div class="flex justify-between items-center text-sm text-gray-500">
            <div>{{ formatDate(viewingDiary.date) }}</div>
            <div class="text-pink-500 font-medium">{{ viewingDiary.mood }}</div>
          </div>
          
          <div class="text-gray-700 whitespace-pre-line">
            {{ viewingDiary.content }}
          </div>
          
          <div v-if="viewingDiary.image" class="mt-4 rounded-lg overflow-hidden bg-pink-100">
            <img :src="viewingDiary.image" :alt="viewingDiary.title" class="w-full h-auto">
          </div>
        </div>
      </el-dialog>
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue'
import { Plus, Edit } from '@element-plus/icons-vue'

export default {
  name: 'Diary',
  components: {
    Plus,
    Edit
  },
  setup() {
    // 日记数据
    const diaries = ref([
      {
        id: 1,
        title: '第一次约会',
        date: '2023-01-15',
        mood: '甜蜜',
        content: '今天我们第一次正式约会，一起去看了电影，还吃了超级好吃的火锅。你的笑容真的好美，让我心动不已。',
        image: 'https://www.weavefox.cn/api/bolt/unsplash_image?keyword=first,date&width=400&height=300&random=first_date_400_300'
      },
      {
        id: 2,
        title: '海边旅行',
        date: '2023-05-20',
        mood: '开心',
        content: '这次海边旅行真是太棒了！我们一起看日出，捡贝壳，在沙滩上留下足迹。海风吹过你的头发，那一刻我觉得自己是世界上最幸福的人。',
        image: 'https://www.weavefox.cn/api/bolt/unsplash_image?keyword=beach,travel&width=400&height=300&random=beach_travel_400_300'
      }
    ])

    // 编辑器相关
    const editorVisible = ref(false)
    const currentDiary = ref({
      id: null,
      title: '',
      date: new Date(),
      mood: '开心',
      content: '',
      image: ''
    })

    const imageFileList = ref([])

    // 查看器相关
    const viewerVisible = ref(false)
    const viewingDiary = ref({
      id: null,
      title: '',
      date: '',
      mood: '',
      content: '',
      image: ''
    })

    // 打开日记编辑器
    const openDiaryEditor = () => {
      currentDiary.value = {
        id: null,
        title: '',
        date: new Date(),
        mood: '开心',
        content: '',
        image: ''
      }
      imageFileList.value = []
      editorVisible.value = true
    }

    // 查看日记
    const viewDiary = (diary) => {
      viewingDiary.value = { ...diary }
      viewerVisible.value = true
    }

    // 保存日记
    const saveDiary = () => {
      if (currentDiary.value.title && currentDiary.value.content) {
        if (currentDiary.value.id) {
          // 更新现有日记
          const index = diaries.value.findIndex(d => d.id === currentDiary.value.id)
          if (index !== -1) {
            diaries.value[index] = { ...currentDiary.value }
          }
        } else {
          // 添加新日记
          currentDiary.value.id = Date.now()
          diaries.value.unshift({ ...currentDiary.value })
        }
        editorVisible.value = false
      }
    }

    // 处理图片上传
    const handleImageChange = (file, fileList) => {
      // 模拟图片上传成功
      if (fileList.length > 0) {
        currentDiary.value.image = 'https://www.weavefox.cn/api/bolt/unsplash_image?keyword=diary,image&width=400&height=300&random=diary_image_400_300'
      }
    }

    // 格式化日期
    const formatDate = (dateString) => {
      const date = new Date(dateString)
      return date.toLocaleDateString('zh-CN', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      })
    }

    onMounted(() => {
      // 初始化数据
    })
    
    return {
      diaries,
      editorVisible,
      currentDiary,
      imageFileList,
      viewerVisible,
      viewingDiary,
      openDiaryEditor,
      viewDiary,
      saveDiary,
      handleImageChange,
      formatDate
    }
  }
}
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>