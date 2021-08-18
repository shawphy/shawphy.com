---
title: jQuery 中文文档XML版以及CHM版发布
author: Shawphy
type: post
date: 2009-01-29T15:03:52+00:00
url: /2009/01/jquery-doc-cn-xml-and-chm-released.html
views:
  - 8690
categories:
  - jQuery

---
我相信很多人在等待CHM版的发布。  
这次发布采用了XML版生成分散的文件。由于花了点时间在原先的HTML转XML上，以及一揪回家等因素，这次的CHM版姗姗来迟。但值得庆祝的是，以后的CHM版会很轻松地发布~

如果有兴趣看我如何把jQuery文档从HTML转成XML的，可以看这个[jqapi2xml][1]  
需要Firefox 1.5以上或者使用Mozilla Gecko 1.8以上引擎的浏览器或者其他直接支持[E4X][2]的浏览器才能使用。

新的XML版文档可以[点击查看XML版][3]。我简单写了一个XSL。其他同学如果有需要可以自行拿这个XML写其他的XSL。  
这里是[英文的XML版文档][4]。使用了同一个XSL，只是语言不同而已。可以发现这回不再是双语版了，对双语版有爱的同学我只能说对不起了，由于精力有限，无法同时维护中文版以及双语版中的英文部分。如果实在有爱，可以写脚本把上述英文版XML中说明加入中文的XML之中，并自行修改XSL。

最后，CHM版可以直接从Google Code下载：  
<http://code.google.com/p/jquery-api-zh-cn/downloads/list>

CHM版和XML版均提供查找更新功能~  
HTML版今日（2009-1-29）发布最后一版，增加2个函数以及修正些小问题。也可以从上面的地址下载。以后不再更新，请同学将收藏夹中的地址改成上述的XML版地址。

另，据测试下来，可能有些同学会出现点击任何页面都出现下载的情况。<del datetime="2009-02-05T12:26:44+00:00">如果这样请先使用HTML版。如果情况比较多，下一版将会采用XML+XSLT转HTML后再编译成CHM格式。</del><ins datetime="2009-02-05T12:26:44+00:00">据网友汇报，确认下HKEY_CLASSES_ROOT\.xml 下的Content Type是否是text/xml 再试试找到文件夹选项，文件类型里的XML处，点&#8221;还原&#8221;，可以解决这个问题</ins>

 [1]: http://jquery-api-zh-cn.googlecode.com/svn/trunk/jqapi2xml.html
 [2]: https://developer.mozilla.org/en/Core_JavaScript_1.5_Guide/Processing_XML_with_E4X
 [3]: http://jquery-api-zh-cn.googlecode.com/svn/trunk/xml/jqueryapi.xml
 [4]: http://jquery-api-zh-cn.googlecode.com/svn/trunk/xml/jQueryXMLDocs.xml