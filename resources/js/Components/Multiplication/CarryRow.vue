
<template>
    <div
        :style="{
            'grid-row': gridRow,
            'grid-column': `1 / span ${totalCols}`,
            'margin-bottom': '4px',
            'height': Math.floor(parseInt(cellStyle.height) / 1.5) + 'px'
        }"
        class="flex gap-1 justify-start items-center bg-purple-100"
    >
        <div
            v-for="(c, idx) in totalCols"
            :key="'carry'+idx"
            :style="{
                width: cellStyle.width,
                height: Math.floor(parseInt(cellStyle.height) / 1.5) + 'px'
            }"
            :class="carries[idx] ? 'bg-yellow-400' : ''"
            class="flex items-center justify-center rounded-sm"
        >
            <span
                v-if="carries[idx]"
                class="text-red-600 font-bold"
                :style="{
                    fontSize: Math.floor(parseInt(cellStyle.fontSize) / 1.5) + 'px',
                    lineHeight: '1'
                }"
            >
                {{ carries[idx] }}
            </span>
        </div>
    </div>
</template>

<script setup>
defineProps({
    carries: Object,
    totalCols: Number,
    cellStyle: Object,
    gridRow: Number
})
</script>
