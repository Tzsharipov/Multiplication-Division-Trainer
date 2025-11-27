// resources/js/Components/Multiplication/composables/useMultiplication.js

import { ref, computed } from 'vue'

export function useMultiplication() {
    // Состояния
    const multiplicandDigits = ref(5)
    const multiplierDigits = ref(3)
    const multiplicand = ref(null)
    const multiplier = ref(null)
    const mode = ref('random')
    const manualMultiplicand = ref('')
    const manualMultiplier = ref('')

    const intermediateRows = ref([])
    const resultInputs = ref([])
    const resultCellStatuses = ref([])
    const resultStatus = ref(null)
    const checkMessage = ref('')

    const isHintMode = ref(false)
    const activeRowIndex = ref(0)

    // Вычисляемые свойства
    const totalCols = computed(() => {
        if (multiplicand.value && multiplier.value) {
            const prod = (multiplicand.value * multiplier.value).toString().length
            return Math.max(prod, multiplicand.value.toString().length + multiplier.value.toString().length)
        }
        return multiplicandDigits.value + multiplierDigits.value
    })

    const multiplicandDigitsArray = computed(() =>
        multiplicand.value ? multiplicand.value.toString().split('').map(Number) : []
    )

    const multiplierDigitsArray = computed(() =>
        multiplier.value ? multiplier.value.toString().split('').map(Number) : []
    )

    const totalProductDigits = computed(() => {
        if (multiplicand.value && multiplier.value) {
            return (multiplicand.value * multiplier.value).toString().split('').map(Number)
        }
        return []
    })

    const totalProductStartCol = computed(() => {
        const total = totalCols.value
        const prodLen = totalProductDigits.value.length
        return total - prodLen
    })

    const cellStyle = computed(() => {
        const cols = totalCols.value
        let size = 40
        if (cols > 15) size = 25
        else if (cols >= 13) size = 30
        else if (cols >= 9) size = 35

        return {
            'boxSizing': 'border-box',
            width: `${size}px`,
            height: `${size}px`,
            lineHeight: `${size}px`,
            fontSize: `${size * 0.5}px`,
            color: '#000'
        }
    })

    // Утилиты
    const clamp = (n, min, max) => {
        if (!Number.isFinite(n)) return min
        return n < min ? min : n > max ? max : n
    }

    const generateNumber = (digits) => {
        const d = clamp(Math.floor(digits), 2, 9)
        const min = Math.pow(10, d - 1)
        const max = Math.pow(10, d) - 1
        return Math.floor(Math.random() * (max - min + 1)) + min
    }

    // Генерация примера
    const generateExample = () => {
        if (mode.value === 'manual') {
            const num1 = parseInt(manualMultiplicand.value)
            const num2 = parseInt(manualMultiplier.value)
            if (!num1 || !num2 || num1 < 10 || num2 < 10) {
                alert('Введите корректные числа (минимум 2-значные)')
                return
            }
            multiplicand.value = num1
            multiplier.value = num2
        } else {
            multiplicand.value = generateNumber(multiplicandDigits.value)
            multiplier.value = generateNumber(multiplierDigits.value)
        }

        const total = totalCols.value
        const mulDigitsReversed = multiplier.value.toString().split('').map(Number).reverse()

        intermediateRows.value = mulDigitsReversed.map((d, idx) => {
            const product = multiplicand.value * d
            const prodDigits = product.toString().split('').map(Number)

            const correctMap = Array(total).fill(null)
            const endCol = total - 1 - idx
            const startCol = endCol - (prodDigits.length - 1)

            const userInputArray = Array(total).fill('')
            const cellStatus = Array(total).fill(null)

            for (let k = 0; k < prodDigits.length; k++) {
                const col = startCol + k
                if (col >= 0 && col < total) correctMap[col] = prodDigits[k]
            }

            return {
                shift: idx,
                correctMap: correctMap,
                userInput: userInputArray,
                status: null,
                cellStatus: cellStatus
            }
        })

        resultInputs.value = Array(total).fill('')
        resultCellStatuses.value = Array(total).fill(null)
        resultStatus.value = null
        checkMessage.value = ''
        activeRowIndex.value = 0

        return { needsFocus: true, focusRow: 0 }
    }

    // Очистка инпутов
    const clearInputs = () => {
        intermediateRows.value.forEach(r => {
            r.userInput.fill('')
            r.status = null
            r.cellStatus.fill(null)
        })
        resultInputs.value.fill('')
        resultCellStatuses.value.fill(null)
        resultStatus.value = null
        checkMessage.value = ''
        activeRowIndex.value = 0

        return { needsFocus: true, focusRow: 0 }
    }

    // Переключение режима подсказок
    const toggleHintMode = () => {
        isHintMode.value = !isHintMode.value
        return clearInputs()
    }

    return {
        // State
        multiplicandDigits,
        multiplierDigits,
        multiplicand,
        multiplier,
        mode,
        manualMultiplicand,
        manualMultiplier,
        intermediateRows,
        resultInputs,
        resultCellStatuses,
        resultStatus,
        checkMessage,
        isHintMode,
        activeRowIndex,

        // Computed
        totalCols,
        multiplicandDigitsArray,
        multiplierDigitsArray,
        totalProductDigits,
        totalProductStartCol,
        cellStyle,

        // Methods
        generateExample,
        clearInputs,
        toggleHintMode
    }
}
