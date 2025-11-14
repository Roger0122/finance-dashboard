import { defineStore  } from 'pinia';
import type { Transaction } from '@/types/transaction';
import { ref } from 'vue'
import { nanoid } from 'nanoid'

export const useTransactionStore = defineStore('transaction', () =>{
  const list = ref<Transaction[]>([])

  function add(t: Omit<Transaction,'id'>) {
    list.value.push({
      id: nanoid(),
      ...t,
    })
  }

  function setAll(arr: Transaction[]){
    list.value = arr
  }

  return {
    list,
    add,
    setAll,
  }
})