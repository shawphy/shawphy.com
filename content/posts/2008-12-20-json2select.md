---
title: json2select
author: Shawphy
type: post
date: 2008-12-20T05:57:17+00:00
url: /2008/12/json2select.html
views:
  - 15060
categories:
  - jQuery
tags:
  - JavaScript
  - jQuery
  - 插件

---
这是我之前为了[ThinkSNS][1]写的一个小工具。通过json生成无限联动的select。至少要求jQuery 1.2.3 以上，因为我用了data方法。  
[查看DEMO][2] [源文件][3] [min版][4]  
<coolcode lang="javascript">  
//构建如下json，t为列表框的text,v为列表框的value，s表示子一级对象  
var json=[  
{  
t:&#8221;欧洲某地&#8221;,  
v:&#8221;欧洲&#8221;  
},  
{  
t:&#8221;中国某地&#8221;,  
v:&#8221;中国&#8221;,  
s:[  
{  
t:&#8221;上海&#8221;,  
v:&#8221;上海&#8221;  
},  
{  
t:&#8221;云南某地&#8221;,  
v:&#8221;云南&#8221;,  
s:[  
{  
t:&#8221;大理&#8221;,  
v:&#8221;大理&#8221;  
}  
]  
}  
]  
},  
{  
t:&#8221;日本某地&#8221;,  
v:&#8221;日本&#8221;,  
s:[  
{  
t:&#8221;东京&#8221;,  
v:&#8221;东京&#8221;  
},  
{  
t:&#8221;北海道&#8221;,  
v:&#8221;北海道&#8221;,  
s:[  
{  
t:&#8221;北海道的某个地方&#8221;,  
v:&#8221;北海道的某个地方&#8221;  
}  
]  
}  
]  
}  
];  
//调用即可  
$(&#8220;#selectt&#8221;).json2select(json,[&#8220;中国&#8221;,&#8221;云南&#8221;,&#8221;大理&#8221;]);  
</coolcode>  
另外，如果用1.2.1的也想用的话，可以手动提取1.2.6里的data方法，或者简单用下面的模拟一下即可  
<coolcode lang="javascript">  
(function($) {  
$.fn.data=function(key,value) {  
return $.data(this[0],key,value);  
}  
})(jQuery);  
</coolcode>

**update:**  
附： [全国城市数据][5]  
并且更新到了 1.0.1版。以前下载的同学可以重新下载一份。

 [1]: http://www.thinksns.com
 [2]: http://shawphy.googlecode.com/svn/javascript/json2select/json2select.html
 [3]: http://shawphy.googlecode.com/svn/javascript/json2select/json2select.js
 [4]: http://shawphy.googlecode.com/svn/javascript/json2select/json2select.min.js
 [5]: http://shawphy.com/2009/07/json2select-data-of-city.html