<template>
    <div class="container">
        <div class="row justify-content-center align-items-center min-vh-100">
            <div class="col-md-8 col-lg-6 text-center">
                <div class="error-template">
                    <div class="mb-4">
                        <i class="bi bi-shield-lock text-danger" style="font-size: 6rem;"></i>
                    </div>
                    <h1 class="display-1 fw-bold text-danger">403</h1>
                    <h2 class="mb-4">Access Forbidden</h2>
                    <p class="lead text-muted mb-4">
                        You don't have permission to access this resource. Please contact your administrator if you
                        believe this is an error.
                    </p>

                    <div class="alert alert-warning d-flex align-items-center" role="alert">
                        <i class="bi bi-exclamation-triangle-fill me-2"></i>
                        <div>
                            This page is restricted to authorized users only.
                        </div>
                    </div>

                    <div class="d-grid gap-2 d-md-flex justify-content-md-center mt-4">
                        <button @click="goHome" class="btn btn-danger btn-lg px-4">
                            <i class="bi bi-house-door"></i> Go Home
                        </button>
                        <button @click="goBack" class="btn btn-outline-secondary btn-lg px-4">
                            <i class="bi bi-arrow-left"></i> Go Back
                        </button>
                        <button @click="contactSupport" class="btn btn-outline-primary btn-lg px-4">
                            <i class="bi bi-envelope"></i> Contact Support
                        </button>
                    </div>

                    <div class="mt-5">
                        <p class="text-muted small">
                            Error Code: 403 | Access Denied
                        </p>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { useRouter } from 'vue-router';

const router = useRouter();

const goHome = () => {
    router.push({ name: 'home' });
};

const goBack = () => {
    router.go(-1);
};

const contactSupport = () => {
    router.push('/contact');
};

</script>

<style scoped>
.min-vh-100 {
    min-height: 100vh;
}

.display-1 {
    font-size: 8rem;
    line-height: 1;
}

.alert {
    border-radius: 0.5rem;
}

@media (max-width: 768px) {
    .display-1 {
        font-size: 5rem;
    }

    .bi-shield-lock {
        font-size: 4rem !important;
    }
}
</style>