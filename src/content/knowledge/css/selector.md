---
title: 'css选择器'
description: 'css使用的选择器'
category: 'css'
order: 1
pubDate: '2026-12-03'
---

## 一、基本选择器

- 通配符选择器
- 元素选择器
- 类选择器
- id选择器

### 1.1 通配符选择器

> 作用：选中所有的HTML元素

```css
*{
    margin:0;
    padding:0;
}
```

### 1.2 元素选择器

> 作用：为页面中某种元素设置同一样式

```css
h2{
    color:red;
}

p{
    font-size:60
}
```

### 1.3 类选择器

> 作用：根据元素的class值，来选中某些元素

```css
.container{
    color:red
}
```

- 注意点

> 1. 一个元素不能写多个class属性
>
> ```html
> <h1 class="a" class="b"></h1>
> ```
>
> 1. 一个元素的class属性，能写多个值，使用空格隔开
>
> ```html
> <h1 class="a b c"></h1>
> ```

### 1.4 id选择器

> 作用：根据元素id属性值，来精确选中某个元素

```css
#earthy{
    color:red
}
```

- 注意

1. 一个元素只能拥有一个id属性，多个元素的id属性值不能相同。
2. 一个元素可以拥有id和class属性。

## 二、复合选择器

1. 交集选择器
2. 并集选择器
3. 后代选择器
4. 子元素选择器
5. 兄弟选择器
6. 属性选择器
7. 伪类选择器
8. 伪元素选择器

### 2.1 交集选择器

> 作用：选中同时符合多个条件的元素

```css
/*选中类名为container的div元素*/
div.container{
    color:red;
}
```

- 注意

1. 有标签名，标签名必须写在前面。
2. 交集选择器不可能出现俩个元素选择器。

### 2.2 并集选择器

> 作用：选中多个选择器对用的元素，又称分组选择器

```css
#a,
.container,
p{
    font-size:40px;
}
```

### 2.3 后代选择器

> 作用：选中指定元素中，符合要求的后代元素

```css
/*选中ul中的所有li*/
ul li{
    color:red
}

/*选中ul中所以li中的a*/
ul li a{
    color:orange;
}
```

### 2.4 子代选择器

> 作用：选中指定元素中，符合要求的子元素

```css
/*div中的子代a元素*/
div>a{
    color:red
}
/*类名为persons的元素中的子代a元素*/
.persons>a{
    color:red;
}
```

### 2.5 兄弟选择器

- 相邻兄弟选择器

> 作用：选中指定元素后，符合条件的相邻兄弟元素

```css
div + p{
    color:red;
}
```

- 通用兄弟选择器

> 作用：选中指定元素后，符合条件的所有兄弟元素

```css
div~p{
    color:red;
}
```

### 2.6 属性选择器

> 作用: 选中属性值符合一定要求的元素

- 语法：
  - [属性名]  选中具有某个属性的元素
  - [属性名="值"]  选中包含某个属性，且属性值以指定值的元素
  - [属性名^="值"]  选中包含某个属性，且属性值以指定值开头的元素
  - [属性名$="值"]  选中包含某个属性，且属性值以指定值结尾的元素
  - [属性名*="值"]  选中包含某个属性，且属性值包含指定值元素

```css
/*选中具有title属性的元素*/
div[title]{
    color:red;
}
/*选中title属性值为finyou的元素*/
div[title="finyou"]{
    color:red;
}
/*选中title属性值以a开头的元素*/
div[title^="^a"]{
    color:red;
}

/*选中title属性值以u结尾的元素*/
div[title$="u"]{
    color:red;
}

/*选中title属性值包含g的元素*/
div[title*="g"]{
    color:red;
}
```

### 2.7 伪类选择器

> 作用：选中特殊状态的元素

#### 一、动态伪类选择器

1. :link 超链接未被访问的状态（a独有）
2. :visited 超链接访问过的状态（a独有）
3. :hover 鼠标悬停在元素上的状态
4. :active 元素激活状态
5. :focus 获取焦点的元素

#### 二、结构伪类

1. :first-child 所有兄弟元素中的第一个
2. :last-child 所有兄弟元素中的最后一个
3. :nth-child(n)  所有兄弟元素中第n个
4. :first-of-type 所有同类型兄弟元素中第一个
5. :last-of-type 所有同类型兄弟元素中的最后一个
6. :nth-of-type(n) 所有同类型兄弟元素中的第n个
7. :root 根元素
8. :empty 内容为空元素（空格也算内容）
9. only-child 选择没有兄弟的元素(独生)
10. only-of-type 选择没有同类兄弟元素

#### 三、否定伪类

:not(选择器)排除满足括号中条件的元素

#### 四、UI伪类

1. :checked被选中的复选框或单选框
2. :enable可用表单元素
3. :disabled 不可以的表单元素

#### 五、目标伪类

:target 选中锚点指定的元素

### 2.8 伪元素选择器

> 作用：选中元素中一些特殊位置位置

```css
/*选中元素中的第一个文字*/
p::first-letter{
    font-size:60px;
}

/*选中元素中的第一行文字*/
P::first-line{
    color:red;
}

/*鼠标选中的内容*/
p:selection{
    color:red
}

/**/
p:before{
    content:"finyou"
}
/*在元素最后面的位置，创建一个子元素*/
p:after{
    content:"finyou"
}
```

## 三、选择器的优先级

> 行类样式   ====> ID元素选择器 =====> 类选择器 =====> 元素选择器 =====> 通配符选择器

### 3.1 权重

计算方式：每个选择器，都可以计算出一组权重(a,b,c)

- a : ID选择器
- b: 类、伪类、属性选择器个数
- c : 元素、伪元素选择器个数。

> 特殊规则：!important 的权重，大于行内样式，大于所有选择器，权重最高！

