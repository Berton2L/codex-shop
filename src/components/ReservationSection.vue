<template>
  <section class="section reservation" id="reservation">
    <div class="container">
      <div class="reservation-card">
        <div class="reservation-content">
          <div class="section-header">
            <span class="section-tag">预订席位</span>
            <h2>期待您的到来</h2>
            <div class="divider">
              <span class="divider-leaf">🍉</span>
            </div>
          </div>
          <div class="reservation-info">
            <div class="reservation-info-item">
              <span class="ri-icon">📍</span>
              <div>
                <h4>地址</h4>
                <p>杭州市西湖区龙井路 88 号 · 山肴餐厅</p>
              </div>
            </div>
            <div class="reservation-info-item">
              <span class="ri-icon">📓</span>
              <div>
                <h4>电话</h4>
                <p><a href="tel:0571-8888-6666">0571-8888-6666</a></p>
              </div>
            </div>
            <div class="reservation-info-item">
              <span class="ri-icon">🁲</span>
              <div>
                <h4>营业时间</h4>
                <p>午餐 11:30 - 14:00<br>晚餐 17:30 - 22:00</p>
              </div>
            </div>
            <div class="reservation-info-item">
              <span class="ri-icon">🆙</span>
              <div>
                <h4>停车</h4>
                <p>门前设有免费停车场</p>
              </div>
            </div>
          </div>
          <form class="reservation-form" @submit.prevent="handleSubmit">
            <div class="form-row">
              <div class="form-group">
                <label for="name">姓名</label>
                <input type="text" id="name" required v-model="form.name" placeholder="您的姓名">
              </div>
              <div class="form-group">
                <label for="phone">电话</label>
                <input type="tel" id="phone" required v-model="form.phone" placeholder="手机号码">
              </div>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label for="date">日期</label>
                <input type="date" id="date" required v-model="form.date" :min="minDate">
              </div>
              <div class="form-group">
                <label for="time">时间</label>
                <select id="time" required v-model="form.time">
                  <option value="">请选择时间</option>
                  <option value="11:30">午餐 11:30</option>
                  <option value="12:00">午餐 12:00</option>
                  <option value="12:30">午餐 12:30</option>
                  <option value="17:30">晚餐 17:30</option>
                  <option value="18:00">晚餐 18:00</option>
                  <option value="18:30">晚餐 18:30</option>
                  <option value="19:00">晚餐 19:00</option>
                  <option value="19:30">晚餐 19:30</option>
                </select>
              </div>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label for="guests">人数</label>
                <select id="guests" required v-model="form.guests">
                  <option value="">请选择人数</option>
                  <option v-for="n in 10" :key="n" :value="n">{{ n }} 位</option>
                </select>
              </div>
              <div class="form-group">
                <label for="occasion">特殊场合</label>
                <select id="occasion" v-model="form.occasion">
                  <option value="">无</option>
                  <option value="birthday">生日</option>
                  <option value="anniversary">纪念日</option>
                  <option value="business">商务宴请</option>
                  <option value="other">其他</option>
                </select>
              </div>
            </div>
            <div class="form-group">
              <label for="notes">特殊要求</label>
              <textarea id="notes" rows="2" v-model="form.notes" placeholder="如有忌口或特别需求，请告知我们"></textarea>
            </div>
            <button type="submit" class="btn btn-primary btn-full">确认预订</button>
          </form>
        </div>
      </div>
    </div>
    <div class="reservation-toast" :class="{ show: showToast }">
      <span>✓</span>
      <span>预订已提交，我们将尽快与您确认</span>
    </div>
  </section>
</template>

<script setup>
import { useReservation } from '../composables/useReservation'

const { form, showToast, minDate, submitForm } = useReservation()

function handleSubmit() {
  submitForm()
}
</script>
