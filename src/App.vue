<template>

<div>

<AppNavbar />

<div class="container">
<router-view />
</div>

</div>

</template>

<script>

import AppNavbar from "./components/AppNavbar.vue"

export default {

components:{
AppNavbar
}

}

</script>

<style>

.container{
padding:30px;
}

</style>