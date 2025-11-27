<template>
    <div class="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-pink-300 via-purple-300 to-blue-300 text-center">
        <!-- Заголовок -->
        <h1 class="text-5xl font-extrabold text-white drop-shadow-lg mb-6 animate-bounce">
            Добро пожаловать в Математический Тренажёр 🎉
        </h1>

        <!-- Иллюстрация -->
        <img
            src="https://cdn-icons-png.flaticon.com/512/2729/2729007.png"
            alt="Math Kids"
            class="w-40 h-40 mb-6 animate-pulse"
        />

        <!-- Подзаголовок -->
        <p class="text-xl text-white mb-10">
            Учимся умножать и делить весело и легко! 🚀
        </p>

        <!-- Кнопки выбора -->
        <div class="flex gap-6">
            <!-- Кнопка Умножение -->
            <button
                @click="$inertia.visit('/trainer/multiplication')"
                class="px-8 py-4 bg-yellow-400 text-xl font-bold rounded-2xl shadow-lg hover:bg-yellow-500 transition transform hover:scale-110 flex flex-col items-center gap-2"
            >
                <span class="text-3xl">✖️</span>
                <span>Умножение столбиком</span>
            </button>

            <!-- Кнопка Деление -->
            <button
                @click="$inertia.visit('/division')"
                class="px-8 py-4 bg-green-400 text-xl font-bold rounded-2xl shadow-lg hover:bg-green-500 transition transform hover:scale-110 flex flex-col items-center gap-2"
            >
                <span class="text-3xl">➗</span>
                <span>Деление уголком</span>
            </button>
        </div>
    </div>
</template>

<script setup>
</script>
