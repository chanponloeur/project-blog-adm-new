<template>
    <aside class="sidebar" :class="{ closed: !isOpen }">
        <div class="p-3 pt-5">
            <h6 class="text-uppercase text-secondary mb-3">Admin</h6>

            <ul class="nav nav-pills flex-column gap-1">
                <li class="nav-item">
                    <RouterLink class="nav-link" to="/" exact-active-class="active">
                        <i class="bi bi-speedometer me-2"></i>
                        Dashboard
                    </RouterLink>
                </li>

                <li class="nav-item">
                    <a class="nav-link d-flex justify-content-between align-items-center" href="#articleCollapse"
                        data-bs-toggle="collapse" role="button" aria-expanded="false" aria-controls="articleCollapse">
                        My Article
                        <i class="bi bi-chevron-down"></i>
                    </a>

                    <div class="collapse" id="articleCollapse">
                        <ul class="nav flex-column ms-3 mt-1">
                            <li class="nav-item">
                                <RouterLink class="nav-link" to="/article.index" exact-active-class="active">All Article</RouterLink>
                            </li>
                            <li class="nav-item">
                                <RouterLink class="nav-link" to="/article.create" exact-active-class="active">Create Article</RouterLink>
                            </li>

                        </ul>
                    </div>
                </li>

                <li class="nav-item">
                    <a class="nav-link d-flex justify-content-between align-items-center" href="#CategoryCollapse"
                        data-bs-toggle="collapse" role="button" aria-expanded="false" aria-controls="CategoryCollapse">
                        Category
                        <i class="bi bi-chevron-down"></i>
                    </a>

                    <div class="collapse" id="CategoryCollapse">
                        <ul class="nav flex-column ms-3 mt-1">
                            <li class="nav-item">
                                <RouterLink class="nav-link" to="/Category.index" exact-active-class="active">All Category</RouterLink>
                            </li>
                        </ul>
                    </div>
                </li>

                <!-- Logout -->
                <li class="nav-item mt-3">
                    <button @click="toggleSidebar()" type="button" class="nav-link text-danger">Logout</button>
                </li>
                <BaseModel @close="toggleSidebar()" title="Logout" :showModel="openModal">
                    <template #content>
                        Are you sure you want to logout?
                    </template>
                    <template #footer>
                        <!-- <button class="btn btn-secondary" @click="toggleSidebar()">
                            Close
                        </button>
                        <button class="btn btn-danger" @click="authStore.logout()">
                            Logout
                        </button> -->
                        <BaseButton class="me-2" variant="secondary" @click="toggleSidebar()">
                            Close
                        </BaseButton>
                        <BaseButton variant="danger" @click="authStore.logout()">
                            Logout
                        </BaseButton>
                    </template>
                </BaseModel>
            </ul>
        </div>
    </aside>
</template>

<script setup>
import { ref, computed } from 'vue';
import BaseModel from '../ui/base/BaseModel.vue';
import BaseButton from '../ui/base/BaseButton.vue';
import { useAuthStore } from '@/stores/auth';

const authStore = useAuthStore()

defineProps({
    isOpen: {
        type: Boolean,
        required: true
    }
})

const openModal = ref(false);

function toggleSidebar() {
    openModal.value = !openModal.value;
}

</script>



<style scoped>
.sidebar {
    position: fixed;
    top: 54px;
    left: 0;
    width: 250px;
    height: calc(100vh - 53px);
    background-color: #212529;
    transition: transform 0.3s ease;
    overflow-y: auto;
}

.sidebar.closed {
    transform: translateX(-250px);
}

.nav-link {
    color: #adb5bd;
    width: 100%;
    display: flex;
}

.nav-link.active,
.nav-link:hover {
    color: #fff;
    background-color: #343a40;
}
</style>
