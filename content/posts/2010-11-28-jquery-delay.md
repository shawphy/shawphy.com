---
title: jQuery.delay()方法简介
author: Shawphy
type: post
date: 2010-11-27T16:41:23+00:00
url: /2010/11/jquery-delay.html
views:
  - 33763
categories:
  - jQuery

---
之所以说简介，就是因为这个方法真的很简单。这个方法从 jQuery 1.4 开始加入进来。中文文档中也早就有了，但是悄悄的添加进去的，很不起眼，不容易引起人的关注。

两年前写过一篇文章，[介绍一个叫wait的插件][1]，而在 jQuery 1.4中就把这个插件吸收进去了，成为了核心API了。

用法很简单，直接使用

$(&#8216;#foo&#8217;).slideUp(300).delay(800).fadeIn(400);

这样的一句话，就可以在两次动画之间间隔800毫秒了。非常方便。

他除了可以控制动画之外，还能控制自定义队列：

delay(duration, [queueName])

第二个参数就是设置队列名的，如果不填，默认就是动画队列 fx。

介绍完啦，非常简单把？如果有兴趣，可以看看[jQuery.delay()文档][2]，以及[jQuery中queue和dequeue的用法][3]，或者看看[如何自己写个控制队列][4]来了解基本原理。

 [1]: http://shawphy.com/2008/07/enabling-settimout-within-chained-functions-in-jquery.html
 [2]: http://shawphy.github.com/jquery-api/#delay
 [3]: http://shawphy.com/2009/04/how-to-use-queue-and-dequeue.html
 [4]: http://shawphy.com/2009/04/my-queue.html