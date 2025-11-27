<template>
    <div class="flex-shrink-0 w-72 bg-cyan-400 rounded-lg shadow p-4 flex flex-col gap-3">
        <!-- Выбор режима -->
        <div class="mb-2">
            <label class="block text-sm text-blue-800 font-semibold mb-2">
                Выбирай, как зададим числа:
            </label>
            <div class="flex gap-3">
                <label class="flex items-center gap-1 text-gray-800 cursor-pointer">
                    <input
                        type="radio"
                        :value="'random'"
                        :checked="mode === 'random'"
                        @change="$emit('update:mode', 'random')"
                        class="cursor-pointer"
                    >
                    <span class="text-sm">Придумать числа за меня</span>
                </label>
                <label class="flex items-center gap-1 text-gray-800 cursor-pointer">
                    <input
                        type="radio"
                        :value="'manual'"
                        :checked="mode === 'manual'"
                        @change="$emit('update:mode', 'manual')"
                        class="cursor-pointer"
                    >
                    <span class="text-sm">Я напишу числа сам</span>
                </label>
            </div>
        </div>

        <!-- Режим случайных чисел -->
        <template v-if="mode === 'random'">
            <label class="block text-sm text-gray-800 font-semibold">
                Разрядность множимого:
            </label>
            <select
                :value="multiplicandDigits"
                @change="$emit('update:multiplicandDigits', Number($event.target.value))"
                class="w-full p-2 border rounded"
            >
                <option v-for="n in [2,3,4,5,6,7]" :key="n" :value="n">
                    {{ n }}-значное
                </option>
            </select>

            <label class="block text-sm text-gray-800 font-semibold">
                Разрядность множителя:
            </label>
            <select
                :value="multiplierDigits"
                @change="$emit('update:multiplierDigits', Number($event.target.value))"
                class="w-full p-2 border rounded"
            >
                <option v-for="n in [2,3,4,5]" :key="n" :value="n">
                    {{ n }}-значное
                </option>
            </select>
        </template>

        <!-- Режим ручного ввода -->
        <template v-if="mode === 'manual'">
            <div class="bg-yellow-200 text-yellow-800 text-xs p-2 rounded mb-2">
                ⚠️ Не рекомендуется вводить числа с разрядностью более 7 цифр
            </div>

            <label class="block text-sm text-white font-semibold">Множимое:</label>
            <input
                :value="manualMultiplicand"
                @input="$emit('update:manualMultiplicand', $event.target.value)"
                type="number"
                class="w-full p-2 border rounded"
                placeholder="Введите число"
            >

            <label class="block text-sm text-white font-semibold">Множитель:</label>
            <input
                :value="manualMultiplier"
                @input="$emit('update:manualMultiplier', $event.target.value)"
                type="number"
                class="w-full p-2 border rounded"
                placeholder="Введите число"
            >
        </template>

        <!-- Кнопка генерации -->
        <button
            @click="$emit('generate')"
            class="w-full bg-blue-600 text-white py-1.5 text-sm rounded"
        >
            {{ mode === 'random' ? 'Обновить пример' : 'Создать пример' }}
        </button>

        <!-- Кубик -->
        <div class="mt-4 flex flex-col items-center">
            <button
                @click="$emit('generate')"
                class="w-28 h-28 rounded-full bg-yellow-400 hover:bg-yellow-500 flex items-center justify-center text-3xl shadow-lg"
            >
                🎲
            </button>
            <div class="mt-2 text-center text-sm text-blue-800 font-semibold mb-2">
                Кликни, и появятся новые числа
            </div>
        </div>
    </div>
</template>

<script setup>
defineProps({
    mode: String,
    multiplicandDigits: Number,
    multiplierDigits: Number,
    manualMultiplicand: String,
    manualMultiplier: String
})

defineEmits([
    'update:mode',
    'update:multiplicandDigits',
    'update:multiplierDigits',
    'update:manualMultiplicand',
    'update:manualMultiplier',
    'generate'
])
</script>
