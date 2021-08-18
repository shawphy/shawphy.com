---
title: 位于p最开始的span设置text-indent影响p的整个第一行，反继承
author: Shawphy
type: post
date: 2008-06-11T03:08:00+00:00
url: /2008/06/text-indent-p-span.html
views:
  - 5131
categories:
  - CSS

---
今天遇到这个问题  
描述起来也蛮麻烦的  
搜也搜不到，所以问了群里的朋友，  
感谢<a target="_blank" href="http://rlog.cn">Robin</a>还有$一揪就出来，  
他俩对此问题进行了深入的讨论，  
感谢他们细心解答，真相才得以水落石出。  
最后本文采用了$一揪就出来的方法：

如下代码  
<coolcode lang="html">

<span class="imgblock">这里看不见，确可以复制到</span>选中前边的框子，然后复制吧。  
你可以复制所有本文

</coolcode>

给最开始的span设置了text-indent属性之后，导致了整个父元素p的text-indent属性  
IE6/7都确认有这个bug，可以说是一种反继承。

解决的方法是多一个标签,避开问题多多的text-indent，  
设置内层标签的行高,以及padding-left。就能够大致解决问题了。  
即保证了效果，也保证了文本的不丢失，为残障人士，搜索引擎，以及想要复制文章的人给予方便。  
至少可以不用空格了，使用空格虽然可以轻松达到效果，无需使用text-indent了，但这显然不好。

<coolcode lang="html">

<span class="imgblock"><strong class="aaa">这里看不见，确可以复制到。</strong></span>选中前边的框子，然后复制吧  
你可以复制所有本文

</coolcode>