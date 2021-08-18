---
title: jQuery1.2选择器
author: Shawphy
type: post
date: 2008-01-18T08:10:44+00:00
url: /2008/01/jquery-12-selector.html
views:
  - 1977
categories:
  - jQuery

---
以下的文档根据官网1.2选择器汉化，并做相应的调整及加入了部份示例。  
由于实际使用中选择器在IE和非IE下会有不同的效果，请参照红色的字样。如有错误请及时联系我。  
绯雨汉化：<http://feiyu.asgard.cn>

## 基本选择器 {.sel_cate}

<table cellspacing="0" cellpadding="0" class="sel_table">
  <tr class="sel_line">
    <td class="sel_code">
      #myid
    </td>
    
    <td class="sel_return">
      返回: <jQuery对象>
    </td>
  </tr>
  
  <tr>
    <td class="sel_content" colspan="2">
      匹配一个id为myid的元素。
    </td>
  </tr>
  
  <tr class="sel_line">
    <td class="sel_code">
      element
    </td>
    
    <td class="sel_return">
      返回: <jQuery对象> 数组
    </td>
  </tr>
  
  <tr>
    <td class="sel_content" colspan="2">
      匹配所有的element元素
    </td>
  </tr>
  
  <tr class="sel_line">
    <td class="sel_code">
      .myclass
    </td>
    
    <td class="sel_return">
      返回: <jQuery对象> 数组
    </td>
  </tr>
  
  <tr>
    <td class="sel_content" colspan="2">
      匹配所有class为myclass的元素
    </td>
  </tr>
  
  <tr class="sel_line">
    <td class="sel_code">
      *
    </td>
    
    <td class="sel_return">
      返回: <jQuery对象> 数组
    </td>
  </tr>
  
  <tr>
    <td class="sel_content" colspan="2">
      匹配所有元素。<span class="feiyu_say">该选择器会选择文档中所有的元素，包括html，head，body</span>
    </td>
  </tr>
  
  <tr class="sel_line">
    <td class="sel_code">
      sel&#101;ctor1,sel&#101;ctor2,sel&#101;ctorN
    </td>
    
    <td class="sel_return">
      返回: <jQuery对象> 数组
    </td>
  </tr>
  
  <tr>
    <td class="sel_content" colspan="2">
      匹配所有满足sel&#101;ctor1或sel&#101;ctor2或sel&#101;ctorN的元素
    </td>
  </tr>
</table>

## 层次选择 {.sel_cate}

<table cellspacing="0" cellpadding="0" class="sel_table">
  <tr class="sel_line">
    <td class="sel_code">
      elementParent elementChild
    </td>
    
    <td class="sel_return">
      返回: <jQuery对象> 数组
    </td>
  </tr>
  
  <tr>
    <td class="sel_content" colspan="2">
      匹配elementParent下的所有子元素elementChild。<span class="feiyu_say">例如：$("div p") 选择所有div下的p元素</span>
    </td>
  </tr>
  
  <tr class="sel_line">
    <td class="sel_code">
      elementParent > elementChild
    </td>
    
    <td class="sel_return">
      返回: <jQuery对象> 数组
    </td>
  </tr>
  
  <tr>
    <td class="sel_content" colspan="2">
      匹配elementParent下的子元素elementChild。<span class="feiyu_say">例如：$("div>p") 选择所有上级元素为div的p元素</span>
    </td>
  </tr>
  
  <tr class="sel_line">
    <td class="sel_code">
      prev+next
    </td>
    
    <td class="sel_return">
      返回: <jQuery对象> 数组
    </td>
  </tr>
  
  <tr>
    <td class="sel_content" colspan="2">
      匹配prev同级之后紧邻的元素next。<span class="feiyu_say">例如：$("h1+div") 选择所有div同级之前为h1的元素（<h1 /><div />）</span>
    </td>
  </tr>
  
  <tr class="sel_line">
    <td class="sel_code">
      prev ~ siblings
    </td>
    
    <td class="sel_return">
      返回: <jQuery对象> 数组
    </td>
  </tr>
  
  <tr>
    <td class="sel_content" colspan="2">
      匹配prev同级之后的元素siblings。<span class="feiyu_say">例如：$("h1~div") 可以匹配（<h1 /><div /><div />）</span>
    </td>
  </tr>
