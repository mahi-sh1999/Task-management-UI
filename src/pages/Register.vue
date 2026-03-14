<template>
  <div class="page">

    <div class="register-card">

      <h1>Task Manager</h1>
      <p>Create your account</p>

      <input v-model="name" placeholder="Full Name" />

      <input v-model="email" placeholder="Email" />

      <input v-model="password" type="password" placeholder="Password" />

      <select v-model="role">
        <option value="USER">User</option>
        <option value="ADMIN">Admin</option>
      </select>

      <p v-if="errorMessage" class="error">
        {{ errorMessage }}
      </p>

      <button @click="register">Register</button>

      <p class="login-link">
        Already have an account?
        <router-link to="/login">Login</router-link>
      </p>

    </div>

  </div>
</template>

<script>
import axios from "../api/axios"

export default {

data(){
return{
name:"",
email:"",
password:"",
role:"USER",
errorMessage:""
}
},

methods:{

async register(){

try{

await axios.post("/auth/register",{
name:this.name,
email:this.email,
password:this.password,
role:this.role
})

alert("Registration successful")

this.$router.push("/login")

}
catch(error){

this.errorMessage="Registration failed. Please try again."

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
}

.register-card{
background:white;
padding:40px;
width:360px;
border-radius:12px;
box-shadow:0 10px 30px rgba(0,0,0,0.2);
text-align:center;
}

.register-card input,
.register-card select{
width:100%;
padding:12px;
margin:10px 0;
border-radius:6px;
border:1px solid #ddd;
}

button{
width:100%;
padding:12px;
background:#42b983;
border:none;
color:white;
border-radius:6px;
cursor:pointer;
}

button:hover{
background:#369b6e;
}

.error{
color:red;
font-size:14px;
}

.login-link{
margin-top:15px;
}

</style>