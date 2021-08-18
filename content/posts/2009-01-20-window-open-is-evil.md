---
title: 万恶的弹窗广告
author: Shawphy
type: post
date: 2009-01-19T19:30:05+00:00
url: /2009/01/window-open-is-evil.html
views:
  - 10897
categories:
  - jQuery

---
或许是我孤陋寡闻，但我在国内第一次看到弹窗的复兴是从淘宝开始的。在各大浏览器纷纷将未经用户交互而弹出的广告封杀的时候，淘宝采用了给document绑定click事件的方式调用window.open来弹出广告。

当然，淘宝还算文明，弹窗放到了后头，并且似乎一天只弹一次。我这里也不是为了谴责淘宝的前端们，也能理解他们也实属无奈。

自从那时起，神州大地便四处开花。各个网站的站长似乎找到了救命稻草，弹窗广告又活了！大有“我胡汉三又回来啦”的气势。我见过最离谱的是直接给document的mousemove事件帮上弹窗广告，你鼠标只要移到页面内就会弹窗！而不像淘宝那样等你点击了才弹窗。

**注意**，我写此文的并非告诉各位同学新式弹窗的秘诀。相信各位同学也都是非常反感弹窗的。如果哪位擅自将上述秘籍用于实际项目必将遭受广大群众的谴责！请三思。

此问真正的缘由是：近日我经常光顾一些垃圾站点，弹窗之猖獗实属罕见，一怒之下写了脚本将window.open劫持，看谁还敢弹广告~嗯哼~  
<img loading="lazy" src="http://lh4.ggpht.com/_w9fDbmNNpNc/SXTcoW7i8XI/AAAAAAAAAIY/MZqYSks21rM/s800/%E5%85%A8%E5%B1%8F%E6%8D%95%E8%8E%B7%202009-01-20%20040211.jpg" alt="" width="594" height="63" />  
<!--more-->

  
Firefox 3 + Greasemonkey  
[点击查看/安装][1]

想了解更多Greasemonkey，请猛击[深入浅出 Greasemonkey][2]

 [1]: http://shawphy.googlecode.com/svn/Greasemonkey/nowindowopen.user.js
 [2]: http://www.firefox.net.cn/dig/