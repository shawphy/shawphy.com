---
title: 更新升级PJBlog中的FCKEditor
author: Shawphy
type: post
date: 2008-03-18T17:53:36+00:00
url: /2008/03/upgrade-fckeditor.html
views:
  - 1803
categories:
  - 本站动态

---
面对PJ自带那个不知猴年马月前的FCK我只能说抱歉，

无奈之下，看到[FCK][1]出了2.6BETA，真速度啊，前几天才是2.5，已经出了2.5.1又到2.6BETA了，看到2.6有了不少bugfix自然决定使用之

更新过程发现异常简单

仅仅是：覆盖原PJ的fckeditor文件夹，即可

&nbsp;

可选操作

1，删除php,aspx,py之类的文件

2，删除editorlang下其他语言文件

2，fckconfig.js中FCKConfig.SkinPath = FCKConfig.BasePath + &#8216;skins/office2003/&#8217; ;

3，FCKConfig.DefaultLanguage&nbsp;&nbsp;&nbsp; &nbsp;&nbsp;&nbsp; = &#8216;zh-cn&#8217; ;

4，var _FileBrowserLanguage&nbsp;&nbsp;&nbsp; = &#8216;asp&#8217; ;&nbsp;&nbsp;&nbsp; // asp | aspx | cfm | lasso | perl | php | py  
var _QuickUploadLanguage&nbsp;&nbsp;&nbsp; = &#8216;asp&#8217; ;&nbsp;&nbsp;&nbsp; // asp | aspx | cfm | lasso | perl | php | py

5，fckeditor.asp中&nbsp;&nbsp;&nbsp; &nbsp;&nbsp;&nbsp; sHeight&nbsp;&nbsp;&nbsp; &nbsp;&nbsp;&nbsp; &nbsp;&nbsp;&nbsp; = "400"

6，删除editorfilemanagerconnectors中其他php之类的文件夹

7，editorfilemanagerconnectorsaspconfig.asp中，ConfigIsEnabled = True  
ConfigUserFilesPath = "/attachments/" 

好了，已经可以完美运行了~

 [1]: http://www.fckeditor.net