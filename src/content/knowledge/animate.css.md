---
title: 'annimate.css基本使用'
description: 'Animate.css 是一个现成的跨浏览器动画库，'
category: 'npm'
order: 1
pubDate: '2026-12-04'
---

## 一、安装

``使用npm 安装``
```bash
npm i annimate.css
```

``配置annimate.css``

```js
// main.js 全局引入
import "animate.css"

// 局部引入 在vue中引入
<script setup>
import "animate.css"
</script>
```

``使用cdn``
```html
 <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/animate.css/4.1.1/animate.min.css"/>
```

## 二、使用

``基本使用``

```vue
<template>
	<button @click="changeShow">切换动画效果</button>
	<transition
		enter-active-class="animate__animated animate__bounce"
		leave-active-class="animate__animated animate__flash"
	>
		<div v-if="show">你好，世界！</div>
	</transition>

	<div class="animate__animated animate__flash">2秒后缓慢放大进入（播放2次）</div>
</template>
<script setup>
	import { ref } from "vue"
	const show = ref(true)

	const changeShow = () => {
		show.value = !show.value
	}
</script>
```

