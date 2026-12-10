export const expressionData = {
    "Variables.wsPricePlansList.dataSet.content": [function(_plus, _minus, _isDef, getPPVal, _ppc, _ctx, locals) {
            "use strict";
            var v0, v1, v2, v3, v4, ctx;
            v0 = Object.assign({}, locals);
            Object.setPrototypeOf(v0, _ctx);
            ctx = v0;
            v1 = ctx && ctx.Variables;
            v2 = v1 && v1.wsPricePlansList;
            v3 = v2 && v2.dataSet;
            v4 = v3 && v3.content;
            return v4;
        },
        []
    ],
    "pricePlanListList2Render(widget, $data)": [function(_plus, _minus, _isDef, _ctx, locals) {
            "use strict";
            var v0, v1, v2, v3, v4, ctx;
            v0 = Object.assign({}, locals);
            Object.setPrototypeOf(v0, _ctx);
            ctx = v0;
            v1 = ctx && ctx.widget;
            v2 = ctx && ctx.$data;
            v3 = ctx && ctx.pricePlanListList2Render;
            v4 = v3 && v3.bind(_ctx)(v1, v2);
            return v4;
        },
        []
    ],
    "Variables.wsPricePlansList": [function(_plus, _minus, _isDef, getPPVal, _ppc, _ctx, locals) {
            "use strict";
            var v0, v1, v2, ctx;
            v0 = Object.assign({}, locals);
            Object.setPrototypeOf(v0, _ctx);
            ctx = v0;
            v1 = ctx && ctx.Variables;
            v2 = v1 && v1.wsPricePlansList;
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
    "item.name": [function(_plus, _minus, _isDef, getPPVal, _ppc, _ctx, locals) {
            "use strict";
            var v0, v1, v2, ctx;
            v0 = Object.assign({}, locals);
            Object.setPrototypeOf(v0, _ctx);
            ctx = v0;
            v1 = ctx && ctx.item;
            v2 = v1 && v1.name;
            return v2;
        },
        []
    ],
    "item.price | toCurrency: '$': '2'": [function(_plus, _minus, _isDef, getPPVal, _ppc, _p0, _ctx, locals) {
            "use strict";
            var v0, v1, v2, v3, ctx;
            v0 = Object.assign({}, locals);
            Object.setPrototypeOf(v0, _ctx);
            ctx = v0;
            v2 = ctx && ctx.item;
            v3 = v2 && v2.price;
            v1 = getPPVal(_p0, _ppc, "_p0", v3, "\u0024", "2");
            return v1;
        },
        [
            ['toCurrency', '_p0'],
        ]
    ],
    "item.phonePricePlanFeatureses": [function(_plus, _minus, _isDef, getPPVal, _ppc, _ctx, locals) {
            "use strict";
            var v0, v1, v2, ctx;
            v0 = Object.assign({}, locals);
            Object.setPrototypeOf(v0, _ctx);
            ctx = v0;
            v1 = ctx && ctx.item;
            v2 = v1 && v1.phonePricePlanFeatureses;
            return v2;
        },
        []
    ],
    "item.category == \"Network\" ? \"resources/images/imagelists/network.png\" : \"resources/images/imagelists/travel.png\"": [function(_plus, _minus, _isDef, getPPVal, _ppc, _ctx, locals) {
            "use strict";
            var v0, v1, v2, v3, v4, ctx;
            v0 = Object.assign({}, locals);
            Object.setPrototypeOf(v0, _ctx);
            ctx = v0;
            v1 = ctx && ctx.item;
            v2 = v1 && v1.category;
            v3 = v2 == "Network";
            if (v3) {
                ;
                v4 = "resources\u002fimages\u002fimagelists\u002fnetwork\u002epng";
            } else {
                ;
                v4 = "resources\u002fimages\u002fimagelists\u002ftravel\u002epng";
            };
            return v4;
        },
        []
    ],
    "item.category": [function(_plus, _minus, _isDef, getPPVal, _ppc, _ctx, locals) {
            "use strict";
            var v0, v1, v2, ctx;
            v0 = Object.assign({}, locals);
            Object.setPrototypeOf(v0, _ctx);
            ctx = v0;
            v1 = ctx && ctx.item;
            v2 = v1 && v1.category;
            return v2;
        },
        []
    ],
    "item.planFeatures": [function(_plus, _minus, _isDef, getPPVal, _ppc, _ctx, locals) {
            "use strict";
            var v0, v1, v2, ctx;
            v0 = Object.assign({}, locals);
            Object.setPrototypeOf(v0, _ctx);
            ctx = v0;
            v1 = ctx && ctx.item;
            v2 = v1 && v1.planFeatures;
            return v2;
        },
        []
    ],
    "item.value": [function(_plus, _minus, _isDef, getPPVal, _ppc, _ctx, locals) {
            "use strict";
            var v0, v1, v2, ctx;
            v0 = Object.assign({}, locals);
            Object.setPrototypeOf(v0, _ctx);
            ctx = v0;
            v1 = ctx && ctx.item;
            v2 = v1 && v1.value;
            return v2;
        },
        []
    ],
    "\"Select \" + item.name": [function(_plus, _minus, _isDef, getPPVal, _ppc, _ctx, locals) {
            "use strict";
            var v0, v1, v2, v3, ctx;
            v0 = Object.assign({}, locals);
            Object.setPrototypeOf(v0, _ctx);
            ctx = v0;
            v1 = ctx && ctx.item;
            v2 = v1 && v1.name;
            v3 = _plus("Select ", v2);
            return v3;
        },
        []
    ],
    "buttonSelectPlanClick($event, widget, item, currentItemWidgets)": [function(_plus, _minus, _isDef, _ctx, locals) {
            "use strict";
            var v0, v1, v2, v3, v4, v5, v6, ctx;
            v0 = Object.assign({}, locals);
            Object.setPrototypeOf(v0, _ctx);
            ctx = v0;
            v1 = ctx && ctx.$event;
            v2 = ctx && ctx.widget;
            v3 = ctx && ctx.item;
            v4 = ctx && ctx.currentItemWidgets;
            v5 = ctx && ctx.buttonSelectPlanClick;
            v6 = v5 && v5.bind(_ctx)(v1, v2, v3, v4);
            return v6;
        },
        []
    ],
    "\"Remove \" + item.name": [function(_plus, _minus, _isDef, getPPVal, _ppc, _ctx, locals) {
            "use strict";
            var v0, v1, v2, v3, ctx;
            v0 = Object.assign({}, locals);
            Object.setPrototypeOf(v0, _ctx);
            ctx = v0;
            v1 = ctx && ctx.item;
            v2 = v1 && v1.name;
            v3 = _plus("Remove ", v2);
            return v3;
        },
        []
    ],
    "buttonRemovePlanClick($event, widget, item, currentItemWidgets)": [function(_plus, _minus, _isDef, _ctx, locals) {
            "use strict";
            var v0, v1, v2, v3, v4, v5, v6, ctx;
            v0 = Object.assign({}, locals);
            Object.setPrototypeOf(v0, _ctx);
            ctx = v0;
            v1 = ctx && ctx.$event;
            v2 = ctx && ctx.widget;
            v3 = ctx && ctx.item;
            v4 = ctx && ctx.currentItemWidgets;
            v5 = ctx && ctx.buttonRemovePlanClick;
            v6 = v5 && v5.bind(_ctx)(v1, v2, v3, v4);
            return v6;
        },
        []
    ],
    "wsPricePlansListonBeforeDatasetReady(variable, data, options)": [function(_plus, _minus, _isDef, _ctx, locals) {
            "use strict";
            var v0, v1, v2, v3, v4, v5, ctx;
            v0 = Object.assign({}, locals);
            Object.setPrototypeOf(v0, _ctx);
            ctx = v0;
            v1 = ctx && ctx.variable;
            v2 = ctx && ctx.data;
            v3 = ctx && ctx.options;
            v4 = ctx && ctx.wsPricePlansListonBeforeDatasetReady;
            v5 = v4 && v4.bind(_ctx)(v1, v2, v3);
            return v5;
        },
        []
    ],
    "Variables.stvPricePlan.dataSet": [function(_plus, _minus, _isDef, getPPVal, _ppc, _ctx, locals) {
            "use strict";
            var v0, v1, v2, v3, ctx;
            v0 = Object.assign({}, locals);
            Object.setPrototypeOf(v0, _ctx);
            ctx = v0;
            v1 = ctx && ctx.Variables;
            v2 = v1 && v1.stvPricePlan;
            v3 = v2 && v2.dataSet;
            return v3;
        },
        []
    ],
};