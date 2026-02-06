<template>
    <div class="modal-overlay" v-if="showModel">
        <div class="model">
            <div class="title">
                <h2>{{ title }}</h2>
            </div>

            <div class="content">
                <slot name="content"></slot>
            </div>

            <div class="footer">
                <slot name="footer"></slot>
            </div>
        </div>
    </div>

</template>

<script setup>
import { ref } from 'vue';

const props = defineProps({
    title: {
        type: String,
        default: 'Modal Title'
    },
    showModel: {
        type: Boolean,
        default: true
    },
    

})

// close modal function exsample
// function closeModal() {
//     showModel.value = !showModel.value;
// }

</script>

<style scoped>
.modal-overlay {
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.5);
    z-index: 9999;
    display: flex;
    align-items: center;
    justify-content: center;
}

.model {
    background: #fff;
    width: 500px;
    max-width: 90%;
    border-radius: 10px;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.25);
    animation: modalFade 0.3s ease;
}

.model .title {
    padding: 15px 20px;
    border-bottom: 1px solid #e5e5e5;
}

.model .title h2 {
    margin: 0;
    font-size: 1.25rem;
}

.model .content {
    padding: 20px;
}

.model .footer {
    padding: 20px;
}

.model>div:last-child {
    padding: 15px 20px;
    display: flex;
    justify-content: flex-end;
    gap: 10px;
    border-top: 1px solid #e5e5e5;
}

@keyframes modalFade {
    from {
        transform: translateY(-20px);
        opacity: 0;
    }

    to {
        transform: translateY(0);
        opacity: 1;
    }
}
</style>
