---
title: 自动刷新浏览器 for IE 的脚本
author: Shawphy
type: post
date: 2010-06-14T18:24:47+00:00
url: /2010/06/auto-refresh-page-script-for-ie.html
views:
  - 8338
categories:
  - jQuery

---
[上回说到][1]，可以设置好编辑器，让编辑器保存的时候自动生成文件。  
对于firefox已经有一个扩展了，而对于ie则没这么容易了。  
庆幸的是，我测试IE6通常是在虚拟机里的。这就带来了极大的便利。具体方法是：

  1. 虚拟机中共享一个文件夹
  2. 让编辑器在保存时在那个文件夹中写入文件
  3. 在虚拟机中允许一段脚本来检测文件
  4. 如果检测到文件，则刷新浏览器，并删除文件

具体的脚本如下，保存成vbs文件即可。  
<coolcode lang="javascript">  
var WshShell = WScript.CreateObject(&#8220;WScript.Shell&#8221;),  
fso = new ActiveXObject(&#8220;Scripting.FileSystemObject&#8221;);  
while(!(fso.FileExists(&#8220;c:\\tmp\\stop&#8221;))){  
WScript.Sleep(100);  
if (fso.FileExists(&#8220;c:\\tmp\\refresh.ie6&#8221;)) {  
try {  
fso.DeleteFile(&#8220;c:\\tmp\\refresh.ie6&#8221;);  
}  
catch (e) {  
}  
WshShell.SendKeys(&#8220;{F5}&#8221;);  
}  
}  
fso.DeleteFile(&#8220;c:\\tmp\\stop&#8221;);  
</coolcode>

这段脚本的目的就是每0.1秒检测一下c:\tmp\下是否存在refresh.ie6文件。如果存在就发送F5来刷新页面。  
如果存在c:\tmp\stop文件，则结束这个脚本。

这对于用虚拟机测试浏览器兼容性的开发人员特别有用。

 [1]: http://shawphy.com/2010/02/auto-refresh-page-after-saving-file.html