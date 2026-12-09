---
title: 'canvas基本使用'
description: 'canvas绘制形状和路径等'
category: 'html'
order: 1
pubDate: '2026-12-9'
---

## 一、Canvas简介

> \<canvas>是 HTML5 新增的，一个可以使用脚本(通常为 JavaScript) 在其中绘制图像的 HTML 元素。它可以用来制作照片集或者制作简单(也不是那么简单)的动画。


## 二、Canvas基本使用

```html
<canvas id="tutorial" width="300" height="300"></canvas>
```

### 2.1 canvas属性

> \<canvas\> 只有两个可选的属性 width、heigth 属性，而没有 src、alt 属性。默认属性:width:300px,heigth:150px。

``某些浏览器不支持canvas``
​由于某些较老的浏览器（尤其是 IE9 之前的 IE 浏览器）或者浏览器不支持 HTML 元素 \<canvas>，在这些浏览器上你应该总是能展示替代内容。


```html
<canvas>
    你的浏览器不支持 canvas，请升级你的浏览器。
</canvas>
```

### 2.2 渲染上下文

>​<canvas\> 会创建一个固定大小的画布，会公开一个或多个渲染上下文(画笔)，使用渲染上下文来绘制和处理要展示的内容。

```js
const canvas = document.getElementById('tutorial');
//获得 2d 上下文对象
const ctx = canvas.getContext('2d');
```

### 2.3 检测浏览器支持性

```js
const canvas = document.getElementById('tutorial');

if (canvas.getContext){
  var ctx = canvas.getContext('2d');
  // 支持
} else {
  // 不支持
}
```

## 三、绘制形状

### 3.1 

### 3.2 矩形

canvast 提供了三种方法绘制矩形：

1. fillRect(x,y,width,height): 填充一个矩形

2. strokeRect(x,y,width,height) : 绘制一个边框矩形

3. clearRect(x,y,width,height) : 清除指定的矩形区域，然后这块区域会变的完全透明

==相同点==
- x,y 是canvas中的x轴和y轴
- width 是矩形的宽度
- height 是矩形的高度

```html
<body>
    <canvas id="tutorial" width="300" height="300"></canvas>
    <script type="text/javascript">
        function draw() {
            var canvas = document.getElementById('tutorial');
            if (!canvas.getContext) return;
            var ctx = canvas.getContext("2d");

            //绘制矩形
            ctx.fillRect(200, 200, 100, 100);

            ctx.fillRect(100, 100, 100, 100);

            ctx.strokeRect(0, 0, 100, 100)

        }
        draw();
    </script>
</body>
```