<template>
    <div class="container">
        <div class="no-data-container">
            <div class="no-data-card">
                <div class="icon-wrapper floating">
                    <i class="fas fa-database"></i>
                </div>
                <h1>No Data Found</h1>
            </div>
        </div>
    </div>
</template>

<style scoped>
.no-data-container {
    text-align: center;
    padding: 3rem;
}

.no-data-card {
    background: rgba(255, 255, 255, 0.95);
    border-radius: 30px;
    padding: 4rem 2rem;
    backdrop-filter: blur(10px);
    max-width: 600px;
    margin: 0 auto;
    animation: fadeInUp 0.8s ease;
}

@keyframes fadeInUp {
    from {
        opacity: 0;
        transform: translateY(30px);
    }

    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.icon-wrapper {
    width: 150px;
    height: 150px;
    margin: 0 auto 2rem;
    background: linear-gradient(135deg, #83ea66 0%, #934ba2 100%);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    animation: pulse 2s infinite;
}

@keyframes pulse {

    0%,
    100% {
        transform: scale(1);
    }

    50% {
        transform: scale(1.05);
    }
}

.icon-wrapper i {
    font-size: 4rem;
    color: white;
}

h1 {
    color: #333;
    font-size: 2.5rem;
    font-weight: 700;
    margin-bottom: 1rem;
}

p {
    color: #666;
    font-size: 1.1rem;
    margin-bottom: 2rem;
    line-height: 1.6;
}

.btn-outline-custom:hover {
    background: #667eea;
    color: white;
    transform: translateY(-3px);
    box-shadow: 0 10px 25px rgba(39, 236, 95, 0.4);
}

.floating {
    animation: floating 3s ease-in-out infinite;
}

@keyframes floating {

    0%,
    100% {
        transform: translateY(0);
    }

    50% {
        transform: translateY(-20px);
    }
}

@media (max-width: 768px) {
    h1 {
        font-size: 2rem;
    }

    .no-data-card {
        padding: 3rem 1.5rem;
    }

    .btn-outline-custom {
        margin-left: 0;
        margin-top: 1rem;
    }
}
</style>