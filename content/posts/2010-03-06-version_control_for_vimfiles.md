---
title: 用版本控制工具管理VIM配置文件和插件
author: Shawphy
type: post
date: 2010-03-06T13:45:19+00:00
url: /2010/03/version_control_for_vimfiles.html
views:
  - 7526
categories:
  - jQuery

---
方便多台电脑，以及不同系统之间同步VIM配置文件

如果在win下，把配置写到 vimfiles/vimrc  
如果在linux下，就是把配置写在 ~/.vim/vimrc 里

然后原先的_vimrc 或者 ~/.vimrc 文件里写入下面这句话  
`runtime vimrc`  
这句话会载入运行时中第一个叫做vimrc的文件

如果你有gvimrc文件，则跟上面一样操作

然后只需要对 vimfiles 文件夹进行版本控制就可以了，  
换到其他系统，比如 linux 和 mac 下，也只需要在 ~/.vim/下面 update 就可以了

参考：  
[http://vim.wikia.com/wiki/Version\_Control\_for_Vimfiles][1]

P.S. 中文资料比较匮乏，先前我使用的是source的方法。  
后来用了英文关键字搜索才找到算是官方的wiki的，发现了这个runtime命令。  
不得不说，vim作者考虑的很详尽，不愧是发展了<del datetime="2010-03-06T13:53:34+00:00">几十年</del><ins datetime="2010-03-06T13:53:34+00:00">近20年</ins>的编辑器了。

附：  
我的vimfiles，还很原始，配置中，尚未能用于生产。全中文注释，仅供参考。  
<http://bitbucket.org/shawphy/vimfiles/src/>

 [1]: http://vim.wikia.com/wiki/Version_Control_for_Vimfiles