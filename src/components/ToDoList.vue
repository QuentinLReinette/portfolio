<template>
  <div>
    <h1>To-Do List</h1>
    <ul>
      <li v-for="(item, index) in items" :key="index">
        <input type="checkbox" v-model="item.completed" />
        <span :class="{ completed: item.completed }">{{ item.text }}</span>
      </li>
    </ul>
    <input id="list-input" v-model="newItem" @keyup.enter="addItem" placeholder="Add a new task" />
    <button @click="addItem">Add</button>
  </div>
</template>

<script>
import { ref } from 'vue'
import list from '../assets/list.json'

export default {
  setup() {
    const items = ref(list.items) || ref([
      { text: 'Learn Vue.js', completed: false },
      { text: 'Build a To-Do List', completed: false }
    ])
    const newItem = ref('')

    const addItem = () => {
      if (newItem.value.trim()) {
        items.value.push({ text: newItem.value, completed: false })
        newItem.value = ''
      }
    }

    return {
      items,
      newItem,
      addItem
    }
  }
}
</script>

<style scoped>
.completed {
  text-decoration: line-through;
}

li {
  margin: 0.5rem 0;
  span {
    margin-left: 0.5rem;
  }
}
</style>
