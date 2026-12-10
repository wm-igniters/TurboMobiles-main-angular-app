export const expressionData = {
    "Variables.wsGetPhonesList.dataSet": [function(_plus, _minus, _isDef, getPPVal, _ppc, _ctx, locals) {
            "use strict";
            var v0, v1, v2, v3, ctx;
            v0 = Object.assign({}, locals);
            Object.setPrototypeOf(v0, _ctx);
            ctx = v0;
            v1 = ctx && ctx.Variables;
            v2 = v1 && v1.wsGetPhonesList;
            v3 = v2 && v2.dataSet;
            return v3;
        },
        []
    ],
    "Variables.wsGetPhonesList": [function(_plus, _minus, _isDef, getPPVal, _ppc, _ctx, locals) {
            "use strict";
            var v0, v1, v2, ctx;
            v0 = Object.assign({}, locals);
            Object.setPrototypeOf(v0, _ctx);
            ctx = v0;
            v1 = ctx && ctx.Variables;
            v2 = v1 && v1.wsGetPhonesList;
            return v2;
        },
        []
    ],
    "!onDemandLoad": [function(_plus, _minus, _isDef, getPPVal, _ppc, _ctx, locals) {
            "use strict";
            var v0, v1, ctx;
            v0 = Object.assign({}, locals);
            Object.setPrototypeOf(v0, _ctx);
            ctx = v0;
            v1 = ctx && ctx.onDemandLoad;
            v1 = !v1;
            return v1;
        },
        []
    ],
    "item.baseImage": [function(_plus, _minus, _isDef, getPPVal, _ppc, _ctx, locals) {
            "use strict";
            var v0, v1, v2, ctx;
            v0 = Object.assign({}, locals);
            Object.setPrototypeOf(v0, _ctx);
            ctx = v0;
            v1 = ctx && ctx.item;
            v2 = v1 && v1.baseImage;
            return v2;
        },
        []
    ],
    "item.company+' '+item.name": [function(_plus, _minus, _isDef, getPPVal, _ppc, _ctx, locals) {
            "use strict";
            var v0, v1, v2, v3, v4, v5, v6, ctx;
            v0 = Object.assign({}, locals);
            Object.setPrototypeOf(v0, _ctx);
            ctx = v0;
            v1 = ctx && ctx.item;
            v2 = v1 && v1.company;
            v3 = _plus(v2, " ");
            v4 = ctx && ctx.item;
            v5 = v4 && v4.name;
            v6 = _plus(v3, v5);
            return v6;
        },
        []
    ],
    "item.startingPrice | toCurrency: '$': '2'": [function(_plus, _minus, _isDef, getPPVal, _ppc, _p0, _ctx, locals) {
            "use strict";
            var v0, v1, v2, v3, ctx;
            v0 = Object.assign({}, locals);
            Object.setPrototypeOf(v0, _ctx);
            ctx = v0;
            v2 = ctx && ctx.item;
            v3 = v2 && v2.startingPrice;
            v1 = getPPVal(_p0, _ppc, "_p0", v3, "\u0024", "2");
            return v1;
        },
        [
            ['toCurrency', '_p0'],
        ]
    ],
    "item.phoneColorses": [function(_plus, _minus, _isDef, getPPVal, _ppc, _ctx, locals) {
            "use strict";
            var v0, v1, v2, ctx;
            v0 = Object.assign({}, locals);
            Object.setPrototypeOf(v0, _ctx);
            ctx = v0;
            v1 = ctx && ctx.item;
            v2 = v1 && v1.phoneColorses;
            return v2;
        },
        []
    ],
    "{'background' : item.color.hexcode}": [function(_plus, _minus, _isDef, getPPVal, _ppc, _ctx, locals) {
            "use strict";
            var v0, v1, v2, v3, v4, ctx;
            v0 = Object.assign({}, locals);
            Object.setPrototypeOf(v0, _ctx);
            ctx = v0;
            v2 = ctx && ctx.item;
            v3 = v2 && v2.color;
            v4 = v3 && v3.hexcode;
            v1 = {
                'background': v4
            };
            return v1;
        },
        []
    ],
    "buttonSelectPhoneClick($event, widget, item, currentItemWidgets)": [function(_plus, _minus, _isDef, _ctx, locals) {
            "use strict";
            var v0, v1, v2, v3, v4, v5, v6, ctx;
            v0 = Object.assign({}, locals);
            Object.setPrototypeOf(v0, _ctx);
            ctx = v0;
            v1 = ctx && ctx.$event;
            v2 = ctx && ctx.widget;
            v3 = ctx && ctx.item;
            v4 = ctx && ctx.currentItemWidgets;
            v5 = ctx && ctx.buttonSelectPhoneClick;
            v6 = v5 && v5.bind(_ctx)(v1, v2, v3, v4);
            return v6;
        },
        []
    ],
    "Variables.wsGetPhonesList.dataSet.content": [function(_plus, _minus, _isDef, getPPVal, _ppc, _ctx, locals) {
            "use strict";
            var v0, v1, v2, v3, v4, ctx;
            v0 = Object.assign({}, locals);
            Object.setPrototypeOf(v0, _ctx);
            ctx = v0;
            v1 = ctx && ctx.Variables;
            v2 = v1 && v1.wsGetPhonesList;
            v3 = v2 && v2.dataSet;
            v4 = v3 && v3.content;
            return v4;
        },
        []
    ],
    "listPhonesMobileSelect(widget, $data)": [function(_plus, _minus, _isDef, _ctx, locals) {
            "use strict";
            var v0, v1, v2, v3, v4, ctx;
            v0 = Object.assign({}, locals);
            Object.setPrototypeOf(v0, _ctx);
            ctx = v0;
            v1 = ctx && ctx.widget;
            v2 = ctx && ctx.$data;
            v3 = ctx && ctx.listPhonesMobileSelect;
            v4 = v3 && v3.bind(_ctx)(v1, v2);
            return v4;
        },
        []
    ],
    "item.color.hexcode": [function(_plus, _minus, _isDef, getPPVal, _ppc, _ctx, locals) {
            "use strict";
            var v0, v1, v2, v3, ctx;
            v0 = Object.assign({}, locals);
            Object.setPrototypeOf(v0, _ctx);
            ctx = v0;
            v1 = ctx && ctx.item;
            v2 = v1 && v1.color;
            v3 = v2 && v2.hexcode;
            return v3;
        },
        []
    ],
    "Widgets.PhoneslistList.selecteditem.id": [function(_plus, _minus, _isDef, getPPVal, _ppc, _ctx, locals) {
            "use strict";
            var v0, v1, v2, v3, v4, ctx;
            v0 = Object.assign({}, locals);
            Object.setPrototypeOf(v0, _ctx);
            ctx = v0;
            v1 = ctx && ctx.Widgets;
            v2 = v1 && v1.PhoneslistList;
            v3 = v2 && v2.selecteditem;
            v4 = v3 && v3.id;
            return v4;
        },
        []
    ],
    "'vertical'": [function(_plus, _minus, _isDef, getPPVal, _ppc, _ctx, locals) {
            "use strict";
            var v0, ctx;
            v0 = Object.assign({}, locals);
            Object.setPrototypeOf(v0, _ctx);
            ctx = v0;
            return "vertical";
        },
        []
    ],
};