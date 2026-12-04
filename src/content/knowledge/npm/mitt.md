---
title: 'mitt的基本使用'
description: '实现事件的订阅与发布'
category: 'npm'
order: 2
pubDate: '2026-12-05'
---

## 一、认识mitt

> Mitt是一个超级迷你的JavaScript库（只有200字节左右！），专门用来实现事件总线功能。

### 三大优势

- 只有三个核心方法
- 超轻量,几乎不增加项目提交
- 跨框架通用

## 二、什么是事件总线
>它是一种通信机制，基于发布/订阅模式实现松耦合的异步通信,在Vue中一种用于组件间通信的技术，它允许组件之间通过一个全局的事件中心进行消息传递，而不需要直接的父子关系或者复杂的嵌套。

``手写订阅与发布``

```js
export default class EventEmitter {

    constructor() {
        this._event = new Map()
    }

    /**
     * 订阅
     */
    on(event, cb) {
        if (typeof cb !== 'function') {
            throw new TypeError("cb不是一个函数")
        }

        let list = this._event.get(event)

        if (!list) {
            list = []
            this._event.set(event, list)
        }

        list.push(cb)
    }


    /**
     * 发布
     */

    emit(event, ...args) {
        const list = this._event.get(event);
        if (!list || list.length === 0) return false;

        // 拷贝一份再遍历：handler 内部可能 on/off 修改原数组，
        // 直接遍历会导致"漏执行"或"死循环"
        for (const fn of list.slice()) {
            try {
                fn.apply(this, args);
            } catch (err) {
                // 错误隔离：一个监听器抛错不能影响后续监听器
                console.error(`error in "${String(event)}" handler:`, err);
            }
        }
        return true;
    }
}
```

## 三、基本使用

``安装``

```npm
npm i mitt
```


``创建事件总线``

在src目录下新建utils/eventBus.js文件：
```js
// 引入mitt库
import mitt from 'mitt'

// 创建事件总线实例并导出
const eventBus = mitt()

export default eventBus
```


``使用``

```js

// 订阅事件
eventBus.on('user:login', (data) => {
  console.log('收到新关键词：', data)
  // 这里写处理逻辑
})

// 发布订阅
eventBus.emit('user:login', '夏季连衣裙')


// 取消订阅（通常在组件卸载时）
eventBus.off('user:login', handleKeywordChange)

```

## 四 规范

1.内存泄漏问题

- 组件卸前，取消订阅，方式组件以卸载也能收到订阅

2.事件名称规范

- 使用user:login而不是 change,防止相同事件相充

3.数据格式统一

```js
// 推荐
eventBus.emit('user:login', { id: 1, name: 'finyou' })

// 不推荐
eventBus.emit('user:login', 1, 'finyou')
```


