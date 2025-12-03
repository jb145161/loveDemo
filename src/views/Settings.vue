<template>
  <div class="min-h-screen pb-20">
    <div class="p-4">
      <h1 class="text-2xl font-bold text-pink-600 mb-6">设置中心</h1>
      
      <!-- 设置项 -->
      <div class="space-y-4">
        <!-- 恋爱计时设置 -->
        <div class="bg-white rounded-2xl shadow-md p-4">
          <div class="flex justify-between items-center">
            <div>
              <div class="font-medium text-gray-800">恋爱计时器</div>
              <div class="text-sm text-gray-500 mt-1">设置恋爱开始日期</div>
            </div>
            <el-button 
              @click="openDatePicker"
              type="primary" 
              link
              class="text-pink-500"
            >
              {{ formatDate(loveStartDate) }}
            </el-button>
          </div>
        </div>
        
        <!-- 纪念日提醒 -->
        <div class="bg-white rounded-2xl shadow-md p-4">
          <div class="flex justify-between items-center mb-3">
            <div class="font-medium text-gray-800">纪念日提醒</div>
            <el-button 
              @click="openAnniversaryEditor"
              type="primary" 
              link
              class="text-pink-500"
            >
              <el-icon><plus /></el-icon>
            </el-button>
          </div>
          
          <div v-if="anniversaries.length > 0" class="space-y-3">
            <div 
              v-for="(item, index) in anniversaries" 
              :key="index"
              class="flex justify-between items-center py-2 border-b border-pink-50"
            >
              <div>
                <div class="font-medium">{{ item.title }}</div>
                <div class="text-sm text-gray-500">{{ formatDate(item.date) }}</div>
              </div>
              <div class="flex space-x-2">
                <el-switch v-model="item.enabled" />
                <el-button 
                  @click="editAnniversary(index)" 
                  type="primary" 
                  link
                  class="text-pink-500"
                >
                  <el-icon><edit /></el-icon>
                </el-button>
                <el-button 
                  @click="deleteAnniversary(index)" 
                  type="danger" 
                  link
                >
                  <el-icon><delete /></el-icon>
                </el-button>
              </div>
            </div>
          </div>
          
          <div v-else class="text-center py-4 text-gray-500 text-sm">
            暂无纪念日，点击上方按钮添加
          </div>
        </div>
        
        <!-- 数据管理 -->
        <div class="bg-white rounded-2xl shadow-md p-4">
          <div class="font-medium text-gray-800 mb-3">数据管理</div>
          
          <div class="space-y-3">
            <div class="flex justify-between items-center py-2">
              <div class="text-gray-700">导出数据</div>
              <el-button 
                @click="exportData"
                type="primary" 
                link
                class="text-pink-500"
              >
                导出
              </el-button>
            </div>
            
            <div class="flex justify-between items-center py-2">
              <div class="text-gray-700">导入数据</div>
              <el-button 
                @click="importData"
                type="primary" 
                link
                class="text-pink-500"
              >
                导入
              </el-button>
            </div>
            
            <div class="flex justify-between items-center py-2">
              <div class="text-gray-700">清空数据</div>
              <el-button 
                @click="clearData"
                type="danger" 
                link
                class="text-red-500"
              >
                清空
              </el-button>
            </div>
          </div>
        </div>
        
        <!-- 关于 -->
        <div class="bg-white rounded-2xl shadow-md p-4">
          <div class="font-medium text-gray-800 mb-2">关于恋爱小助手</div>
          <div class="text-sm text-gray-500">版本 1.0.0</div>
          <div class="text-sm text-gray-500 mt-1">记录美好时光，珍藏甜蜜回忆</div>
        </div>
      </div>
      
      <!-- 日期选择器弹窗 -->
      <el-dialog
        v-model="datePickerVisible"
        title="选择恋爱开始日期"
        width="90%"
        class="rounded-2xl overflow-hidden"
      >
        <el-date-picker
          v-model="tempLoveStartDate"
          type="date"
          placeholder="选择日期"
          class="w-full"
        />
        <div class="flex justify-end space-x-2 mt-6">
          <el-button @click="datePickerVisible = false">取消</el-button>
          <el-button 
            type="primary" 
            @click="saveLoveStartDate"
            class="bg-pink-500 border-pink-500 hover:bg-pink-600 hover:border-pink-600"
          >
            确定
          </el-button>
        </div>
      </el-dialog>
      
      <!-- 纪念日编辑弹窗 -->
      <el-dialog
        v-model="anniversaryEditorVisible"
        :title="editingAnniversaryIndex === -1 ? '添加纪念日' : '编辑纪念日'"
        width="90%"
        class="rounded-2xl overflow-hidden"
      >
        <div class="space-y-4">
          <el-input 
            v-model="currentAnniversary.title" 
            placeholder="纪念日名称"
          />
          
          <el-date-picker
            v-model="currentAnniversary.date"
            type="date"
            placeholder="选择日期"
            class="w-full"
          />
          
          <div class="flex justify-end space-x-2 pt-4">
            <el-button @click="anniversaryEditorVisible = false">取消</el-button>
            <el-button 
              type="primary" 
              @click="saveAnniversary"
              class="bg-pink-500 border-pink-500 hover:bg-pink-600 hover:border-pink-600"
            >
              保存
            </el-button>
          </div>
        </div>
      </el-dialog>
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue'
import { Plus, Edit, Delete } from '@element-plus/icons-vue'

