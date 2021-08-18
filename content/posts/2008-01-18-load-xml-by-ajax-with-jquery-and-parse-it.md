---
title: 在jQuery中利用AJAX加载XML数据并解析
author: Shawphy
type: post
date: 2008-01-18T07:25:27+00:00
url: /2008/01/load-xml-by-ajax-with-jquery-and-parse-it.html
views:
  - 20831
categories:
  - jQuery

---
被cssrain翻了N多的关于AJAX加载XML的帖子尸体。。。。  
总结一下：

<span style="color: #0000ff;font-size:16px;">1,Content-Type<br /> </span>很多时候无法解析就是Content-Type的问题。  
如果本身就是xml文件，请跳过这一步  
动态生成的XML一定要将其设置为text/xml，否则默认就是text/html也就是普通的文本了。  
常见语言的Content-Type设置  
<coolcode lang="php">  
header(&#8220;Content-Type:text/xml&#8221;);    //php  
response.ContentType=&#8221;text/xml&#8221;   //asp  
response.setHeader(&#8220;ContentType&#8221;,&#8221;text/xml&#8221;);  //jsp</coolcode>

<span style="color: #0000ff;font-size:16px;">2，xml结构。</span>  
<span style="color: #ff0000;font-size:14px;">XML一定要封闭的，很重要！</span>  
例：  
错误的XML  
<coolcode lang="xml">  
<?xml version="1.0" encoding="UTF-8"?>

  
<name>zhangsan</name>  
<id>1</id>  
<name>lisi</name>  
<id>2</id>  
</coolcode>  
正确的  
<coolcode lang="xml">  
<?xml version="1.0" encoding="UTF-8"?>

  
<stulist>  
<student email="1@1.com">  
<name>zhangsan</name>  
<id>1</id>  
</student>  
<student email="2@2.com">  
<name>lisi</name>  
<id>2</id>  
</student>  
</stulist>  
</coolcode>

<span style="color: #0000ff;font-size:16px;">3,解析</span>  
这里引用macnie的  
遍历student（这里还是用上面那个XML，子节点是student)  
<coolcode lang="javascript">  
$.ajax({  
    url:&#8217;ajax.asp&#8217;,  
    type: &#8216;GET&#8217;,  
    dataType: &#8216;xml&#8217;,//这里可以不写，但千万别写text或者html!!!  
    timeout: 1000,  
    error: function(xml){  
        alert(&#8216;Error loading XML document&#8217;+xml);  
    },  
    success: function(xml){  
        $(xml).find(&#8220;student&#8221;).each(function(i){  
            var id=$(this).children(&#8220;id&#8221;); //取对象  
            var id_value=$(this).children(&#8220;id&#8221;).text(); //取文本  
            alert(id_value);//这里就是ID的值了。  
            alert($(this).attr(&#8220;email&#8221;)); //这里能显示student下的email属性。

            //最后么输出了，这个是cssrain的写法，貌似比macnie更JQ一点  
            $(&#8216;

  * 
&#8216;)  
                .html(id_value)  
                .appendTo(&#8216;ol&#8217;);  
        });  
    }  
});</coolcode>  
最后补充一条：<span style="color: #0000ff;font-size:16px;">保证服务器端是utf-8的编码，否则会乱码！</span>

好啦，完工了，其实也不复杂，对吧？