<template>
    <div class="min-h-screen bg-gray-50 p-6">
        <h1 class="text-3xl font-bold mb-6 text-center">Тренажер на умножение столбиком</h1>

        <div class="w-full flex justify-center gap-6 items-start">
            <!-- Панель настроек (слева) -->
            <SettingsPanel
                v-model:mode="mode"
                v-model:multiplicandDigits="multiplicandDigits"
                v-model:multiplierDigits="multiplierDigits"
                v-model:manualMultiplicand="manualMultiplicand"
                v-model:manualMultiplier="manualMultiplier"
                @generate="handleGenerate"
            />

            <!-- Основная область -->
            <div class="flex flex-col gap-4 relative">
                <div class="flex items-start gap-4">
                    <!-- Сетка умножения -->
                    <MultiplicationGrid
                        :multiplicandDigitsArray="multiplicandDigitsArray"
                        :multiplierDigitsArray="multiplierDigitsArray"
                        :intermediateRows="intermediateRows"
                        :resultInputs="resultInputs"
                        :resultCellStatuses="resultCellStatuses"
                        :resultStatus="resultStatus"
                        :totalCols="totalCols"
                        :cellStyle="cellStyle"
                        :carries="carries"
                        :setInputRef="setInputRef"
                        :isHintMode="isHintMode"
                        :activeRowIndex="activeRowIndex"
                        :checkMessage="checkMessage"
                        @check-all="checkAll"
                        @clear-all="handleClearAll"
                        @keydown="handleKey"
                        @input="handleInput"
                    />

                    <!-- Панель управления (справа) -->
                    <ControlPanel
                        :isHintMode="isHintMode"
                        :cellStyle="cellStyle"
                        :activeRowIndex="activeRowIndex"
                        :intermediateRowsCount="intermediateRows.length"
                        @toggle-hint="handleToggleHint"
                        @clear-row="clearCurrentRow"
                    />
                </div>
            </div>
        </div>

        <!-- Кнопка перехода к делению -->
        <div class="flex justify-center mt-6">
            <button
                @click="switchToDivision"
                class="bg-purple-500 hover:bg-purple-600 text-white py-2 px-6 rounded-lg shadow-lg font-bold text-lg transition duration-200"
            >
                🎒 В гости к Делению!
            </button>
        </div>
    </div>
</template>

<script setup>
import { nextTick, onMounted } from 'vue'
import { router } from '@inertiajs/vue3'

// Импорты компонентов - ВАЖНО: проверьте правильность путей!
import SettingsPanel from '../../Components/Multiplication/SettingsPanel.vue'
import MultiplicationGrid from '../../Components/Multiplication/MultiplicationGrid.vue'
import ControlPanel from '../../Components/Multiplication/ControlPanel.vue'

// Импорты composables - ВАЖНО: проверьте правильность путей!
import { useMultiplication } from '../../Components/Multiplication/composables/useMultiplication.js'
import { useFocusManagement } from '../../Components/Multiplication/composables/useFocusManagement.js'
import { useCarryCalculation } from '../../Components/Multiplication/composables/useCarryCalculation.js'

// === COMPOSABLES ===
const {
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
    totalCols,
    multiplicandDigitsArray,
    multiplierDigitsArray,
    totalProductDigits,
    totalProductStartCol,
    cellStyle,
    generateExample,
    clearInputs,
    toggleHintMode
} = useMultiplication()

const {
    setInputRef,
    focusInput,
    moveFocus,
    focusIfExists,
    clearRefs
} = useFocusManagement(totalCols)

const {
    carries,
    updateCarryForColumn,
    updateCarryForResult,
    clearCarries
} = useCarryCalculation(multiplicand, multiplier, totalCols, intermediateRows)

// === CONFETTI ===
let confetti = null
onMounted(() => {
    const script = document.createElement('script')
    script.src = 'https://cdn.jsdelivr.net/npm/canvas-confetti@1.6.0/dist/confetti.browser.min.js'
    document.head.appendChild(script)
    script.onload = () => {
        confetti = window.confetti
    }

    // Генерируем первый пример при загрузке
    handleGenerate()
})

// === HANDLERS ===
function handleGenerate() {
    clearRefs()
    clearCarries()
    const result = generateExample()

    if (result.needsFocus) {
        nextTick(() => {
            const total = totalCols.value
            if (intermediateRows.value.length === 0) return
            const firstRowCorrectMap = intermediateRows.value[0].correctMap
            let focusCol = total - 1
            while (focusCol >= 0 && firstRowCorrectMap[focusCol] === null) {
                focusCol--
            }
            if (focusCol >= 0) focusInput(0, focusCol)
        })
    }
}

