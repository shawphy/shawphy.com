---
title: jQuery 1.2 API翻译至50%
author: Shawphy
type: post
date: 2008-01-19T07:37:14+00:00
url: /2008/01/jquery-12-api-cn-go-to-half.html
views:
  - 2201
categories:
  - jQuery

---
终于好不容易翻译到了50%了，发此文纪念一下。大家可以从 http://shawphy.com/jqueryapi/ 来查看  
中间肯定有不少BUG，可以在这里给我反馈。

翻译期间发现原来的1.1版中确实也有些小错误的。  
比如关于end()的翻译中，提到，如果前面的操作（对元素列表的状态）没有破坏性，则什么也不改变。  
实际上，如果前面的操作（对元素列表的状态）没有破坏性，<span style="color:blue">那就返回空集</span>

当然，在新版中，关于end()的用法讲的更加明确了

[quote]回到最近的一个"破坏性"操作之前。即，将匹配的元素列表变为前一次的状态。  
如果之前没有破坏性操作，则返回一个空集。所谓的"破坏性"就是指任何改变所匹配的jQuery元素的操作。这包括在 Traversing 中任何返回一个jQuery对象的函数&#8211;'add', 'andSelf', 'children', 'filter', 'find', 'map', 'next', 'nextAll', 'not', 'parent', 'parents', 'prev', 'prevAll', 'siblings' and 'slice'&#8211;再加上 Manipulation 中的 'clone'。[/quote]

注意，所有的wrap函数都不会改变原来选择的对象。

翻译真幸苦，接下来几天我将停止更新，大概到下个星期再开始更新这里。

BTW，我之所以说我翻译了50%，因为总共有6000多行，我翻译了3000行了。  
目前进度是Traversing之前的所有以及Traversing中Filtering和Chaining翻译掉了。

  * Core 95% 
  * Sel&#101;ctors 100% 
  * Attributes 100% 
  * Traversing 50% 
  * Manipulation 0% 
  * CSS 0% 
  * Events 0% 
  * Effetcs 0% 
  * Ajax 0% 
  * Utilities 0%