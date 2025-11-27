<template>
    <div
        :style="{
            'grid-row': gridRow,
            'grid-column': `1 / span ${totalCols}`,
            'margin-bottom': '4px'
        }"
        class="flex gap-1 justify-start"
    >
        <input
            v-for="(val, cIdx) in row.userInput"
            :key="cIdx"
            v-model="row.userInput[cIdx]"
            :ref="setInputRef(rowIndex, cIdx)"
            :style="cellStyle"
            maxlength="1"
            @keydown="handleKey($event, rowIndex, cIdx)"
            @input="handleInput(rowIndex, cIdx)"
            class="text-center border rounded"
            :class="getCellClasses(cIdx)"
        >
    </div>
</template>

<script setup>
const props = defineProps({
    row: Object,
    rowIndex: Number,
    gridRow: Number,
    totalCols: Number,
    cellStyle: Object,
    setInputRef: Function,
    isHintMode: Boolean,
    activeRowIndex: Number
})

const emit = defineEmits(['keydown', 'input'])

const handleKey = (event, row, col) => {
    emit('keydown', event, row, col, true)
}

const handleInput = (row, col) => {
    emit('input', row, col)
}

const getCellClasses = (cIdx) => {
    const row = props.row

    if (!props.isHintMode) {
        // В режиме БЕЗ подсказок показываем статус отдельных ячеек
        if (row.cellStatus[cIdx] === 'correct') {
            return 'bg-green-400 border-green-400'
        } else if (row.cellStatus[cIdx] === 'wrong') {
            return 'bg-red-400 border-red-400'
        } else if (row.status === 'correct') {
            return 'bg-green-400 border-green-400'
        } else if (row.status === 'wrong') {
            return 'bg-red-400 border-red-400'
        } else {
            return 'bg-yellow-200 border-gray-300'
        }
    }

    const isExpected = row.correctMap[cIdx] !== null
    const isActiveRow = props.rowIndex === props.activeRowIndex

    const baseClass = {
        'bg-yellow-200 border-gray-300': !isExpected || !isActiveRow,
    }

    if (isActiveRow && isExpected && row.cellStatus[cIdx] === null) {
        baseClass['bg-blue-200 border-blue-400'] = true
    }

    if (row.cellStatus[cIdx] === 'correct') {
        baseClass['bg-green-400 border-green-400'] = true
        delete baseClass['bg-yellow-200 border-gray-300']
        delete baseClass['bg-blue-200 border-blue-400']
    } else if (row.cellStatus[cIdx] === 'wrong') {
        baseClass['bg-red-400 border-red-400'] = true
        delete baseClass['bg-yellow-200 border-gray-300']
        delete baseClass['bg-blue-200 border-blue-400']
    }

    return baseClass
}




</script>
