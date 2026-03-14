<template>
  <div class="dashboard">
    <h1>Dashboard</h1>

    <div class="cards">
      <div class="card" @click="$router.push('/projects')">
        <h3>Projects</h3>
        <p>View and manage projects</p>
      </div>

      <div class="card" @click="$router.push('/tasks/1')">
        <h3>Tasks</h3>
        <p>View project tasks</p>
      </div>
    </div>
  </div>
</template>

<style>
.dashboard{
  padding:40px;
}

.cards{
  display:flex;
  gap:20px;
}

.card{
  background:white;
  padding:25px;
  width:200px;
  border-radius:10px;
  box-shadow:0 4px 10px rgba(0,0,0,0.1);
  cursor:pointer;
}

.card:hover{
  transform:scale(1.05);
}
</style>