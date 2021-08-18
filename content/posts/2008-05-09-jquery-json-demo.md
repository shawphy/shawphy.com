---
title: jQuery JSON 简单demo
author: Shawphy
type: post
date: 2008-05-08T16:10:54+00:00
url: /2008/05/jquery-json-demo.html
views:
  - 6588
categories:
  - jQuery

---
今日整了半天好不容易把json搞定。。。。  
发帖留念一下。。。。  
demo地址：http://shawphy.com/demo/json/json.html

估计是一开始json 格式没搞对，

[quote]{  
"addressbook": {  
"name":"peter",  
"address":{  
"city":"New York",  
"street":"abc rd",  
"no":"1"  
}  
}  
}[/quote]

服务器端只管输出一个字符串即可，不用关心什么contentType啥的。

[quote] $(function() {  
$("#gj").click(function() {  
$.getJSON("json.asp",function(json) {  
alert(json.addressbook.address.city);  
})  
});  
$("#aj").click(function() {  
$.ajax({  
type:"post",  
url:"json.asp",  
dataType:"json",  
data:{abc:"ab"},  
success:function(json) {  
alert(json.addressbook.name);  
},  
error:function() {  
alert("error");  
}  
});  
});  
})  
[/quote]