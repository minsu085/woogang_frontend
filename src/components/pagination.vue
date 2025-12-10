<template>
    <div id="paging" class="flex alc justy_cnt">
       <a href="#" class="pg prev" @click.prevent="goToPage(currentPage - 1)" :class="{ disabled: currentPage === 1 }"></a>
  
      <span
        v-for="page in visiblePages"
        :key="page"
        :class="['pg', { current: page === currentPage }]"
        style="cursor: pointer;"
        @click.prevent="goToPage(page)"
      >
        {{ page }}
      </span>
  
      <a href="#" class="pg next" @click.prevent="goToPage(currentPage + 1)" :class="{ disabled: currentPage === totalPages }"></a>
    </div>
  </template>
  
  <script setup>
  import { computed, defineProps, defineEmits } from 'vue'
  
  const props = defineProps({
    currentPage: {
      type: Number,
      default: 1
    },
    totalPages: {
      type: Number,
      required: true
    },
    maxVisible: {
      type: Number,
      default: 10
    }
  })
  
  const emit = defineEmits(['update:currentPage'])
  
  const visiblePages = computed(() => {
    const half = Math.floor(props.maxVisible / 2)
    let start = props.currentPage - half
    let end = props.currentPage + half
  
    if (start < 1) {
      start = 1
      end = Math.min(props.maxVisible, props.totalPages)
    }
  
    if (end > props.totalPages) {
      end = props.totalPages
      start = Math.max(1, end - props.maxVisible + 1)
    }
  
    return Array.from({ length: end - start + 1 }, (_, i) => start + i)
  })
  
  function goToPage(page) {
    if (page < 1 || page > props.totalPages || page === props.currentPage) return
    emit('update:currentPage', page)
  }
  </script>