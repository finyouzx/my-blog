---
title: 'axios 序列化操作'
description: 'Axios Params 序列化解决方案'
pubDate: '2026-12-12'
---

## Axios Params 序列化解决方案（paramsSerializer）

### 这篇笔记解决了什么问题？

- 前端传了数组/对象，后端却“收不到”或结构不对
```text
未序列化
http://localhost:7000/api/linkOutsourced?idList[]=1&idList[]=2

序列化
http://localhost:7000/api/linkOutsourced?idList=1&idList=2
```

- 同一个参数在不同接口上格式要求不一致（[]、下标、重复 key）

```js
qs.stringify({ a: [1, 2] }, { arrayFormat: 'repeat' })   // a=1&a=2
qs.stringify({ a: [1, 2] }, { arrayFormat: 'brackets' }) // a[]=1&a[]=2
qs.stringify({ a: [1, 2] }, { arrayFormat: 'indices' })  //  a[0]=1&a[1]=2
qs.stringify({ a: [1, 2] }, { arrayFormat: 'comma' })    // a=1%2C2
```

## paramsSerializer 是什么

``paramsSerializer 将 params 序列化成 URL query string``

- 作用对象：params
- 不作用于：data（请求体）、路径参数（如 /users/:id）
- 即使是 POST/PUT，只要传了 params，它也会生效

```text
https://localhost:7000/api/users?ids=1&ids=2&name=foo#top
└──────┬──────┘└──┬─┘└───┬───┘└────────┬────────┘└┬─┘
    协议+主机    端口    path        query string  fragment
```
==示例==

```js
axios.get("/url",{
    params:{
        ids:[1,2]
        name:"foo"
    }
})
```

### 如何实现以上同一参数格式不一样呢？

## Axios 内置三种序列化方式（数组）


### 1. a=1&a=2情况
> 后端按重复 key 解析数组

```js
axios.get("/url",{
    params:{
        ids:[1,2]
        name:"foo"
    },
     paramsSerializer: { indexes: null },
})

```


### 2. a[0]=1&a[1]=2情况
> 后端需要明确索引
```js
axios.get("/url",{
    params:{
        ids:[1,2]
        name:"foo"
    },
     paramsSerializer: { indexes: true },
})

```

### 3. a[]=1&a[]=2情况
> 常见 PHP/部分后端习惯（Axios 默认）
```js
axios.get("/url",{
    params:{
        ids:[1,2]
        name:"foo"
    },
     paramsSerializer: { indexes: false },
})

```