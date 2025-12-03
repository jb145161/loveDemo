<template>
  <div class="min-h-screen pb-20">
    <div class="p-4">
      <h1 class="text-2xl font-bold text-pink-600 mb-4">互动游戏</h1>
      
      <!-- 游戏列表 -->
      <div class="space-y-4">
        <div 
          v-for="(game, index) in games" 
          :key="index"
          @click="startGame(game)"
          class="bg-white rounded-2xl shadow-md p-4 flex items-center cursor-pointer hover:shadow-lg transition"
        >
          <div class="w-12 h-12 rounded-full bg-pink-100 flex items-center justify-center">
            <el-icon class="text-pink-500 text-xl"><component :is="game.icon" /></el-icon>
          </div>
          <div class="ml-4 flex-1">
            <div class="font-medium text-gray-800">{{ game.title }}</div>
            <div class="text-sm text-gray-500 mt-1">{{ game.description }}</div>
          </div>
          <el-icon class="text-gray-400"><arrow-right /></el-icon>
        </div>
      </div>
      
      <!-- 游戏弹窗 -->
      <el-dialog
        v-model="dialogVisible"
        :title="currentGame?.title"
        width="90%"
        class="rounded-2xl overflow-hidden"
      >
        <div v-if="currentGame?.id === 'truth-or-dare'" class="text-center">
          <div class="text-lg font-medium mb-4">{{ truthOrDareQuestion }}</div>
          <div class="flex space-x-4 justify-center">
            <el-button type="primary" @click="generateTruthOrDare('真心话')">真心话</el-button>
            <el-button type="danger" @click="generateTruthOrDare('大冒险')">大冒险</el-button>
          </div>
        </div>
        
        <div v-else-if="currentGame?.id === 'quiz'" class="text-center">
          <div class="text-lg font-medium mb-4">{{ quizQuestion }}</div>
          <div class="space-y-2">
            <el-button 
              v-for="(option, index) in quizOptions" 
              :key="index"
              @click="checkQuizAnswer(index)"
              class="w-full"
              :type="selectedQuizOption === index ? (index === quizCorrectAnswer ? 'success' : 'danger') : 'default'"
            >
              {{ option }}
            </el-button>
          </div>
        </div>
        
        <div v-else-if="currentGame?.id === 'memory'" class="text-center">
          <div class="text-lg font-medium mb-4">情侣默契大考验</div>
          <div class="text-base mb-4">问题：{{ memoryQuestion }}</div>
          <div class="space-y-3">
            <el-input 
              v-model="memoryAnswer1" 
              placeholder="你的答案" 
              class="mb-2"
            />
            <el-input 
              v-model="memoryAnswer2" 
              placeholder="TA的答案" 
              class="mb-4"
            />
            <el-button type="primary" @click="checkMemoryAnswers">提交答案</el-button>
            <div v-if="memoryResult" class="mt-4 text-lg font-medium" :class="memoryResult.match ? 'text-green-500' : 'text-red-500'">
              {{ memoryResult.message }}
            </div>
          </div>
        </div>
        
        <template #footer>
          <span class="dialog-footer">
            <el-button @click="dialogVisible = false">关闭</el-button>
            <el-button 
              v-if="currentGame?.id === 'truth-or-dare'" 
              type="primary" 
              @click="generateTruthOrDare()"
            >
              下一题
            </el-button>
          </span>
        </template>
      </el-dialog>
    </div>
  </div>
</template>

<script>
import { ref } from 'vue'
import { ArrowRight, Help, ChatLineRound, Connection } from '@element-plus/icons-vue'

