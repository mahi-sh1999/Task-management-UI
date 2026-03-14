<template>
  <div>
    <h2>Tasks</h2>
    <Notification />
    <div v-for="task in tasks" :key="task.id" class="border p-2 my-1">
      <div>{{ task.title }} - {{ task.status }}</div>
      <TaskComments :taskId="task.id" />
    </div>
  </div>
</template>

<script>
import api from '../api/axios';
import Notification from '../components/Notification.vue';
import TaskComments from '../components/TaskComments.vue';

export default {
  components: { Notification, TaskComments },
  props: ['projectId'],
  data() { return { tasks: [] }; },
  async mounted() {
    const res = await api.get(`/tasks/${this.projectId}`);
    this.tasks = res.data;
  }
};
</script>