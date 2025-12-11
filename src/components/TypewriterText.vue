<template>
  <span class="inline-block whitespace-pre-wrap" aria-live="polite">{{ displayText }}</span>
</template>

<script setup lang="ts">
import { onMounted, ref, watch } from 'vue';

const props = defineProps<{
  text: string;
  speed?: number; // ms per character
  startDelay?: number; // ms
}>();

const displayText = ref('');
const speed = props.speed ?? 35;
const startDelay = props.startDelay ?? 0;

const run = () => {
  displayText.value = '';
  setTimeout(() => {
    props.text.split('').forEach((ch, idx) => {
      setTimeout(() => {
        displayText.value += ch;
      }, idx * speed);
    });
  }, startDelay);
};

onMounted(run);
watch(
  () => props.text,
  () => run()
);
</script>

