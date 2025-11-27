<template>
    <div
        :style="{
            'grid-row': gridRow,
            'grid-column': `1 / span ${totalCols}`,
        }"
        class="flex gap-1 justify-start"
    >
        <input
            v-for="(val, cIdx) in resultInputs"
            :key="cIdx"
            v-model="resultInputs[cIdx]"
            :ref="setInputRef('result', cIdx)"
            :style="cellStyle"
            maxlength="1"
            @keydown="handleKey($event, 'result', cIdx)"
            @input="handleInput('result', cIdx)"
            class="text-center border rounded font-bold text-lg"
            :class="getCellClasses(cIdx)"
        >
    </div>
</template>

<script setup>
const props = defineProps({
    resultInputs: Array,
    resultCellStatuses: Array,
    resultStatus: String,
    gridRow: Number,
    totalCols: Number,
    cellStyle: Object,
    setInputRef: Function,
    isHintMode: Boolean,
    activeRowIndex: [Number, String]
})

const emit = defineEmits(['keydown', 'input'])

const handleKey = (event, row, col) => {
    emit('keydown', event, row, col, false)
}

const handleInput = (row, col) => {
    emit('input', row, col)
}

const getCellClasses = (cIdx) => {
    if (!props.isHintMode) {
        // В режиме БЕЗ подсказок показываем статус отдельных ячеек
        if (props.resultCellStatuses[cIdx] === 'correct') {
            return 'bg-green-400 border-green-400'
        } else if (props.resultCellStatuses[cIdx] === 'wrong') {
            return 'bg-red-400 border-red-400'
        } else if (props.resultStatus === 'correct') {
            return 'bg-green-400 border-green-400'
        } else if (props.resultStatus === 'wrong') {
            return 'bg-red-400 border-red-400'
        } else {
            return 'bg-blue-200 border-gray-300'
        }
    }

    const isActiveRow = props.activeRowIndex === 'result'
    const status = props.resultCellStatuses[cIdx]

    const baseClass = {
        'bg-yellow-200 border-gray-300': isActiveRow && status === null
    }

    if (status === 'correct') {
        baseClass['bg-green-400 border-green-400'] = true
        delete baseClass['bg-yellow-200 border-gray-300']
    } else if (status === 'wrong') {
        baseClass['bg-red-400 border-red-400'] = true
        delete baseClass['bg-yellow-200 border-gray-300']
    }
    return baseClass
}

const handleKey = (event, row, col) => {
    emit('keydown', event, row, col, false)
}

const handleInput = (row, col) => {
    emit('input', row, col)
}
</script>
