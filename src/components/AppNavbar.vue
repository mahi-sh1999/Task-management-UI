<template>
  <div class="navbar">

    <div class="logo">
      Task Manager
    </div>

    <div class="nav-links">

      <router-link to="/projects">Projects</router-link>

      <router-link to="/notifications">Notifications</router-link>

      <button @click="logout">Logout</button>

    </div>

  </div>
</template>

<script>
export default {

methods:{

logout(){

localStorage.removeItem("token")

this.$router.push("/login")

}

}

}
</script>

<style>

.navbar{
display:flex;
justify-content:space-between;
align-items:center;
background:#2c3e50;
padding:15px 40px;
color:white;
}

.logo{
font-size:20px;
font-weight:bold;
}

.nav-links{
display:flex;
align-items:center;
gap:20px;
}

.nav-links a{
color:white;
text-decoration:none;
font-size:15px;
}

.nav-links button{
background:#e74c3c;
border:none;
padding:7px 14px;
color:white;
border-radius:4px;
cursor:pointer;
}

</style>