function handleToggleHint() {
    clearCarries()
    const result = toggleHintMode()

    if (result.needsFocus) {
        nextTick(() => {
            const total = totalCols.value
            if (intermediateRows.value.length === 0) return
            const firstRowCorrectMap = intermediateRows.value[0].correctMap
            let focusCol = total - 1
            while (focusCol >= 0 && firstRowCorrectMap[focusCol] === null) {
                focusCol--
            }
            if (focusCol >= 0) focusInput(0, focusCol)
        })
    }
}

function handleClearAll() {
    clearCarries()
    const result = clearInputs()

    if (result.needsFocus) {
        nextTick(() => {
            const total = totalCols.value
            if (intermediateRows.value.length === 0) return
            const firstRowCorrectMap = intermediateRows.value[0].correctMap
            let focusCol = total - 1
            while (focusCol >= 0 && firstRowCorrectMap[focusCol] === null) {
                focusCol--
            }
            if (focusCol >= 0) focusInput(0, focusCol)
        })
    }
}

function deleteInput(row, col) {
    if (row === 'result') {
        resultInputs.value[col] = ''
        resultCellStatuses.value[col] = null
    } else {
        intermediateRows.value[row].userInput[col] = ''
    }
}

function handleKey(event, row, col, isIntermediate = false) {
    const keyRow = row === 'result' ? 'result' : Number(row)
    const keyCol = Number(col)
    const totalColsVal = totalCols.value

    const isDigit = /^\d$/.test(event.key)

    if (isDigit) {
        return
    }

    if (event.key === 'ArrowRight') {
        event.preventDefault()
        moveFocus(keyRow, keyCol + 1, intermediateRows.value.length)
    } else if (event.key === 'ArrowLeft') {
        event.preventDefault()
        moveFocus(keyRow, keyCol - 1, intermediateRows.value.length)
    } else if (event.key === 'ArrowUp') {
        event.preventDefault()
        if (keyRow === 'result') {
            if (intermediateRows.value.length > 0) focusIfExists(intermediateRows.value.length - 1, keyCol)
        } else {
            const up = keyRow - 1
            if (up >= 0) focusIfExists(up, keyCol)
        }
    } else if (event.key === 'ArrowDown') {
        event.preventDefault()

        if (keyRow === 'result') {
            checkResult()
        } else {
            const down = keyRow + 1
            if (down < intermediateRows.value.length) {
                const startCol = totalColsVal - 1 - down
                focusIfExists(down, startCol)
            } else {
                const startCol = totalColsVal - 1
                focusIfExists('result', startCol)
            }
        }
    } else if (event.key === 'Delete' || event.key === 'Backspace') {
        event.preventDefault()
        deleteInput(keyRow, keyCol)
    } else {
        event.preventDefault()
    }
}

