<template>
    <div class="admin-layout">
        <Navbar @toggleSidebar="toggle()" />
        <Sidebar :isOpen="isSidebarOpen" />
        <main class="content mt-5" :class="{ expanded: !isSidebarOpen }">
            <router-view></router-view>
        </main>
    </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import Navbar from '@/components/layout/Navbar.vue';
import Sidebar from '@/components/layout/Sidebar.vue';


const isSidebarOpen = ref(true)

function toggle() {
    isSidebarOpen.value = !isSidebarOpen.value
}

</script>

<style scoped>
.admin-layout {
    min-height: 100vh;
}

.content {
    margin-left: 250px;
    padding: 1.5rem;
    transition: margin-left 0.3s ease;
}

.content.expanded {
    margin-left: 0;
}
</style>
