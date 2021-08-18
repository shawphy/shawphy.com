---
title: 当心多余的逗号
author: Shawphy
type: post
date: 2009-03-13T15:01:23+00:00
url: /2009/03/remove-comma.html
views:
  - 16558
categories:
  - jQuery

---
今天看到jQuery Blog更新了 [THIS WEEK IN JQUERY, VOL. 1][1] 。里边提到一个tip ，说道经常有人问为啥写的代码在IE中运行错误，在其他浏览器下都能跑，原因是因为：  
<coolcode lang="javascript">  
var foo = {  
bar: &#8216;ice cream&#8217;,  
baz: &#8216;luhrmann&#8217;, // <-- get rid of that comma! } </coolcode>

对，就是多了个逗号。  
我哑然一笑~  
我昨天也正巧碰到了同样的情况，我firefox下运行一切正常，跑到同事的ie下就报错。回来查了半天才知道原来是多了个逗号。  
有时候删除几个属性的时候就会忘了删除最后一个逗号了~~

BTW:我修复并保证在IE下正常运行后，同事的遨游下依然惊爆3个错误……我无视他了……罪过罪过……（遨游难道不是IE的马甲了么？）

 [1]: http://blog.jquery.com/2009/03/13/this-week-in-jquery-vol-1/