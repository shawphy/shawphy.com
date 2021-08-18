---
title: json2select的全国城市数据
author: Shawphy
type: post
date: 2009-07-28T11:03:28+00:00
url: /2009/07/json2select-data-of-city.html
views:
  - 15068
categories:
  - jQuery

---
去年写过一个小插件，[json2select][1] 一直想要转换出配套的数据，但总有这样那样的问题之后，终于拖到了现在。  
好在一切悲剧的日子已经过去了，新时代已经来临。[猛击这里][2]  
三级联动，直辖市精确到城镇街道，一般城市到达区。强烈推荐。

这一切都要感谢 [Asfman][3] ，辛勤的工作，当然也少不了感谢搜狐白社会，是他们提供了这么好的数据，也要感谢我们伟大祖国，我们中华民族地大物博，省市也很多……

这套数据有100K多一点，但可以想办法压缩  
把其中重复字符串替换掉，把街道替换成j，市替换成s，区替换成q，都可以减少文件体积。要用的时候先用正则替换后，再eval执行字符串就能得到数据了，可以达到68K左右  
另外，保存成gb2312的话也可以减小体积。目前我手头的是52K左右大小了。但可能导致乱码，慎用。

进一步，如果通过词频分析，找出重复最多的前20个，替换的话，相信可以把体积维持在30K以下了。但手头没工具，最近也很忙，所以大家自己发挥吧。  
我粗略压缩后的东西我就不单独发布了。

**update:**  
在热心网友 [Noker][4] （虽然截止到目前位置似乎博客里还空着）的帮助下，已经把这套数据压缩到只有30K左右了。太棒了！  
大家可以到 [移步到这里下载][5] 对应的数据，以及查看demo

**update:**  
网友fantasy提出一个潜在的bug，由于这套数据中只有 标题 子元素 而没有对应的value值，所以后台无法获取到。为此需要修改一下源文件创建option的那一行  
<coolcode><option value='"+sd.v+"'</coolcode>  
改成  
<coolcode><option value='"+(sd.v||sd.t)+"'</coolcode>  
即可  
或者重新[下载1.0.1版][1]即可

 [1]: http://shawphy.com/2008/12/json2select.html
 [2]: http://shawphy.com/down/areaJson.rar
 [3]: http://www.cnitblog.com/asfman/
 [4]: http://www.cnweb.org/
 [5]: http://www.cnweb.org/down/areajson/