</table>

## 基本滤镜 {.sel_cate}

<table cellspacing="0" cellpadding="0" class="sel_table">
  <tr class="sel_line">
    <td class="sel_code">
      :first
    </td>
    
    <td class="sel_return">
      返回: <jQuery对象>
    </td>
  </tr>
  
  <tr>
    <td class="sel_content" colspan="2">
      匹配第一个元素
    </td>
  </tr>
  
  <tr class="sel_line">
    <td class="sel_code">
      :last
    </td>
    
    <td class="sel_return">
      返回: <jQuery对象>
    </td>
  </tr>
  
  <tr>
    <td class="sel_content" colspan="2">
      匹配最后一个元素
    </td>
  </tr>
  
  <tr class="sel_line">
    <td class="sel_code">
      :not(sel&#101;ctor)
    </td>
    
    <td class="sel_return">
      返回: <jQuery对象> 数组
    </td>
  </tr>
  
  <tr>
    <td class="sel_content" colspan="2">
      匹配不满足sel&#101;ctor的元素
    </td>
  </tr>
  
  <tr class="sel_line">
    <td class="sel_code">
      :has(sel&#101;ctor)
    </td>
    
    <td class="sel_return">
      返回: <jQuery对象> 数组
    </td>
  </tr>
  
  <tr>
    <td class="sel_content" colspan="2">
      匹配包含满足sel&#101;ctor的元素。<span class="feiyu_say">此选择器为1.2新增</span>
    </td>
  </tr>
  
  <tr class="sel_line">
    <td class="sel_code">
      :even
    </td>
    
    <td class="sel_return">
      返回: <jQuery对象> 数组
    </td>
  </tr>
  
  <tr>
    <td class="sel_content" colspan="2">
      从匹配的元素集中取序数为偶数的元素。
    </td>
  </tr>
  
  <tr class="sel_line">
    <td class="sel_code">
      :odd
    </td>
    
    <td class="sel_return">
      返回: <jQuery对象> 数组
    </td>
  </tr>
  
  <tr>
    <td class="sel_content" colspan="2">
      从匹配的元素集中取序数为奇数的元素。
    </td>
  </tr>
  
  <tr class="sel_line">
    <td class="sel_code">
      :eq(index)
    </td>
    
    <td class="sel_return">
      返回: <jQuery对象> 数组
    </td>
  </tr>
  
  <tr>
    <td class="sel_content" colspan="2">
      从匹配的元素集中取第index个元素
    </td>
  </tr>
  
  <tr class="sel_line">
    <td class="sel_code">
      :gt(index)
    </td>
    
    <td class="sel_return">
      返回: <jQuery对象> 数组
    </td>
  </tr>
  
  <tr>
    <td class="sel_content" colspan="2">
      从匹配的元素中取序数大于index的元素
    </td>
  </tr>
  
  <tr class="sel_line">
    <td class="sel_code">
      :lt(index)
    </td>
    
    <td class="sel_return">
      返回: <jQuery对象> 数组
    </td>
  </tr>
  
  <tr>
    <td class="sel_content" colspan="2">
      从匹配的元素中取序数小于index的元素
    </td>
  </tr>
  
  <tr class="sel_line">
    <td class="sel_code">
      :header
    </td>
    
    <td class="sel_return">
      返回: <jQuery对象> 数组
    </td>
  </tr>
  
  <tr>
    <td class="sel_content" colspan="2">
      匹配所有的标题元素，例如h1，h2，h3&hellip;&hellip;hN。<span class="feiyu_say">此选择器为1.2新增</span>
    </td>
  </tr>
  
  <tr class="sel_line">
    <td class="sel_code">
      :animated
    </td>
    
    <td class="sel_return">
      返回: <jQuery对象> 数组
    </td>
  </tr>
  
  <tr>
    <td class="sel_content" colspan="2">
      匹配正在执行动画的元素。<span class="feiyu_say">此选择器为1.2新增</span>
    </td>
  </tr>
  
  <tr class="sel_line">
    <td class="sel_code">
      :empty
    </td>
    
    <td class="sel_return">
      返回: <jQuery对象> 数组
    </td>
  </tr>
  
  <tr>
    <td class="sel_content" colspan="2">
      匹配所有没有子元素（包括文本内容）的元素
    </td>
  </tr>
  
  <tr class="sel_line">
    <td class="sel_code">
      :parent
    </td>
    
    <td class="sel_return">
      返回: <jQuery对象> 数组
    </td>
  </tr>
  
  <tr>
    <td class="sel_content" colspan="2">
      匹配包含子元素（包含文本内容）的所有元素
    </td>
  </tr>
  
  <tr class="sel_line">
    <td class="sel_code">
      :contains(text)
    </td>
    
    <td class="sel_return">
      返回: <jQuery对象> 数组
    </td>
  </tr>
  
  <tr>
    <td class="sel_content" colspan="2">
      匹配所有含有text的元素
    </td>
  </tr>
  
  <tr class="sel_line">
    <td class="sel_code">
      :hidden
    </td>
    
    <td class="sel_return">
      返回: <jQuery对象> 数组
    </td>
  </tr>
  
  <tr>
    <td class="sel_content" colspan="2">
      匹配所有隐藏的元素，包含属性type值为hidden的元素
    </td>
  </tr>
  
  <tr class="sel_line">
    <td class="sel_code">
      :visible
    </td>
    
    <td class="sel_return">
      返回: <jQuery对象> 数组
    </td>
  </tr>
  
  <tr>
    <td class="sel_content" colspan="2">
      匹配所有非隐藏的元素
    </td>
  </tr>
</table>

## 子元素滤镜 {.sel_cate}

<table cellspacing="0" cellpadding="0" class="sel_table">
  <tr class="sel_line">
    <td class="sel_code">
      E:nth-child(index/even/odd/equation)
    </td>
    
    <td class="sel_return">
      返回: <jQuery对象> 数组
    </td>
  </tr>
  
  <tr>
    <td class="sel_content" colspan="2">
      匹配所有E在其父元素下满足（index/even/odd/equation）条件的集合。<span class="feiyu_say">注：下标从1开始</span>
    </td>
  </tr>
  
  <tr class="sel_line">
    <td class="sel_code">
      E:first-child
    </td>
    
    <td class="sel_return">
      返回: <jQuery对象> 数组
    </td>
  </tr>
  
  <tr>
    <td class="sel_content" colspan="2">
      匹配所有E在其父元素下是第一个子元素的集合。<span class="feiyu_say">例如：HTML（<div><p id="p1"></p></div><div><p id="p2"></p><p id="p3"></p></div>"），使用$("p:first-child")，选取：<p id="p1"></p><p id="p2"></p> </span>
    </td>
  </tr>
  
  <tr class="sel_line">
    <td class="sel_code">
      E:last-child
    </td>
    
    <td class="sel_return">
      返回: <jQuery对象> 数组
    </td>
  </tr>
  
  <tr>
    <td class="sel_content" colspan="2">
      匹配所有E在其父元素下是最后一个子元素的集合。<span class="feiyu_say">例如：同上的HTML，使用$("p:last-child")，选取：<p id="p1"></p><p id="p3"></p></span>
    </td>
  </tr>
  
  <tr class="sel_line">
    <td class="sel_code">
      E:only-child
    </td>
    
    <td class="sel_return">
      返回: <jQuery对象> 数组
    </td>
  </tr>
  
  <tr>
    <td class="sel_content" colspan="2">
      匹配所有E是其父元素的唯一子元素的集合。<span class="feiyu_say">例如：同上的HTML，使用$("p:only-child")，选取：<p id="p1"></p></span>
    </td>
  </tr>
</table>

## 表单滤镜 {.sel_cate}

<table cellspacing="0" cellpadding="0" class="sel_table">
  <tr class="sel_line">
    <td class="sel_code">
      :input
    </td>
    
    <td class="sel_return">
      返回: <jQuery对象> 数组
    </td>
  </tr>
  
  <tr>
    <td class="sel_content" colspan="2">
      匹配所有的input、textarea、sel&#101;ct、button
    </td>
  </tr>
  
  <tr class="sel_line">
    <td class="sel_code">
      :text
    </td>
    
    <td class="sel_return">
      返回: <jQuery对象> 数组
    </td>
  </tr>
  
  <tr>
    <td class="sel_content" colspan="2">
      匹配文本域。<span class="feiyu_say">注：在IE浏览器下，选择的对象是所有type属性为text的元素，在非IE浏览器下，选择的对象是input元素type属性为text的元素</span>
    </td>
  </tr>
  
  <tr class="sel_line">
    <td class="sel_code">
      :password
    </td>
    
    <td class="sel_return">
      返回: <jQuery对象> 数组
    </td>
  </tr>
  
  <tr>
    <td class="sel_content" colspan="2">
      匹配密码域。<span class="feiyu_say">注：在IE浏览器下，选择的对象是所有type属性为password的元素，在非IE浏览器下，选择的对象是input元素type属性为password的元素</span>
    </td>
  </tr>
  
  <tr class="sel_line">
    <td class="sel_code">
      :radio
    </td>
    
    <td class="sel_return">
      返回: <jQuery对象> 数组
    </td>
  </tr>
  
  <tr>
    <td class="sel_content" colspan="2">
      匹配单选按钮。<span class="feiyu_say">注：在IE浏览器下，选择的对象是所有type属性为radio的元素，在非IE浏览器下，选择的对象是input元素type属性为radio的元素</span>
    </td>
  </tr>
  
  <tr class="sel_line">
    <td class="sel_code">
      :checkbox
    </td>
    
    <td class="sel_return">
      返回: <jQuery对象> 数组
    </td>
  </tr>
  
  <tr>
    <td class="sel_content" colspan="2">
      匹配复选框。<span class="feiyu_say">注：在IE浏览器下，选择的对象是所有type属性为checkbox的元素，在非IE浏览器下，选择的对象是input元素type属性为checkbox的元素</span>
    </td>
  </tr>
  
  <tr class="sel_line">
    <td class="sel_code">
      :submit
    </td>
    
    <td class="sel_return">
      返回: <jQuery对象> 数组
    </td>
  </tr>
  
  <tr>
    <td class="sel_content" colspan="2">
      匹配提交按钮。<span class="feiyu_say">注：在IE浏览器下，选择的对象是所有type属性为submit的元素，在非IE浏览器下，选择的对象是input元素type属性为submit的元素和button元素type属性为空或为submit的元素</span>
    </td>
  </tr>
  
  <tr class="sel_line">
    <td class="sel_code">
      :image
    </td>
    
    <td class="sel_return">
      返回: <jQuery对象> 数组
    </td>
  </tr>
  
  <tr>
    <td class="sel_content" colspan="2">
      匹配图像域。<span class="feiyu_say">注：在IE浏览器下，选择的对象是所有type属性为image的元素，在非IE浏览器下，选择的对象是input元素type属性为image的元素</span>
    </td>
  </tr>
  
  <tr class="sel_line">
    <td class="sel_code">
      :reset
    </td>
    
    <td class="sel_return">
      返回: <jQuery对象> 数组
    </td>
  </tr>
  
  <tr>
    <td class="sel_content" colspan="2">
      匹配重置按钮。<span class="feiyu_say">注：在IE浏览器下，选择的对象是所有type属性为reset的元素，在非IE浏览器下，选择的对象是input或button元素type属性为reset的元素</span>
    </td>
  </tr>
  
  <tr class="sel_line">
    <td class="sel_code">
      :button
    </td>
    
    <td class="sel_return">
      返回: <jQuery对象> 数组
    </td>
  </tr>
  
  <tr>
    <td class="sel_content" colspan="2">
      匹配按钮。<span class="feiyu_say">注：在IE浏览器下，选择的对象是所有type属性为button的元素和元素名为button的元素，在非IE浏览器下，选择的对象是input元素type属性为button的元素和元素名为button的元素</span>
    </td>
  </tr>
  
  <tr class="sel_line">
    <td class="sel_code">
      :file
    </td>
    
    <td class="sel_return">
      返回: <jQuery对象> 数组
    </td>
  </tr>
  
  <tr>
    <td class="sel_content" colspan="2">
      匹配文件域。<span class="feiyu_say">注：在IE浏览器下，选择的对象是所有type属性为file的元素，在非IE浏览器下，选择的对象是input元素type属性为file的元素</span>
    </td>
  </tr>
  
  <tr class="sel_line">
    <td class="sel_code">
      :enabled
    </td>
    
    <td class="sel_return">
      返回: <jQuery对象> 数组
    </td>
  </tr>
  
  <tr>
    <td class="sel_content" colspan="2">
      匹配所有可用的元素。<span class="feiyu_say">注：即:not(:disabled)，参考:disabled的注释</span>
    </td>
  </tr>
  
  <tr class="sel_line">
    <td class="sel_code">
      :disabled
    </td>
    
    <td class="sel_return">
      返回: <jQuery对象> 数组
    </td>
  </tr>
  
  <tr>
    <td class="sel_content" colspan="2">
      匹配所有禁用的元素。<span class="feiyu_say">注：在非IE浏览器下，选择的对象是禁用的表单元素</span>
    </td>
  </tr>
  
  <tr class="sel_line">
    <td class="sel_code">
      :checked
    </td>
    
    <td class="sel_return">
      返回: <jQuery对象> 数组
    </td>
  </tr>
  
  <tr>
    <td class="sel_content" colspan="2">
      匹配所有被选中的表单。<span class="feiyu_say">注：在IE浏览器下，选择的对象是含有checked属性的所有元素</span>
    </td>
  </tr>
  
  <tr class="sel_line">
    <td class="sel_code">
      :sel&#101;cted
    </td>
    
    <td class="sel_return">
      返回: <jQuery对象> 数组
    </td>
  </tr>
  
  <tr>
    <td class="sel_content" colspan="2">
      匹配所有选择的表单。<span class="feiyu_say">注：在IE浏览器下，选择的对象是含有sel&#101;cted属性的所有元素</span>
    </td>
  </tr>
</table>

## 属性滤镜 {.sel_cate}

<table cellspacing="0" cellpadding="0" class="sel_table">
  <tr class="sel_line">
    <td class="sel_code">
      [attribute]
    </td>
    
    <td class="sel_return">
      返回: <jQuery对象> 数组
    </td>
  </tr>
  
  <tr>
    <td class="sel_content" colspan="2">
      匹配拥有attribute属性的元素
    </td>
  </tr>
  
  <tr class="sel_line">
    <td class="sel_code">
      [attribute=value]
    </td>
    
    <td class="sel_return">
      返回: <jQuery对象> 数组
    </td>
  </tr>
  
  <tr>
    <td class="sel_content" colspan="2">
      匹配属性attribute为value的元素
    </td>
  </tr>
  
  <tr class="sel_line">
    <td class="sel_code">
      [attribute!=value]
    </td>
    
    <td class="sel_return">
      返回: <jQuery对象> 数组
    </td>
  </tr>
  
  <tr>
    <td class="sel_content" colspan="2">
      匹配属性attribute不为value的元素
    </td>
  </tr>
  
  <tr class="sel_line">
    <td class="sel_code">
      [attribute^=value]
    </td>
    
    <td class="sel_return">
      返回: <jQuery对象> 数组
    </td>
  </tr>
  
  <tr>
    <td class="sel_content" colspan="2">
      匹配属性attribute的值以value开始的元素
    </td>
  </tr>
  
  <tr class="sel_line">
    <td class="sel_code">
      [attribute$=value]
    </td>
    
    <td class="sel_return">
      返回: <jQuery对象> 数组
    </td>
  </tr>
  
  <tr>
    <td class="sel_content" colspan="2">
      匹配属性attribute的值以value结尾的元素
    </td>
  </tr>
  
  <tr class="sel_line">
    <td class="sel_code">
      [attribute*=value]
    </td>
    
    <td class="sel_return">
      返回: <jQuery对象> 数组
    </td>
  </tr>
  
  <tr>
    <td class="sel_content" colspan="2">
      匹配属性attribute的值包含value的元素
    </td>
  </tr>
  
  <tr class="sel_line">
    <td class="sel_code">
      [sel&#101;ctor1][sel&#101;ctor2][sel&#101;ctorN]
    </td>
    
    <td class="sel_return">
      返回: <jQuery对象> 数组
    </td>
  </tr>
  
  <tr>
    <td class="sel_content" colspan="2">
      匹配满足属性选择器sel&#101;ctor1、sel&#101;ctor2、sel&#101;ctorN的元素
    </td>
  </tr>
</table>

[绯雨的天空][1]

 [1]: http://feiyu.asgard.cn