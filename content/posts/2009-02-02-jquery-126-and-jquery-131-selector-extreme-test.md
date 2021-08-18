---
title: jQuery 1.2.6和jQuery 1.3.1的特殊字符选择器极限测试
author: Shawphy
type: post
date: 2009-02-01T16:42:22+00:00
url: /2009/02/jquery-126-and-jquery-131-selector-extreme-test.html
views:
  - 5017
categories:
  - jQuery

---
心血来潮，把键盘上能按出来的特殊字符都按了个遍  
依次是：  
~\`!@#$%^&*()_+{}|&#8221;:?><,./;'[]\ 其中<和"不能放到id里，页面显示不全之外其他都可以哦~ 分别放在中间，结尾和开头，比如te[st、te[、[st这种。 好孩子不要学哦~ 附[W3C规定][1]：

> ID and NAME tokens must begin with a letter ([A-Za-z]) and may be followed by any number of letters, digits ([0-9]), hyphens (&#8220;-&#8220;), underscores (&#8220;_&#8221;), colons (&#8220;:&#8221;), and periods (&#8220;.&#8221;).

> ID和NAME必须由字母([A-Za-z]) 开头，之后可以跟任意数量的字母、数字([0-9])、短横(&#8220;-&#8220;)、下划线(&#8220;_&#8221;)、冒号(&#8220;:&#8221;)和点(&#8220;.&#8221;)。

实验结果表明，jQuery 1.3.1的选择器对于这些BT的特殊字符没有jQuery 1.2.6强劲，jQuery 1.2.6基本上是getElementById能搞定的他都能搞定，而1.3.1中的Sizzle选择器却没这么强悍，当然这纯属测试而已，同时提醒各位同学，一定要尊崇标准啊……不要随便乱来……我知道某些会输出诸如foo[bar]之类的ID，不可取啊，不符合标准的啊……虽然#foo\\[bar\\]是能成功匹配的，但#foo\\[bar就不行。总之注意别用这些离奇的符号做ID就差不多不会有问题了。

测试页面在这里：  
<http://shawphy.com/demo/selector/jQuery-1-2-6-selector-test.html>  
<http://shawphy.com/demo/selector/jQuery-1-3-1-selector-test.html> 

测试结果，  
1.2.6:三个失败

te\st  
te\  
\st

1.3.1:一坨……

te~st  
te(st  
te+st  
te[st  
te\st  
te>st  
te,st  
te~  
te(  
te+  
te[  
te\  
te>  
te,  
~st  
(st  
+st  
[st  
\st  
>st  
,st  
<ins datetime="2009-02-02T10:42:20+00:00">================<br /> 在<a href="http://groups.google.com/group/jquery-dev/browse_thread/thread/146f18ee5ea7639e">dev maillist</a>发了邮件，John大回复说似乎可以解决，期待一下吧。</ins>  
<ins datetime="2010-08-13T07:18:37+00:00">================<br /> 这个bug已经在1.3.2中修复，1.4.2中也通过了测试。<br /> <a href="http://shawphy.com/demo/selector/jQuery-1-3-2-selector-test.html">http://shawphy.com/demo/selector/jQuery-1-3-2-selector-test.html</a><br /> </ins>

 [1]: http://www.w3.org/TR/html4/types.html#h-6.2