export default {
  name: 'Settings',
  components: {
    Plus,
    Edit,
    Delete
  },
  setup() {
    // 恋爱开始日期
    const loveStartDate = ref('2023-01-01')
    const datePickerVisible = ref(false)
    const tempLoveStartDate = ref('')

    // 纪念日数据
    const anniversaries = ref([
      { id: 1, title: '恋爱纪念日', date: '2023-01-01', enabled: true },
      { id: 2, title: '第一次约会', date: '2023-01-15', enabled: true }
    ])
    
    const anniversaryEditorVisible = ref(false)
    const editingAnniversaryIndex = ref(-1)
    const currentAnniversary = ref({
      id: null,
      title: '',
      date: '',
      enabled: true
    })

    // 打开日期选择器
    const openDatePicker = () => {
      tempLoveStartDate.value = loveStartDate.value
      datePickerVisible.value = true
    }

    // 保存恋爱开始日期
    const saveLoveStartDate = () => {
      if (tempLoveStartDate.value) {
        loveStartDate.value = tempLoveStartDate.value
        datePickerVisible.value = false
      }
    }

    // 打开纪念日编辑器
    const openAnniversaryEditor = () => {
      editingAnniversaryIndex.value = -1
      currentAnniversary.value = {
        id: null,
        title: '',
        date: '',
        enabled: true
      }
      anniversaryEditorVisible.value = true
    }

    // 编辑纪念日
    const editAnniversary = (index) => {
      editingAnniversaryIndex.value = index
      currentAnniversary.value = { ...anniversaries.value[index] }
      anniversaryEditorVisible.value = true
    }

    // 保存纪念日
    const saveAnniversary = () => {
      if (currentAnniversary.value.title && currentAnniversary.value.date) {
        if (editingAnniversaryIndex.value === -1) {
          // 添加新纪念日
          currentAnniversary.value.id = Date.now()
          anniversaries.value.push({ ...currentAnniversary.value })
        } else {
          // 更新现有纪念日
          anniversaries.value[editingAnniversaryIndex.value] = { ...currentAnniversary.value }
        }
        anniversaryEditorVisible.value = false
      }
    }

    // 删除纪念日
    const deleteAnniversary = (index) => {
      anniversaries.value.splice(index, 1)
    }

    // 导出数据
    const exportData = () => {
      console.log('导出数据')
      // 实际项目中需要实现数据导出逻辑
    }

    // 导入数据
    const importData = () => {
      console.log('导入数据')
      // 实际项目中需要实现数据导入逻辑
    }

    // 清空数据
    const clearData = () => {
      console.log('清空数据')
      // 实际项目中需要实现数据清空逻辑
    }

    // 格式化日期
    const formatDate = (dateString) => {
      const date = new Date(dateString)
      return date.toLocaleDateString('zh-CN')
    }

    onMounted(() => {
      // 初始化数据
    })
    
    return {
      loveStartDate,
      datePickerVisible,
      tempLoveStartDate,
      anniversaries,
      anniversaryEditorVisible,
      editingAnniversaryIndex,
      currentAnniversary,
      openDatePicker,
      saveLoveStartDate,
      openAnniversaryEditor,
      editAnniversary,
      saveAnniversary,
      deleteAnniversary,
      exportData,
      importData,
      clearData,
      formatDate
    }
  }
}
</script>

<style scoped>
/* 确保样式正常 */
</style>