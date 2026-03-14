<template>
  <div class="bg-gray-100 p-2 rounded shadow max-w-sm">
    <h3 class="font-bold mb-2">Notifications</h3>
    <div v-for="note in notifications" :key="note.id" class="border-b p-1">
      {{ note.message }} - <span>{{ note.readStatus ? 'Read' : 'Unread' }}</span>
    </div>
  </div>
</template>

<script>
import api from '../api/axios';
export default {
  data() { return { notifications: [] }; },
  async mounted() {
    const res = await api.get('/notifications');
    this.notifications = res.data;
  }
};
</script>