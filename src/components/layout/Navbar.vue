<template>
    <nav class="navbar navbar-dark bg-dark px-3 fixed-top">
        <button @click="toggle()" class="btn btn-outline-light me-3">
            <i class="bi bi-list"></i>
        </button>

        <span class="navbar-brand mb-0 h5">Blog</span>

        <div class="ms-auto d-flex align-items-center">
            <img :src="authStore.user.avatar"
                class=" me-2 img-fluid rounded-circle" alt="avatar" width="50" height="80" />
            <span class="text-white">{{ authStore.user.firstName }} {{ authStore.user.lastName }}</span>
        </div>
    </nav>
</template>

<script setup>
    import { useAuthStore } from '@/stores/auth';
    import { onMounted } from 'vue';

    const authStore = useAuthStore()

    onMounted( async () => {
        await authStore.fetchProfile()
        console.log(authStore.user);
        
    })

    const emit = defineEmits(["ToggleSidebar"])

    function toggle() {
        emit('ToggleSidebar')
    }
</script>
