---
title: 快速更新Chromium
author: Shawphy
type: post
date: 2010-09-06T14:50:57+00:00
url: /2010/09/fast-update-chromium.html
views:
  - 7482
categories:
  - jQuery

---
最近觉得Chrome Dev用的不爽，开始用Chromium了。自动更新是个问题。每天都有好几个Nightly版，总是下载更新很烦人。他又不会自己更新。折腾了一下，写个批处理文件，结合着wget和unzip，搞定。每隔几天运行一下，就可以下载最新编译版了。  
唯一的限制条件是，这个Chromium必须放在名为chrome-win32的目录中，不过也无所谓了。够用了。  
把下面的代码保存成 bat 文件，放在chrome-win32中。同时下载个[wget][1]和[unzip][2]。我系统里莫名的自带了，不知道是哪个软件里带进来的。  
这方面想想还是mac下或者linux下比较爽。windows这种东西的缺失非常的傻X

直接使用下面的批处理就可以自动下载并安装最新的Chromium了，就算以前没装过也行。

<coolcode lang="bat">  
@echo off  
del chrome-win32.zip  
wget http://build.chromium.org/f/chromium/snapshots/Win/LATEST  
set/p=wget http://build.chromium.org/f/chromium/snapshots/Win/<nul>tmp.bat  
type LATEST>>tmp.bat  
echo /chrome-win32.zip>>tmp.bat  
del LATEST  
call tmp.bat  
del tmp.bat  
taskkill /F /IM chrome.exe > nul  
ping 127.0.0.1  
unzip -o chrome-win32.zip -d ../  
pause  
</coolcode>

 [1]: http://users.ugent.be/~bpuype/wget/
 [2]: http://gnuwin32.sourceforge.net/packages/unzip.htm