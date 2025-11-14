<template>
<div class="p-4">
  <h1 class="text-2xl font-bold mb-4">收支紀錄</h1>
  <!-- 表格 -->
  <table class="min-w-full bh-white shadow rounded">
    <thead class="bg-gray-100">
      <tr>
        <th class="px-4 py-2 text-left">日期</th>
        <th class="px-4 py-2 text-left">類型</th>
        <th class="px-4 py-2 text-left">類別</th>
        <th class="px-4 py-2 text-left">金額</th>
        <th class="px-4 py-2 text-left">備註</th>
      </tr>
    </thead>
    <tbody>
      <tr
        v-for="t in store.list"
        :key="t.id"
        class="border-b"
      >
      <td class="px-4 py-2">{{ t.date }}</td>
      <td class="px-4 py-2">
        <span
          :class="t.type === 'income' ? 'text-green-600' : 'text-red-600'"
        >
          {{ t.type === 'income' ? '收入' : '支出' }}
        </span>
      </td>
      <td class="px-4 py-2">{{ t.category }}</td>
      <td class="px-4 py-2">{{ t.amount }}</td>
      <td class="px-4 py-2">{{ t.note }}</td>  
    </tr>
    </tbody>
  </table>
</div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import type { Transaction } from '@/types/transaction';
import { useTransactionStore } from '@/stores/transactionStore';

const store = useTransactionStore()

const foo: Transaction = {
  id: '4',
  date: '2025-11-14',
  type: 'income',
  category: '薪資',
  amount: 999,
  note:'假的',
}

store.setAll([foo])

onMounted(() => {
  //假資料
  if (store.list.length === 0) {
    store.setAll([
      {
        id: '1',
        date: '2025-11-14',
        type: 'expense',
        category: '餐飲',
        amount: 180,
        note: '午餐'
      },
      {
        id: '2',
        date: '2025-11-14',
        type: 'income',
        category: '薪資',
        amount: 38000
      },
      {
        id: '3',
        date: '2025-11-13',
        type: 'expense',
        category: '交通',
        amount: 30,
        note: '捷運'
      }
    ])
  }
})
</script>

<style scoped>

</style>