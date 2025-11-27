// resources/js/Components/Multiplication/composables/useFocusManagement.js

import { ref, nextTick } from 'vue'

export function useFocusManagement(totalCols) {
    const inputRefs = {}

    // Установка ref для инпута
    const setInputRef = (row, col) => {
        return (el) => {
            if (!el) return
            inputRefs[`${row}:${col}`] = el
        }
    }

    // Получение элемента инпута
    const getInputEl = (row, col) => {
        return inputRefs[`${row}:${col}`] || null
    }

    // Установка фокуса на инпут
    const focusInput = (row, col) => {
        const el = getInputEl(row, col)
        if (el && typeof el.focus === 'function') {
            el.focus()
            if (el.select) el.select()
        }
    }

    // Перемещение фокуса
    const moveFocus = (row, col, intermediateRowsLength) => {
        if (col < 0 || col >= totalCols.value) return

        if (row === 'result') {
            focusIfExists('result', col)
            return
        }

        if (row >= 0 && row < intermediateRowsLength) {
            focusIfExists(row, col)
        }
    }

    // Фокус если элемент существует
    const focusIfExists = (row, col) => {
        const el = getInputEl(row, col)
        if (el) el.focus()
    }

    // Очистка всех refs
    const clearRefs = () => {
        for (const k in inputRefs) {
            delete inputRefs[k]
        }
    }

    return {
        inputRefs,
        setInputRef,
        getInputEl,
        focusInput,
        moveFocus,
        focusIfExists,
        clearRefs
    }
}
