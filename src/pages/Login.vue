<template>
  <div class="page">

    <div class="login-card">

      <h1 class="title">Task Manager</h1>
      <p class="subtitle">Sign in to continue</p>

      <input
        v-model="email"
        @input="errorMessage=''"
        placeholder="Username or Email"
      />

      <input
        v-model="password"
        @input="errorMessage=''"
        type="password"
        placeholder="Password"
      />

      <!-- ERROR MESSAGE -->
      <p v-if="errorMessage" class="error">
        {{ errorMessage }}
      </p>

      <button @click="login">Login</button>

      <div class="links">
        <router-link to="/forgot-password">
          Forgot password?
        </router-link>
      </div>

      <div class="register">
        Don't have an account?
        <router-link to="/register">Register</router-link>
      </div>

    </div>

  </div>
</template>

<script>
import axios from "../api/axios"

export default {

data(){
return{
email:"",
password:"",
errorMessage:""
}
},

methods:{

async login(){

try{

const res = await axios.post("/auth/login",{
email:this.email,
password:this.password
})

localStorage.setItem("token",res.data.token)

this.$router.push("/projects")

}
catch(error){

this.errorMessage = "Invalid username or password. Please try again."

}

}

}

}
</script>

<style>

.page{
height:100vh;
display:flex;
justify-content:center;
align-items:center;
background:linear-gradient(135deg,#42b983,#2c3e50);
font-family:Arial, Helvetica, sans-serif;
}

.login-card{
background:white;
padding:40px;
width:350px;
border-radius:12px;
box-shadow:0 10px 30px rgba(0,0,0,0.2);
text-align:center;
}

.title{
margin-bottom:5px;
}

.subtitle{
color:#666;
margin-bottom:20px;
font-size:14px;
}

input{
width:100%;
padding:12px;
margin:10px 0;
border-radius:6px;
border:1px solid #ddd;
font-size:14px;
}

button{
width:100%;
padding:12px;
margin-top:10px;
background:#42b983;
border:none;
color:white;
font-size:16px;
border-radius:6px;
cursor:pointer;
}

button:hover{
background:#369b6e;
}

.links{
margin-top:12px;
font-size:13px;
}

.register{
margin-top:15px;
font-size:14px;
}

.error{
color:red;
font-size:14px;
margin-top:5px;
}

a{
color:#42b983;
text-decoration:none;
}

a:hover{
text-decoration:underline;
}

</style>