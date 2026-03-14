<template>
  <div class="mt-4">
    <h4 class="font-semibold mb-1">Comments</h4>
    <div v-for="c in comments" :key="c.id" class="border-b p-1">{{ c.text }}</div>
    <form @submit.prevent="addComment" class="mt-2 flex">
      <input v-model="newComment" placeholder="Add comment" class="flex-1 border p-1"/>
      <button type="submit" class="ml-2 bg-blue-500 text-white px-2">Add</button>
    </form>
  </div>
</template>

<script>
import api from '../api/axios';
export default {
  props: ['taskId'],
  data() { return { comments: [], newComment: '' }; },
  async mounted() {
    const res = await api.get(`/tasks/${this.taskId}/comments`);
    this.comments = res.data;
  },
  methods: {
    async addComment() {
      const res = await api.post(`/tasks/${this.taskId}/comments`, { text: this.newComment });
      this.comments.push(res.data);
      this.newComment = '';
    }
  }
};
</script>