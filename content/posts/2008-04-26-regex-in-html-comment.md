---
title: 多行正则替换子目录中HTML注释中的内容
author: Shawphy
type: post
date: 2008-04-25T20:59:38+00:00
url: /2008/04/regex-in-html-comment.html
views:
  - 5707
categories:
  - 其他

---
在虚拟机里的XP里写的，用于替换当前目录的子目录中HTML文件中特定的一段，用注释包起来的。  
最近做个项目菜单导航很麻烦，页面非常多，但又是纯静态的，超麻烦。所以写个来以后批量改菜单导航。当然也是因为我不喜欢用DW，而拼死用EP手工写代码的“恶果”。DW有模板的……

这个东西用了我当年写大ass2str的样式~  
正则用了JS，文件读写用VBS，请用文本编辑器保存为wsf后双击执行(windows scripting file)  
for win only。Linux达人我就对不住了。

[quote]<?XML version=&#34;1.0&#34; ?>

  
<job id="menu">  
<runtime>  
<description>  
 /\* \* 批量修改子目录中HTML的目录 \* \* Copyright (c) 2008 Shawphy (shawphy.com) \* Dual licensed under the MIT (MIT-LICENSE.txt) \* and GPL (GPL-LICENSE.txt) licenses. \* \* $Date: 2008-04-26 02:51:33 +0800 \* $Rev: 1 $ \* \*当前文件夹下子目录中的所有HTML文件中 \*<!-- menu begin --><!-- menu end --> \*之间的内容都将被替换成 \*当前文件夹下menu.txt文件的内容 \* \*注：要求所有文件为utf-8编码 \* \*/ </description>  
</runtime>  
  
  
</job>  
[/quote]  
JS写正则就是爽啊，VBS写文件读写也很爽~上面那个wsf文件还符合xml标准呢~