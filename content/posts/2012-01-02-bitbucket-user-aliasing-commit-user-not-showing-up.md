---
title: bitbucket上提交代码后用户名不显示链接问题
author: Shawphy
type: post
date: 2012-01-02T09:46:45+00:00
url: /2012/01/bitbucket-user-aliasing-commit-user-not-showing-up.html
views:
  - 10628
categories:
  - jQuery

---
一个不痛不痒的问题，就是在bitbucket上提交代码到代码仓库，总是不会在我的用户名上显示出链接来，简单搜索一下，没找到中文的信息，搜英文的，倒是很快找到这个 issue ： <https://bitbucket.org/site/master/issue/3394/user-aliasing-commit-user-not-showing-up>

原来很简单，他必须要在用户名里设置邮件才可以，  
以 username <email@example.com> 这样的形式设置用户名才可以。  
编辑~/.hgrc  
找到其中用户名的字段，改成如下的形式即可

`[ui]<br />
username = Shawphy <email@example.com>`

即可