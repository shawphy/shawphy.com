---
title: jQuery的浏览器兼容性策略
author: Shawphy
type: post
date: 2008-05-03T01:43:40+00:00
url: /2008/05/jquery-fix-the-event-model-in-ie.html
views:
  - 9316
categories:
  - jQuery

---
之前写过一篇日志（http://shawphy.com/article.asp?id=34），说FF没有cancelBubble，所以要做兼容，其实多虑了，JQ已经为我们做好兼容性了。  
也就是说，要阻止冒泡，直接使用  
$("a").click(function(e) {  
e.stopPropagation();  
})  
这样即可。  
她还修正了preventDefault ,target ,relatedTarget,pageX/Y,event.which(确定按了键盘或者鼠标上的哪个按键。)

多的不说，大家自己看代码吧(jQuery 1.2.3 /line:2093-2149)

[quote] fix: function(event) {  
// store a copy of the o&#114;iginal event object  
// and clone to set read-only properties  
var o&#114;iginalEvent = event;  
event = jQuery.extend({}, o&#114;iginalEvent);

// add preventDefault and stopPropagation since  
// they will not work on the clone  
event.preventDefault = function() {  
// if preventDefault exists run it on the o&#114;iginal event  
if (originalEvent.preventDefault)  
o&#114;iginalEvent.preventDefault();  
// otherwise set the returnValue property of the o&#114;iginal event to false (IE)  
o&#114;iginalEvent.returnValue = false;  
};  
event.stopPropagation = function() {  
// if stopPropagation exists run it on the o&#114;iginal event  
if (originalEvent.stopPropagation)  
o&#114;iginalEvent.stopPropagation();  
// otherwise set the cancelBubble property of the o&#114;iginal event to true (IE)  
o&#114;iginalEvent.cancelBubble = true;  
};

// Fix target property, if necessary  
if ( !event.target )  
event.target = event.srcElement || document; // Fixes #1925 wh&#101;re srcElement might not be defined either

// check if target is a textnode (safari)  
if ( event.target.nodeType == 3 )  
event.target = o&#114;iginalEvent.target.parentNode;

// Add relatedTarget, if necessary  
if ( !event.relatedTarget && event.fromElement )  
event.relatedTarget = event.fromElement == event.target ? event.toElement : event.fromElement;

// Calculate pageX/Y if missing and clientX/Y available  
if ( event.pageX == null && event.clientX != null ) {  
var doc = document.documentElement, body = document.body;  
event.pageX = event.clientX + (doc && doc.scrollLeft || body && body.scrollLeft || 0) &#8211; (doc.clientLeft || 0);  
event.pageY = event.clientY + (doc && doc.scrollTop || body && body.scrollTop || 0) &#8211; (doc.clientTop || 0);  
}

// Add which for key events  
if ( !event.which && ((event.charCode || event.charCode === 0) ? event.charCode : event.keyCode) )  
event.which = event.charCode || event.keyCode;

// Add metaKey to non-Mac browsers (use ctrl for PC's and Meta for Macs)  
if ( !event.metaKey && event.ctrlKey )  
event.metaKey = event.ctrlKey;

// Add which for click: 1 == left; 2 == middle; 3 == right  
// Note: button is not normalized, so don't use it  
if ( !event.which && event.button )  
event.which = (event.button & 1 ? 1 : ( event.button & 2 ? 3 : ( event.button & 4 ? 2 : 0 ) ));

return event;  
},  
[/quote]