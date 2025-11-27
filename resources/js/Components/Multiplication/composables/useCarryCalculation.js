// resources/js/Components/Multiplication/composables/useCarryCalculation.js

import { ref } from 'vue'

export function useCarryCalculation(multiplicand, multiplier, totalCols, intermediateRows) {
    const carries = ref({})

    // Обновление переноса для колонки в неполном произведении
    const updateCarryForColumn = (rowIndex, colIndex) => {
        if (rowIndex === 'result' || rowIndex < 0 || rowIndex >= intermediateRows.value.length) {
            return
        }

        const row = intermediateRows.value[rowIndex]
        const enteredDigit = parseInt(row.userInput[colIndex])

        if (isNaN(enteredDigit)) return

        // Получаем цифру множителя для этой строки
        const multiplierDigitStr = multiplier.value.toString().split('').reverse()[rowIndex]
        const multiplierDigit = parseInt(multiplierDigitStr)

        // Получаем соответствующую цифру множимого
        const shift = row.shift
        const multiplicandDigits = multiplicand.value.toString().split('').map(Number).reverse()
        const multiplicandIndex = totalCols.value - 1 - colIndex - shift

        if (multiplicandIndex < 0 || multiplicandIndex >= multiplicandDigits.length) {
            return
        }

        const multiplicandDigit = multiplicandDigits[multiplicandIndex]

        // Считаем произведение
        const prevCarry = carries.value[colIndex] || 0
        const product = multiplicandDigit * multiplierDigit + prevCarry

        // Вычисляем перенос
        const carry = Math.floor(product / 10)

        if (carry > 0) {
            carries.value = { ...carries.value, [colIndex - 1]: carry }
        }
    }

    // Обновление переноса для результата (сложение неполных произведений)
    const updateCarryForResult = (colIndex) => {
        let sum = 0

        // Проходим по всем неполным произведениям
        intermediateRows.value.forEach((row) => {
            const shift = row.shift

            // Эта колонка попадает в данное неполное произведение?
            if (colIndex >= shift) {
                const digit = row.correctMap[colIndex]

                if (digit !== null && !isNaN(digit)) {
                    sum += digit
                }
            }
        })

        // Добавляем предыдущий перенос
        const prevCarry = carries.value[colIndex] || 0
        sum += prevCarry

        const carry = Math.floor(sum / 10)

        if (carry > 0) {
            carries.value = { ...carries.value, [colIndex - 1]: carry }
        }
    }

    // Очистка переносов
    const clearCarries = () => {
        carries.value = {}
    }

    return {
        carries,
        updateCarryForColumn,
        updateCarryForResult,
        clearCarries
    }
}