export default {
  name: 'Game',
  components: {
    ArrowRight,
    Help,
    ChatLineRound,
    Connection
  },
  setup() {
    // 游戏数据
    const games = ref([
      {
        id: 'truth-or-dare',
        title: '真心话大冒险',
        description: '增进彼此了解的互动游戏',
        icon: 'Help'
      },
      {
        id: 'quiz',
        title: '情侣问答',
        description: '测试你们的默契程度',
        icon: 'ChatLineRound'
      },
      {
        id: 'memory',
        title: '默契测试',
        description: '看看你们有多了解对方',
        icon: 'Connection'
      }
    ])

    // 弹窗控制
    const dialogVisible = ref(false)
    const currentGame = ref(null)

    // 真心话大冒险相关
    const truthOrDareQuestion = ref('点击按钮开始游戏')

    // 情侣问答相关
    const quizQuestion = ref('')
    const quizOptions = ref([])
    const quizCorrectAnswer = ref(-1)
    const selectedQuizOption = ref(-1)

    // 默契测试相关
    const memoryQuestion = ref('你最喜欢和我一起做什么？')
    const memoryAnswer1 = ref('')
    const memoryAnswer2 = ref('')
    const memoryResult = ref(null)

    // 真心话大冒险题目库
    const truthQuestions = [
      '你第一次见到我时的印象是什么？',
      '你觉得我最吸引你的地方是什么？',
      '你最想和我一起去哪里旅行？',
      '你最喜欢我们在一起的哪个瞬间？',
      '如果可以重新经历我们的第一次约会，你会改变什么？'
    ]

    const dareQuestions = [
      '给对方一个拥抱并说"我爱你"',
      '为对方唱一首情歌',
      '模仿对方的一个习惯动作',
      '给对方按摩5分钟',
      '为对方准备一份小惊喜'
    ]

    // 情侣问答题目库
    const quizQuestions = [
      {
        question: '我们第一次约会是在哪里？',
        options: ['咖啡厅', '公园', '电影院', '餐厅'],
        answer: 2
      },
      {
        question: '我最喜欢的颜色是什么？',
        options: ['蓝色', '粉色', '紫色', '绿色'],
        answer: 1
      },
      {
        question: '我们认识多久了？',
        options: ['半年', '一年', '两年', '三年'],
        answer: 1
      }
    ]

    // 开始游戏
    const startGame = (game) => {
      currentGame.value = game
      dialogVisible.value = true
      
      // 根据游戏类型初始化数据
      if (game.id === 'truth-or-dare') {
        truthOrDareQuestion.value = '点击按钮开始游戏'
      } else if (game.id === 'quiz') {
        const randomQuiz = quizQuestions[Math.floor(Math.random() * quizQuestions.length)]
        quizQuestion.value = randomQuiz.question
        quizOptions.value = randomQuiz.options
        quizCorrectAnswer.value = randomQuiz.answer
        selectedQuizOption.value = -1
      } else if (game.id === 'memory') {
        memoryAnswer1.value = ''
        memoryAnswer2.value = ''
        memoryResult.value = null
      }
    }

    // 生成真心话或大冒险题目
    const generateTruthOrDare = (type) => {
      if (type === '真心话') {
        const randomIndex = Math.floor(Math.random() * truthQuestions.length)
        truthOrDareQuestion.value = truthQuestions[randomIndex]
      } else if (type === '大冒险') {
        const randomIndex = Math.floor(Math.random() * dareQuestions.length)
        truthOrDareQuestion.value = dareQuestions[randomIndex]
      } else {
        // 随机选择真心话或大冒险
        const randomType = Math.random() > 0.5 ? '真心话' : '大冒险'
        generateTruthOrDare(randomType)
      }
    }

    // 检查情侣问答答案
    const checkQuizAnswer = (index) => {
      selectedQuizOption.value = index
    }

    // 检查默契测试答案
    const checkMemoryAnswers = () => {
      if (memoryAnswer1.value && memoryAnswer2.value) {
        const match = memoryAnswer1.value.toLowerCase() === memoryAnswer2.value.toLowerCase()
        memoryResult.value = {
          match,
          message: match ? '太棒了！你们真的很默契！' : '没关系，多交流才能更了解彼此哦！'
        }
      }
    }
    
    return {
      games,
      dialogVisible,
      currentGame,
      truthOrDareQuestion,
      quizQuestion,
      quizOptions,
      quizCorrectAnswer,
      selectedQuizOption,
      memoryQuestion,
      memoryAnswer1,
      memoryAnswer2,
      memoryResult,
      startGame,
      generateTruthOrDare,
      checkQuizAnswer,
      checkMemoryAnswers
    }
  }
}
</script>

<style scoped>
/* 确保样式正常 */
</style>