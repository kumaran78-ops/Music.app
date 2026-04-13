<template>
  <div class="min-h-screen flex items-center justify-center bg-[url('https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center">
    <div class="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>
    
    <div class="relative z-10 w-full max-w-md p-8 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 shadow-2xl transition-all duration-300">
      <div class="text-center mb-8 flex flex-col items-center">
        <img src="/logo.png" alt="Logo" class="w-20 h-20 mb-4 rounded-3xl shadow-[0_0_40px_rgba(168,85,247,0.4)] border border-white/10 transform hover:scale-105 transition-all object-cover" />
        <h1 class="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600 mb-1 drop-shadow-md">
          TamilBeats
        </h1>
        <p class="text-sm text-gray-300 font-medium tracking-wide">Premium South Indian Music</p>
      </div>

      <!-- MAIN AUTH METHOD: EMAIL -->
      <div v-if="authMethod === 'email'" class="animate-fade-in">
        <div class="flex border-b border-gray-600 mb-6">
          <button @click="toggleMode(true)" :class="['flex-1 pb-3 text-sm font-semibold transition-colors', isLogin ? 'text-purple-400 border-b-2 border-purple-400' : 'text-gray-400 hover:text-gray-200']">LOG IN</button>
          <button @click="toggleMode(false)" :class="['flex-1 pb-3 text-sm font-semibold transition-colors', !isLogin ? 'text-purple-400 border-b-2 border-purple-400' : 'text-gray-400 hover:text-gray-200']">SIGN UP</button>
        </div>

        <form @submit.prevent="handleSubmit" class="flex flex-col gap-4">
          <div v-if="!isLogin" class="animate-fade-in">
            <label class="block text-xs font-bold text-gray-400 mb-1.5 uppercase tracking-wide">Name</label>
            <input v-model="name" type="text" class="w-full bg-black/30 border border-gray-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500 transition-colors placeholder-gray-500" placeholder="A. R. Rahman" />
          </div>
          
          <div>
            <label class="block text-xs font-bold text-gray-400 mb-1.5 uppercase tracking-wide">Email</label>
            <input v-model="email" type="email" class="w-full bg-black/30 border border-gray-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500 transition-colors placeholder-gray-500" placeholder="you@example.com" required />
          </div>
          
          <div>
            <label class="block text-xs font-bold text-gray-400 mb-1.5 uppercase tracking-wide">Password</label>
            <div class="relative">
              <input v-model="password" :type="showPassword ? 'text' : 'password'" class="w-full bg-black/30 border border-gray-600 rounded-lg px-4 py-3 pr-12 text-white focus:outline-none focus:border-purple-500 transition-colors placeholder-gray-500" placeholder="••••••••" required />
              <button type="button" @click="showPassword = !showPassword" class="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400 hover:text-white transition-colors">
                <Eye v-if="!showPassword" class="w-5 h-5" />
                <EyeOff v-else class="w-5 h-5" />
              </button>
            </div>
            
            <div v-if="!isLogin && password.length > 0" class="mt-2 animate-fade-in">
              <div class="flex gap-1 h-1 w-full bg-gray-700 rounded-full overflow-hidden">
                <div class="h-full transition-all duration-300" :class="passwordStrengthColor" :style="{ width: '33.3%' }"></div>
                <div class="h-full transition-all duration-300" :class="passwordStrengthScore >= 2 ? passwordStrengthColor : 'bg-transparent'" :style="{ width: '33.3%' }"></div>
                <div class="h-full transition-all duration-300" :class="passwordStrengthScore >= 3 ? passwordStrengthColor : 'bg-transparent'" :style="{ width: '33.3%' }"></div>
              </div>
              <p class="text-[10px] mt-1 text-right" :class="passwordStrengthTextColor">{{ passwordStrengthLabel }}</p>
            </div>

            <div v-if="isLogin" class="flex items-center justify-between mt-3 animate-fade-in">
              <label class="flex items-center gap-2 cursor-pointer group">
                <div class="relative flex items-center justify-center w-4 h-4 border border-gray-500 rounded bg-black/30 group-hover:border-purple-400 transition-colors">
                  <input type="checkbox" v-model="rememberMe" class="appearance-none absolute inset-0 w-full h-full cursor-pointer opacity-0" />
                  <Check v-if="rememberMe" class="w-3 h-3 text-purple-400 pointer-events-none" />
                </div>
                <span class="text-xs font-semibold text-gray-400 group-hover:text-gray-300 transition-colors">Remember me</span>
              </label>
              <button type="button" @click="handleForgot" class="text-xs text-purple-400 hover:text-pink-400 font-bold transition-colors">Forgot Password?</button>
            </div>
          </div>
          
          <button type="submit" class="mt-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-bold py-3 px-4 rounded-lg shadow-lg hover:shadow-purple-500/30 transition-all transform hover:-translate-y-1 active:scale-95 disabled:opacity-50 disabled:hover:translate-y-0" :disabled="isLoading">
            <span v-if="isLoading">Processing...</span>
            <span v-else>{{ isLogin ? 'Sign In to TamilBeats' : 'Create Account' }}</span>
          </button>
        </form>

        <div class="mt-6 flex items-center justify-center space-x-4">
          <div class="flex-1 h-px bg-gray-600"></div>
          <span class="text-xs font-bold text-gray-400 uppercase tracking-widest">Or continue with</span>
          <div class="flex-1 h-px bg-gray-600"></div>
        </div>

        <div class="mt-6 flex flex-col gap-3">
          <button @click="authMethod = 'phone'; error = ''; successMsg = ''" type="button" class="flex items-center justify-center gap-3 bg-white/5 hover:bg-white/10 border border-emerald-500/30 hover:border-emerald-500/60 py-3 px-4 rounded-lg transition-colors text-sm font-semibold text-white w-full shadow-lg">
            <Phone class="w-5 h-5 text-emerald-400" />
            Continue with Mobile Number
          </button>
          <button @click="handleGoogleLogin" type="button" :disabled="isLoading" class="flex items-center justify-center gap-3 bg-white/5 hover:bg-white/10 border border-rose-500/30 hover:border-rose-500/60 py-3 px-4 rounded-lg transition-colors text-sm font-semibold text-white w-full shadow-lg disabled:opacity-50">
            <Chrome class="w-5 h-5 text-rose-400" />
            {{ isLoading ? 'Connecting...' : 'Continue with Google Account' }}
          </button>
        </div>
      </div>

      <!-- AUTH METHOD: PHONE LOGIN -->
      <div v-else-if="authMethod === 'phone'" class="animate-fade-in flex flex-col h-full">
        <button @click="authMethod = 'email'; error = ''; successMsg = ''; otpSent = false" class="text-gray-400 hover:text-white transition-colors flex items-center gap-2 mb-6 text-sm font-semibold">
          <ArrowLeft class="w-4 h-4" /> Back to Email Login
        </button>
        
        <h2 class="text-xl font-bold text-white mb-2">Login with Mobile</h2>
        <p class="text-sm text-gray-400 mb-6">We will send you to a one-time password to this mobile number.</p>

        <form @submit.prevent="handlePhoneSubmit" class="flex flex-col gap-5">
          <div v-if="!otpSent">
            <label class="block text-xs font-bold text-gray-400 mb-2 uppercase tracking-wide">Mobile Number</label>
            <div class="flex">
              <span class="inline-flex items-center px-4 text-sm text-gray-300 bg-black/40 border border-r-0 border-gray-600 rounded-l-lg">
                +91
              </span>
              <input v-model="phoneNumber" type="tel" class="w-full bg-black/30 border border-gray-600 rounded-r-lg px-4 py-3 text-white focus:outline-none focus:border-emerald-500 transition-colors placeholder-gray-500" placeholder="98765 43210" required :disabled="isLoading" />
            </div>
          </div>

          <div v-if="otpSent" class="animate-fade-in">
            <label class="block text-xs font-bold text-gray-400 mb-2 uppercase tracking-wide">Enter 6-Digit OTP</label>
            <div class="relative">
              <Smartphone class="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
              <input v-model="otpNum" type="text" maxlength="6" class="w-full bg-black/30 border border-gray-600 rounded-lg pl-10 pr-4 py-3 text-white focus:outline-none focus:border-emerald-500 transition-colors tracking-widest text-center text-lg font-bold" placeholder="------" required :disabled="isLoading" />
            </div>
            <p class="text-xs text-gray-400 mt-3 text-center">Simulated Mode: Any 6 digits will work!</p>
          </div>

          <button type="submit" class="mt-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold py-3 px-4 rounded-lg shadow-lg hover:shadow-emerald-500/30 transition-all transform hover:-translate-y-1 active:scale-95 disabled:opacity-50" :disabled="isLoading || (!otpSent && phoneNumber.length < 10) || (otpSent && otpNum.length < 6)">
            <span v-if="isLoading">Processing...</span>
            <span v-else>{{ otpSent ? 'Verify OTP & Login' : 'Send OTP' }}</span>
          </button>
        </form>
      </div>
      
      <!-- Error & Success Messages -->
      <p v-if="error" class="mt-6 text-red-400 text-sm text-center bg-red-900/40 py-3 rounded-lg border border-red-500/30 animate-fade-in flex items-center justify-center gap-2">
        <AlertCircle class="w-4 h-4" /> {{ error }}
      </p>
      <p v-if="successMsg" class="mt-6 text-green-400 text-sm text-center bg-green-900/40 py-3 rounded-lg border border-green-500/30 animate-fade-in flex items-center justify-center gap-2">
        <CheckCircle2 class="w-4 h-4" /> {{ successMsg }}
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import axios from 'axios'
import { useAuthStore } from '../stores/authStore'
import { Eye, EyeOff, Check, Chrome, Phone, AlertCircle, CheckCircle2, ArrowLeft, Smartphone } from 'lucide-vue-next'

