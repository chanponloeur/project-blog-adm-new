<template>
    <button :type="type" :class="`btn btn-${variant}`" :disabled="disabled || isLoading" @click="handleClick()">
        <span v-if="isLoading" class="spinner-border spinner-border-sm me-2"></span>
        <slot></slot>
    </button>
</template>

<script setup>
const props = defineProps({
    variant: {
        type: String,
        default: 'primary'
    },
    isLoading: {
        type: Boolean,
        default: false
    },
    disabled: {
        type: Boolean,
        default: false
    },
    type: {
        type: String,
        default: 'button'
    }
})

const emit = defineEmits(['click'])

const handleClick = () => {
    if (!props.disabled && !props.isLoading) {
        emit('click')
    }
}
</script>