function handleInput(row, col) {
    console.log('=== handleInput вызвана ===', { row, col })

    const keyRow = row === 'result' ? 'result' : Number(row)
    const keyCol = Number(col)
    const totalColsVal = totalCols.value

    if (checkMessage.value) checkMessage.value = ''

    let currentInput = keyRow === 'result' ? resultInputs.value[keyCol] : intermediateRows.value[keyRow].userInput[keyCol]

    console.log('currentInput:', currentInput, 'isHintMode:', isHintMode.value)

    if (!isHintMode.value) {
        // РЕЖИМ БЕЗ ПОДСКАЗОК - с проверкой после каждого ввода
        if (currentInput.length === 1) {
            // Проверяем введённую цифру
            if (typeof keyRow === 'number') {
                // Неполное произведение
                const rowData = intermediateRows.value[keyRow]
                const expectedValue = rowData.correctMap[keyCol]
                const enteredValue = parseInt(currentInput)

                if (expectedValue !== null) {
                    rowData.cellStatus[keyCol] = (enteredValue === expectedValue) ? 'correct' : 'wrong'
                } else {
                    rowData.cellStatus[keyCol] = 'wrong'
                }

                // Проверяем, заполнена ли вся строка
                const allFilled = rowData.correctMap.every((expected, idx) => {
                    if (expected === null) return true // пустые ячейки игнорируем
                    return rowData.userInput[idx] !== ''
                })

                if (allFilled) {
                    // Проверяем всю строку
                    const allCorrect = rowData.correctMap.every((expected, idx) => {
                        if (expected === null) return true
                        return parseInt(rowData.userInput[idx]) === expected
                    })

                    rowData.status = allCorrect ? 'correct' : 'wrong'

                    // Если вся строка правильная - переходим на следующую
                    if (allCorrect) {
                        const nextRow = keyRow + 1
                        if (nextRow < intermediateRows.value.length) {
                            // Переход на следующую строку неполного произведения
                            nextTick(() => {
                                const nextRowData = intermediateRows.value[nextRow]
                                let focusCol = totalColsVal - 1
                                while (focusCol >= 0 && nextRowData.correctMap[focusCol] === null) {
                                    focusCol--
                                }
                                if (focusCol >= 0) focusInput(nextRow, focusCol)
                            })
                        } else {
                            // Переход на строку результата
                            nextTick(() => focusInput('result', totalColsVal - 1))
                        }
                        return
                    }
                }
            } else if (keyRow === 'result') {
                // Строка результата
                const totalProduct = totalProductDigits.value
                const start = totalProductStartCol.value
                const expectedValue = (keyCol >= start) ? totalProduct[keyCol - start] : null
                const enteredValue = parseInt(currentInput)

                if (expectedValue !== null) {
                    resultCellStatuses.value[keyCol] = (enteredValue === expectedValue) ? 'correct' : 'wrong'
                } else {
                    resultCellStatuses.value[keyCol] = 'wrong'
                }

                // Проверяем, заполнена ли вся строка результата
                const allFilled = resultInputs.value.every((val, idx) => {
                    const expected = (idx >= start) ? totalProduct[idx - start] : null
                    if (expected === null) return true
                    return val !== ''
                })

                if (allFilled) {
                    checkResult()
                    return
                }
            }

            // Перемещаем фокус влево
            nextTick(() => moveFocus(keyRow, keyCol - 1, intermediateRows.value.length))
        }
        return
    }

    // --- ЛОГИКА С ВКЛЮЧЕННЫМИ ПОДСКАЗКАМИ ---

    if (typeof keyRow === 'number') {
        const rowData = intermediateRows.value[keyRow]
        const enteredValue = rowData.userInput[keyCol]
        const expectedValue = rowData.correctMap[keyCol]
        const isExpected = expectedValue !== null

        if (enteredValue.length === 1) {
            const isCorrect = isExpected && parseInt(enteredValue) === expectedValue

            if (keyRow !== activeRowIndex.value) return

            if (isExpected) {
                rowData.cellStatus[keyCol] = isCorrect ? 'correct' : 'wrong'
            } else {
                rowData.cellStatus[keyCol] = 'wrong'
            }

            const isLastInput = !rowData.correctMap.slice(0, keyCol).some(v => v !== null && v !== undefined)

            if (isCorrect) {
                const digitsLeftCount = rowData.correctMap.slice(0, keyCol).filter(v => v !== null).length

                if (digitsLeftCount >= 1) {
                    updateCarryForColumn(keyRow, keyCol)
                }

                nextTick(() => moveFocus(keyRow, keyCol - 1, intermediateRows.value.length))

                if (isLastInput) {
                    const allCorrect = rowData.correctMap.every((expected, i) => {
                        return expected === null || rowData.cellStatus[i] === 'correct'
                    })

                    if (allCorrect) {
                        const nextRow = keyRow + 1
                        if (nextRow < intermediateRows.value.length) {
                            clearCarries()

                            activeRowIndex.value = nextRow

                            const nextRowData = intermediateRows.value[nextRow]
                            let focusCol = totalColsVal - 1
                            while (focusCol >= 0 && nextRowData.correctMap[focusCol] === null) {
                                focusCol--
                            }
                            if (focusCol >= 0) nextTick(() => focusInput(nextRow, focusCol))
                        } else {
                            clearCarries()
                            activeRowIndex.value = 'result'
                            nextTick(() => focusInput('result', totalColsVal - 1))
                        }
                    } else {
                        checkMessage.value = 'Ошибка в текущем неполном произведении. Исправь красные ячейки.'
                    }
                }
            } else {
                checkMessage.value = 'Неправильно. Попробуй еще раз.'
            }
        } else if (enteredValue.length === 0) {
            rowData.cellStatus[keyCol] = null
            checkMessage.value = ''
        }
    } else if (keyRow === 'result') {
        const enteredValue = resultInputs.value[keyCol]
        const totalProduct = totalProductDigits.value
        const start = totalProductStartCol.value

        const expectedValue = (keyCol >= start) ? totalProduct[keyCol - start] : null
        const isExpected = expectedValue !== null

        if (enteredValue.length === 1) {
            if (activeRowIndex.value !== 'result') return

            const isCorrect = isExpected && parseInt(enteredValue) === expectedValue

            resultCellStatuses.value[keyCol] = isCorrect ? 'correct' : 'wrong'

            if (isCorrect) {
                const digitsLeftToStart = keyCol - start
                if (digitsLeftToStart > 1) {
                    updateCarryForResult(keyCol)
                }

                nextTick(() => moveFocus('result', keyCol - 1, intermediateRows.value.length))

                const isLastInput = keyCol === start

                if (isLastInput) {
                    checkResult(true)
                }
            } else {
                checkMessage.value = 'Неправильно. Попробуй еще раз.'
            }
        } else if (enteredValue.length === 0) {
            resultCellStatuses.value[keyCol] = null
            checkMessage.value = ''
        }
    }
}

