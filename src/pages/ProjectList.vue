<template>
  <div class="projects">
    <h1>Projects</h1>

    <div v-for="project in projects" :key="project.id" class="project-card">
      <h3>{{ project.name }}</h3>
      <p>{{ project.description }}</p>

      <button @click="openProject(project.id)">
        Open Tasks
      </button>
    </div>
  </div>
</template>

<script>
import axios from '../api/axios'

export default {
  name: "ProjectList",

  data() {
    return {
      projects: []
    }
  },

  async mounted() {
    const res = await axios.get("/projects")
    this.projects = res.data
  },

  methods: {
    openProject(id) {
      this.$router.push(`/tasks/${id}`)
    }
  }
}
</script>

<style>
.projects{
  padding:30px;
}

.project-card{
  background:white;
  padding:20px;
  margin-bottom:15px;
  border-radius:8px;
  box-shadow:0 4px 10px rgba(0,0,0,0.1);
}

.project-card button{
  margin-top:10px;
  padding:8px 15px;
  border:none;
  background:#42b983;
  color:white;
  border-radius:5px;
}
</style>