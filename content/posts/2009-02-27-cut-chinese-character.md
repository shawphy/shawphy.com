---
title: 限定字符长度，截断中文字符
author: Shawphy
type: post
date: 2009-02-27T11:28:13+00:00
url: /2009/02/cut-chinese-character.html
views:
  - 9891
categories:
  - jQuery

---
今日遇到个麻烦事。input限定输入字节数是8，中文自然算两个字节。本来一路顺利，keyup keydown keypress事件挨个试过去，把中文用正则替换成两个英文字符，超过8的就return false。ie下表现超级完美。  
这个时侯Firefox下麻烦事就开始了，ie下，中文输入法状态下他也是能捕获键盘事件的。但ff下却无法捕获输入法状态下的键盘事件，比如我搜狗，他只能识别到最后那次空格……一恼火，干脆换条思路，直接截断字符来解决。效果感觉还行，总比没有好，此方法也适用于复制进去的文本。

<coolcode lang="javascript">  
$(&#8220;input&#8221;).bind(&#8220;keyup&#8221;,function() {  
var str=this.value;  
while (str.replace(/[^\x00-\xFF]/g,&#8221;aa&#8221;).length>8) {  
str=str.substr(0,str.length-1);  
}  
this.value=str;  
});  
</coolcode>  
代码很简单，也很安全。想封装成其他形式请自便。

我这里用的是减法，对于input这种很合适。因为不会多出去很多字符的。  
[这里][1]我事后搜到一个做加法的，也不错，可以参考一下。只是不建议像他这样直接给原生对象做扩展，容易冲突。放到自己的私有对象下会比较好。

 [1]: http://www.cnblogs.com/PatrickChen/archive/2008/10/17/1313250.html