// State Navigation
const authMethod = ref('email') // 'email' | 'phone'

// Regular Auth State
const isLogin = ref(true)
const email = ref('')
const password = ref('')
const name = ref('')

// Phone Auth State
const phoneNumber = ref('')
const otpNum = ref('')
const otpSent = ref(false)

// Global Shared State
const error = ref('')
const successMsg = ref('')
const showPassword = ref(false)
const rememberMe = ref(true)
const isLoading = ref(false)

const router = useRouter()
const authStore = useAuthStore()

// Common Actions
const toggleMode = (loginMode) => {
  isLogin.value = loginMode
  error.value = ''
  successMsg.value = ''
  password.value = ''
}

// Password Strength
const passwordStrengthScore = computed(() => {
  if (!password.value) return 0
  let score = 0
  if (password.value.length >= 6) score += 1
  if (password.value.match(/[A-Z]/) && password.value.match(/[0-9]/)) score += 1
  if (password.value.length >= 10 && password.value.match(/[^A-Za-z0-9]/)) score += 1
  return score
})

const passwordStrengthColor = computed(() => {
  switch(passwordStrengthScore.value) {
    case 1: return 'bg-red-500'
    case 2: return 'bg-yellow-500'
    case 3: return 'bg-green-500'
    default: return 'bg-transparent'
  }
})

