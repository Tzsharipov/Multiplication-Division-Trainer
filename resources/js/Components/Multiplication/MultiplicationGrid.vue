<template>
    <div class="flex flex-col items-start relative">
        <div
            class="bg-gray-100 border-2 border-gray-400 rounded-lg shadow p-4 grid gap-x-1 items-start"
            :style="{
                'grid-template-columns': `repeat(${totalCols}, ${cellStyle.width})`,
                '--cell-width': cellStyle.width,
                '--gap-width': '0.25rem'
            }"
        >
            <!-- Множимое -->
            <div
                v-for="(d, i) in multiplicandDigitsArray"
                :key="'md'+i"
                :style="{
                    ...cellStyle,
                    'grid-row': 1,
                    'grid-column': totalCols - multiplicandDigitsArray.length + i + 1,
                    'margin-bottom': '4px'
                }"
                class="bg-cyan-400 text-white rounded-md font-bold text-center"
            >
                {{ d }}
            </div>

            <!-- Множитель -->
            <div
                class="mr-2 text-gray-600 font-semibold flex items-center justify-center"
                :style="{
                    ...cellStyle,
                    'grid-row': 2,
                    'grid-column': totalCols - multiplierDigitsArray.length - 1
                }"
            >
                x
            </div>
            <div
                v-for="(d, i) in multiplierDigitsArray"
                :key="'mul'+i"
                :style="{
                    ...cellStyle,
                    'grid-row': 2,
                    'grid-column': totalCols - multiplierDigitsArray.length + i + 1,
                    'margin-bottom': '4px'
                }"
                class="bg-gray-400 text-white rounded-md font-bold text-center"
            >
                {{ d }}
            </div>

            <!-- Строка переносов -->
            <CarryRow
                :carries="carries"
                :totalCols="totalCols"
                :cellStyle="cellStyle"
                :gridRow="3"
            />

            <!-- Неполные произведения -->
            <IntermediateRow
                v-for="(row, rIdx) in intermediateRows"
                :key="rIdx"
                :row="row"
                :rowIndex="rIdx"
                :gridRow="rIdx + 4"
                :totalCols="totalCols"
                :cellStyle="cellStyle"
                :setInputRef="setInputRef"
                :isHintMode="isHintMode"
                :activeRowIndex="activeRowIndex"
                @keydown="handleKey"
                @input="handleInput"
            />

            <!-- Итоговая черта -->
            <div
                :style="{
                    'grid-row': intermediateRows.length + 4,
                    'grid-column': `1 / span ${totalCols}`,
                    'border-bottom': '2px solid #9ca3af',
                    'margin-top': '4px',
                    'margin-bottom': '4px'
                }"
            />

            <!-- Результат -->
            <ResultRow
                :resultInputs="resultInputs"
                :resultCellStatuses="resultCellStatuses"
                :resultStatus="resultStatus"
                :gridRow="intermediateRows.length + 5"
                :totalCols="totalCols"
                :cellStyle="cellStyle"
                :setInputRef="setInputRef"
                :isHintMode="isHintMode"
                :activeRowIndex="activeRowIndex"
                @keydown="handleKey"
                @input="handleInput"
            />
        </div>

        <!-- Кнопки проверки и очистки -->
        <div class="flex gap-2 mt-4 w-full justify-center">
            <button
                @click="$emit('check-all')"
                class="bg-yellow-400 text-gray-900 py-1.5 text-sm rounded font-semibold min-w-24 flex-1 max-w-48"
            >
                Проверить
            </button>
            <button
                @click="$emit('clear-all')"
                class="bg-cyan-400 text-white py-1.5 text-sm rounded font-semibold min-w-24 flex-1 max-w-48"
            >
                Очистить
            </button>
        </div>

        <!-- Сообщение о проверке -->
        <div
            class="text-lg font-semibold text-center w-full mt-2"
            v-if="checkMessage"
        >
            {{ checkMessage }}
        </div>
    </div>
</template>

<script setup>
import CarryRow from './CarryRow.vue'
import IntermediateRow from './IntermediateRow.vue'
import ResultRow from './ResultRow.vue'

defineProps({
    multiplicandDigitsArray: Array,
    multiplierDigitsArray: Array,
    intermediateRows: Array,
    resultInputs: Array,
    resultCellStatuses: Array,
    resultStatus: String,
    totalCols: Number,
    cellStyle: Object,
    carries: Object,
    setInputRef: Function,
    isHintMode: Boolean,
    activeRowIndex: [Number, String],
    checkMessage: String
})

const emit = defineEmits(['check-all', 'clear-all', 'keydown', 'input'])

const handleKey = (event, row, col, isIntermediate) => {
    // Пробрасываем событие выше
    emit('keydown', event, row, col, isIntermediate)
}

const handleInput = (row, col) => {
    // Пробрасываем событие выше
    emit('input', row, col)
}
</script>
