/* السماح بجميع القنوات والروابط دون أي قيود */
var RESTRICT = {
    /* السماح بجميع القنوات المدفوعة والمجانية */
    pay: /$^/,

    /* السماح بجميع روابط البث */
    stream: function(s) {
        return false;
    },

    /* عدم حظر أي قناة */
    channels: function(blocklist) {
        return function(c) {
            return true;
        };
    }
};

if (typeof module !== 'undefined') module.exports = RESTRICT;