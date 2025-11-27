<template>
    <div class="flex flex-col gap-2 mt-2">
        <!-- Кнопка переключения подсказок -->
        <button
            @click="$emit('toggle-hint')"
            :class="{
                'bg-green-500 hover:bg-green-600': isHintMode,
                'bg-purple-500 hover:bg-purple-600': !isHintMode
            }"
            class="text-white py-2 px-4 rounded-full text-sm font-semibold transition duration-200 whitespace-nowrap h-10"
        >
            {{ isHintMode ? 'Подсказки включены!' : 'Включить подсказки?' }}
        </button>

        <!-- Кнопка очистки текущей строки -->
        <div class="relative" :style="{ height: cellStyle.height }">
            <button
                v-if="intermediateRowsCount > 0"
                @click="$emit('clear-row')"
                class="absolute bg-orange-500 hover:bg-orange-600 text-white text-sm px-4 rounded shadow-lg transition-all whitespace-nowrap"
                :style="{
                    height: cellStyle.height,
                    lineHeight: cellStyle.height,
                    top: buttonPosition
                }"
            >
                Очистить строку
            </button>
        </div>
    </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
    isHintMode: Boolean,
    cellStyle: Object,
    activeRowIndex: [Number, String],
    intermediateRowsCount: Number
})

defineEmits(['toggle-hint', 'clear-row'])

const buttonPosition = computed(() => {
    const cellHeight = parseInt(props.cellStyle.height)
    const rowSpacing = 5

    if (props.activeRowIndex === 'result') {
        const offset = props.intermediateRowsCount * (cellHeight + rowSpacing) + cellHeight + 10
        return offset + 'px'
    } else {
        // Добавляем одну высоту строки чтобы опустить кнопку с уровня множителя на уровень первой строки ввода
        const offset = props.activeRowIndex * (cellHeight + rowSpacing) + (cellHeight + rowSpacing)
        return offset + 'px'
    }
})
</script>