function checkRow(rowIndex) {
    const row = intermediateRows.value[rowIndex]
    if (!row) return
    let correct = true
    for (let c = 0; c < totalCols.value; c++) {
        const expected = row.correctMap[c]
        const userVal = row.userInput[c] === '' ? null : parseInt(row.userInput[c])
        if (expected !== null && expected !== userVal) {
            correct = false
            break
        }
        if (expected === null && userVal !== null) {
            correct = false
            break
        }
    }
    row.status = correct ? 'correct' : 'wrong'
}

function checkResult(onlyCorrectIfHint = false) {
    const total = totalCols.value
    const totalProduct = totalProductDigits.value
    const start = totalProductStartCol.value

    let correct = true

    const newStatuses = resultInputs.value.map((v, c) => {
        const expected = (c >= start) ? totalProduct[c - start] : null
        const val = v === '' ? null : parseInt(v)

        if (expected !== null && val !== expected) {
            correct = false
            return 'wrong'
        }
        if (expected === null && val !== null) {
            correct = false
            return 'wrong'
        }
        if (expected !== null && val === expected) {
            return 'correct'
        }
        return null
    })

    resultStatus.value = correct ? 'correct' : 'wrong'
    resultCellStatuses.value = newStatuses

    if (onlyCorrectIfHint && !correct) return false

    checkMessage.value = correct ? 'Правильно! Молодец!' : 'Попробуй еще раз!'

    if (correct && confetti) {
        confetti({
            particleCount: 150,
            spread: 100,
            origin: { y: 0.6 },
            colors: ['#FFD700', '#FF6347', '#00CED1', '#32CD32', '#FF69B4'],
            shapes: ['circle', 'square'],
            scalar: 1.5
        })
        setTimeout(() => {
            confetti({
                particleCount: 100,
                angle: 60,
                spread: 55,
                origin: { x: 0.3, y: 0.6 },
                colors: ['#FFD700', '#FF6347', '#00CED1'],
                scalar: 1.5
            })
        }, 200)
        setTimeout(() => {
            confetti({
                particleCount: 100,
                angle: 120,
                spread: 55,
                origin: { x: 0.7, y: 0.6 },
                colors: ['#32CD32', '#FF69B4', '#FFD700'],
                scalar: 1.5
            })
        }, 400)
    }
    return correct
}

function checkAll() {
    if (!isHintMode.value) {
        intermediateRows.value.forEach((_, i) => checkRow(i))
        checkResult()
    } else {
        checkMessage.value = 'В режиме подсказок используйте пошаговый ввод. Для общей проверки отключите подсказки.'
    }
}

function clearCurrentRow() {
    if (activeRowIndex.value === 'result') {
        if (resultStatus.value === 'wrong') {
            resultInputs.value.fill('')
            resultCellStatuses.value.fill(null)
        } else {
            resultCellStatuses.value.forEach((status, idx) => {
                if (status === 'wrong') {
                    resultInputs.value[idx] = ''
                    resultCellStatuses.value[idx] = null
                }
            })
        }
    } else {
        const row = intermediateRows.value[activeRowIndex.value]

        if (row.status === 'wrong') {
            row.userInput.fill('')
            row.cellStatus.fill(null)
            row.status = null
        } else {
            row.cellStatus.forEach((status, idx) => {
                if (status === 'wrong') {
                    row.userInput[idx] = ''
                    row.cellStatus[idx] = null
                }
            })
        }
    }

    checkMessage.value = ''

    nextTick(() => {
        if (activeRowIndex.value !== 'result') {
            const rowData = intermediateRows.value[activeRowIndex.value]
            let focusCol = totalCols.value - 1
            while (focusCol >= 0 && rowData.correctMap[focusCol] === null) {
                focusCol--
            }
            if (focusCol >= 0) focusInput(activeRowIndex.value, focusCol)
        } else {
            focusInput('result', totalCols.value - 1)
        }
    })
}

function switchToDivision() {
    router.visit('/division')
}
</script>

<style scoped>
table { border-spacing: 4px; }
input { box-sizing: border-box; }
.text-center { text-align: center; }
</style>
