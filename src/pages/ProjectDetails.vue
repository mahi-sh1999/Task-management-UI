<template>
  <div>
    <h2>Projects</h2>
    <div v-if="loading">Loading projects...</div>
    <div v-else>
      <div v-for="project in projects" :key="project.id" class="project-card">
        <h3>{{ project.name }}</h3>
        <p>{{ project.description }}</p>
        <router-link :to="`/projects/${project.id}`">View Details</router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import api from "../api/axios";

const projects = ref([]);
const loading = ref(true);

const fetchProjects = async () => {
  try {
    const res = await api.get("/projects");
    projects.value = res.data;
  } catch (err) {
    console.error("Error fetching projects:", err);
  } finally {
    loading.value = false;
  }
};

onMounted(() => {
  fetchProjects();
});
</script>

<style scoped>
.project-card {
  border: 1px solid #ddd;
  padding: 10px;
  margin-bottom: 10px;
  border-radius: 5px;
}
</style>