const passwordStrengthTextColor = computed(() => {
  switch(passwordStrengthScore.value) {
    case 1: return 'text-red-400'
    case 2: return 'text-yellow-400'
    case 3: return 'text-green-400'
    default: return 'text-transparent'
  }
})

const passwordStrengthLabel = computed(() => {
  switch(passwordStrengthScore.value) {
    case 1: return 'Weak'
    case 2: return 'Good'
    case 3: return 'Strong'
    default: return ''
  }
})

// Submission Handlers
const handleSubmit = async () => {
  error.value = ''
  successMsg.value = ''
  
  if (!isLogin.value && passwordStrengthScore.value < 2) {
    error.value = 'Please choose a stronger password.'
    return
  }

  isLoading.value = true
  try {
    if (isLogin.value) {
      const res = await axios.post(`${import.meta.env.VITE_API_URL || 'http://localhost:3000'}/api/auth/login`, {
        email: email.value,
        password: password.value
      })
      authStore.login(res.data.user, res.data.token, rememberMe.value)
      router.push('/')
    } else {
      const res = await axios.post(`${import.meta.env.VITE_API_URL || 'http://localhost:3000'}/api/auth/signup`, {
        name: name.value || 'User',
        email: email.value,
        password: password.value
      })
      authStore.login(res.data.user, res.data.token, rememberMe.value)
      router.push('/')
    }
  } catch (err) {
    console.error(err)
    error.value = err.response?.data?.error || 'Failed to authenticate. Please check your credentials.'
  } finally {
    isLoading.value = false
  }
}

// Phone Auth Logic
const handlePhoneSubmit = async () => {
  error.value = '';
  successMsg.value = '';
  
  if (!otpSent.value) {
    isLoading.value = true;
    try {
      const res = await axios.post(`${import.meta.env.VITE_API_URL || 'http://localhost:3000'}/api/auth/send-otp`, {
        phone: phoneNumber.value
      });
      otpSent.value = true;
      successMsg.value = res.data.message;
    } catch (err) {
      error.value = err.response?.data?.error || 'Failed to send OTP';
    } finally {
      isLoading.value = false;
    }
    return;
  }
  
  // Stage 2: OTP Verification
  isLoading.value = true;
  try {
    const res = await axios.post(`${import.meta.env.VITE_API_URL || 'http://localhost:3000'}/api/auth/verify-otp`, {
      phone: phoneNumber.value,
      otp: otpNum.value
    });
    authStore.login(res.data.user, res.data.token, true);
    router.push('/');
  } catch(err) {
      error.value = err.response?.data?.error || 'Failed to verify OTP. Please try again.';
  } finally {
    isLoading.value = false;
  }
}

// Google Auth Logic
const handleGoogleLogin = async () => {
  error.value = '';
  isLoading.value = true;
  
  // Simulating Google Auth window pop up and return dummy token
  try {
    const dummyEmail = `google${Math.floor(Math.random() * 10000)}@gmail.com`;
    const dummyPassword = `GoogleOauthSecretPass123!`;
    
    // Auto-create a fake Google account on our backend
    const res = await axios.post('http://localhost:3000/api/auth/signup', {
      name: `Google User`,
      email: dummyEmail,
      password: dummyPassword
    });
    
    authStore.login(res.data.user, res.data.token, true);
    successMsg.value = "Google Authentication successful!";
    
    setTimeout(() => {
        router.push('/');
    }, 500);
      
  } catch (err) {
    error.value = "Google Authentication service unavailable.";
  } finally {
    isLoading.value = false;
  }
}

const handleForgot = () => {
  error.value = ''
  successMsg.value = ''
  
  if (!email.value) {
    error.value = 'Please enter your email to reset your password.'
    return
  }
  // Simulate sending a reset email
  successMsg.value = `A password reset link has been sent to ${email.value}.`
}
</script>

<style scoped>
.animate-fade-in {
  animation: fadeIn 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
