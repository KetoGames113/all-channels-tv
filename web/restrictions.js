/* كل قواعد تقييد القنوات بمكان واحد */
var RESTRICT={
 /* قنوات مدفوعة (حسب الاسم) */
 pay:/\b(beIN|SSC|OSN|Sky Sports|Sky Cinema|HBO|ESPN|TNT Sports|DAZN|Canal\+|Netflix)/i,
 /* روابط تحتاج referrer أو user-agent ما يقدر المشغل يرسلها */
 stream:function(s){return!s.referrer&&!s.user_agent},
 /* قائمة حظر iptv-org + المحتوى الإباحي + المدفوعة */
 channels:function(blocklist){var bad={};blocklist.forEach(function(b){bad[b.channel]=1});
  return function(c){return!c.is_nsfw&&c.categories.indexOf('xxx')<0&&!bad[c.id]&&!RESTRICT.pay.test(c.name)}}
};
if(typeof module!=='undefined')module.exports=RESTRICT;
