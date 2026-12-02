<script setup>
import { onMounted, ref } from 'vue';

const isDark = ref(false);

onMounted(() => {
	isDark.value = document.documentElement.classList.contains('dark');
});

function toggle() {
	isDark.value = !isDark.value;
	document.documentElement.classList.toggle('dark', isDark.value);
	localStorage.setItem('theme', isDark.value ? 'dark' : 'light');
}
</script>

<template>
	<button
		type="button"
		class="theme-toggle"
		:aria-label="isDark ? '切换到浅色模式' : '切换到深色模式'"
		:title="isDark ? '切换到浅色模式' : '切换到深色模式'"
		@click="toggle"
	>
		<svg
			v-if="isDark"
			viewBox="0 0 24 24"
			width="18"
			height="18"
			fill="none"
			stroke="currentColor"
			stroke-width="1.8"
			stroke-linecap="round"
			stroke-linejoin="round"
			aria-hidden="true"
		>
			<circle cx="12" cy="12" r="4.2" />
			<path d="M12 2v2.2M12 19.8V22M2 12h2.2M19.8 12H22" />
			<path d="M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M19.1 4.9l-1.6 1.6M6.5 17.5l-1.6 1.6" />
		</svg>
		<svg
			v-else
			viewBox="0 0 24 24"
			width="18"
			height="18"
			fill="none"
			stroke="currentColor"
			stroke-width="1.8"
			stroke-linecap="round"
			stroke-linejoin="round"
			aria-hidden="true"
		>
			<path d="M20.5 14.3A8.5 8.5 0 0 1 9.7 3.5a8.5 8.5 0 1 0 10.8 10.8z" />
		</svg>
	</button>
</template>

<style scoped>
.theme-toggle {
	display: inline-flex;
	align-items: center;
	justify-content: center;
	width: 32px;
	height: 32px;
	padding: 0;
	flex: none;
	color: var(--muted);
	background: transparent;
	border: 1px solid var(--line);
	border-radius: 50%;
	cursor: pointer;
	transition:
		color 0.2s ease,
		border-color 0.2s ease,
		background-color 0.2s ease;
}

.theme-toggle:hover {
	color: var(--accent);
	border-color: var(--accent);
	background: var(--accent-soft);
}

.theme-toggle:focus-visible {
	outline: 2px solid var(--accent);
	outline-offset: 2px;
}
</style>
