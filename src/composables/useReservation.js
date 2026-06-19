import { ref, onMounted } from 'vue'

export function useReservation() {
  const form = ref({
    name: '',
    phone: '',
    date: '',
    time: '',
    guests: '',
    occasion: '',
    notes: ''
  })
  const showToast = ref(false)

  function setDefaultDate() {
    const today = new Date()
    const yyyy = today.getFullYear()
    const mm = String(today.getMonth() + 1).padStart(2, '0')
    const dd = String(today.getDate()).padStart(2, '0')
    return yyyy + '-' + mm + '-' + dd
  }

  const minDate = ref('')

  onMounted(() => {
    minDate.value = setDefaultDate()
  })

  function submitForm() {
    const { name, phone, date, time, guests } = form.value
    if (!name.trim() || !phone.trim() || !date || !time || !guests) {
      alert('请填写所有必填字段')
      return false
    }

    showToast.value = true
    form.value = { name: '', phone: '', date: '', time: '', guests: '', occasion: '', notes: '' }
    setTimeout(() => {
      showToast.value = false
    }, 4000)
    return true
  }

  return {
    form,
    showToast,
    minDate,
    submitForm
  }
}
