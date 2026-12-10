export const expressionData = {
    "Widgets.listPhoneColorsMobile ? Widgets.listPhoneColorsMobile.selecteditem.id : Widgets.GetPhoneColorsList1.selecteditem.id": [function(_plus, _minus, _isDef, getPPVal, _ppc, _ctx, locals) {
            "use strict";
            var v0, v1, v2, v3, v4, v5, v6, v7, v8, v9, v10, v11, ctx;
            v0 = Object.assign({}, locals);
            Object.setPrototypeOf(v0, _ctx);
            ctx = v0;
            v1 = ctx && ctx.Widgets;
            v2 = v1 && v1.listPhoneColorsMobile;
            if (v2) {
                v4 = ctx && ctx.Widgets;
                v5 = v4 && v4.listPhoneColorsMobile;
                v6 = v5 && v5.selecteditem;
                v7 = v6 && v6.id;
                v3 = v7;
            } else {
                v8 = ctx && ctx.Widgets;
                v9 = v8 && v8.GetPhoneColorsList1;
                v10 = v9 && v9.selecteditem;
                v11 = v10 && v10.id;
                v3 = v11;
            };
            return v3;
        },
        []
    ],
    "(Variables.wsGetProductDetails.dataSet.company ? Variables.wsGetProductDetails.dataSet.company : '') +' '+ (Variables.wsGetProductDetails.dataSet.name ? Variables.wsGetProductDetails.dataSet.name : '')": [function(_plus, _minus, _isDef, getPPVal, _ppc, _ctx, locals) {
            "use strict";
            var v0, v1, v2, v3, v4, v5, v6, v7, v8, v9, v10, v11, v12, v13, v14, v15, v16, v17, v18, v19, v20, ctx;
            v0 = Object.assign({}, locals);
            Object.setPrototypeOf(v0, _ctx);
            ctx = v0;
            v1 = ctx && ctx.Variables;
            v2 = v1 && v1.wsGetProductDetails;
            v3 = v2 && v2.dataSet;
            v4 = v3 && v3.company;
            if (v4) {
                v6 = ctx && ctx.Variables;
                v7 = v6 && v6.wsGetProductDetails;
                v8 = v7 && v7.dataSet;
                v9 = v8 && v8.company;
                v5 = v9;
            } else {
                ;
                v5 = "";
            };
            v10 = _plus(v5, " ");
            v11 = ctx && ctx.Variables;
            v12 = v11 && v11.wsGetProductDetails;
            v13 = v12 && v12.dataSet;
            v14 = v13 && v13.name;
            if (v14) {
                v16 = ctx && ctx.Variables;
                v17 = v16 && v16.wsGetProductDetails;
                v18 = v17 && v17.dataSet;
                v19 = v18 && v18.name;
                v15 = v19;
            } else {
                ;
                v15 = "";
            };
            v20 = _plus(v10, v15);
            return v20;
        },
        []
    ],
    "Variables.wsGetProductVariantDetails.dataSet.content[0].price | toCurrency: '$': '2'": [function(_plus, _minus, _isDef, getPPVal, _ppc, _p0, _ctx, locals) {
            "use strict";
            var v0, v1, v2, v3, v4, v5, v6, v7, ctx;
            v0 = Object.assign({}, locals);
            Object.setPrototypeOf(v0, _ctx);
            ctx = v0;
            v2 = ctx && ctx.Variables;
            v3 = v2 && v2.wsGetProductVariantDetails;
            v4 = v3 && v3.dataSet;
            v5 = v4 && v4.content;
            v6 = v5 && v5[0];
            v7 = v6 && v6.price;
            v1 = getPPVal(_p0, _ppc, "_p0", v7, "\u0024", "2");
            return v1;
        },
        [
            ['toCurrency', '_p0'],
        ]
    ],
    "Variables.wsGetProductDetails.dataSet.phoneColorses": [function(_plus, _minus, _isDef, getPPVal, _ppc, _ctx, locals) {
            "use strict";
            var v0, v1, v2, v3, v4, ctx;
            v0 = Object.assign({}, locals);
            Object.setPrototypeOf(v0, _ctx);
            ctx = v0;
            v1 = ctx && ctx.Variables;
            v2 = v1 && v1.wsGetProductDetails;
            v3 = v2 && v2.dataSet;
            v4 = v3 && v3.phoneColorses;
            return v4;
        },
        []
    ],
    "Variables.wsGetProductDetails": [function(_plus, _minus, _isDef, getPPVal, _ppc, _ctx, locals) {
            "use strict";
            var v0, v1, v2, ctx;
            v0 = Object.assign({}, locals);
            Object.setPrototypeOf(v0, _ctx);
            ctx = v0;
            v1 = ctx && ctx.Variables;
            v2 = v1 && v1.wsGetProductDetails;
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
    "{'background-color' : item.color.hexcode}": [function(_plus, _minus, _isDef, getPPVal, _ppc, _ctx, locals) {
            "use strict";
            var v0, v1, v2, v3, v4, ctx;
            v0 = Object.assign({}, locals);
            Object.setPrototypeOf(v0, _ctx);
            ctx = v0;
            v2 = ctx && ctx.item;
            v3 = v2 && v2.color;
            v4 = v3 && v3.hexcode;
            v1 = {
                'background-color': v4
            };
            return v1;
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
    "Variables.wsGetProductDetails.dataSet.phoneStorageSizeses": [function(_plus, _minus, _isDef, getPPVal, _ppc, _ctx, locals) {
            "use strict";
            var v0, v1, v2, v3, v4, ctx;
            v0 = Object.assign({}, locals);
            Object.setPrototypeOf(v0, _ctx);
            ctx = v0;
            v1 = ctx && ctx.Variables;
            v2 = v1 && v1.wsGetProductDetails;
            v3 = v2 && v2.dataSet;
            v4 = v3 && v3.phoneStorageSizeses;
            return v4;
        },
        []
    ],
    "item.storageSizes.size": [function(_plus, _minus, _isDef, getPPVal, _ppc, _ctx, locals) {
            "use strict";
            var v0, v1, v2, v3, ctx;
            v0 = Object.assign({}, locals);
            Object.setPrototypeOf(v0, _ctx);
            ctx = v0;
            v1 = ctx && ctx.item;
            v2 = v1 && v1.storageSizes;
            v3 = v2 && v2.size;
            return v3;
        },
        []
    ],
    "buttonContinueClick($event, widget)": [function(_plus, _minus, _isDef, _ctx, locals) {
            "use strict";
            var v0, v1, v2, v3, v4, ctx;
            v0 = Object.assign({}, locals);
            Object.setPrototypeOf(v0, _ctx);
            ctx = v0;
            v1 = ctx && ctx.$event;
            v2 = ctx && ctx.widget;
            v3 = ctx && ctx.buttonContinueClick;
            v4 = v3 && v3.bind(_ctx)(v1, v2);
            return v4;
        },
        []
    ],
    "button3Click($event, widget)": [function(_plus, _minus, _isDef, _ctx, locals) {
            "use strict";
            var v0, v1, v2, v3, v4, ctx;
            v0 = Object.assign({}, locals);
            Object.setPrototypeOf(v0, _ctx);
            ctx = v0;
            v1 = ctx && ctx.$event;
            v2 = ctx && ctx.widget;
            v3 = ctx && ctx.button3Click;
            v4 = v3 && v3.bind(_ctx)(v1, v2);
            return v4;
        },
        []
    ],
    "button2Click($event, widget)": [function(_plus, _minus, _isDef, _ctx, locals) {
            "use strict";
            var v0, v1, v2, v3, v4, ctx;
            v0 = Object.assign({}, locals);
            Object.setPrototypeOf(v0, _ctx);
            ctx = v0;
            v1 = ctx && ctx.$event;
            v2 = ctx && ctx.widget;
            v3 = ctx && ctx.button2Click;
            v4 = v3 && v3.bind(_ctx)(v1, v2);
            return v4;
        },
        []
    ],
    "selectedproductid": [function(_plus, _minus, _isDef, getPPVal, _ppc, _ctx, locals) {
            "use strict";
            var v0, v1, ctx;
            v0 = Object.assign({}, locals);
            Object.setPrototypeOf(v0, _ctx);
            ctx = v0;
            v1 = ctx && ctx.selectedproductid;
            return v1;
        },
        []
    ],
    "'phoneId='+selectedproductid + ' and phoneColorId=' + (Widgets.listPhoneColorsMobile ? Widgets.listPhoneColorsMobile.selecteditem.id : Widgets.GetPhoneColorsList1.selecteditem.id) +' and phoneStorageSizeId='+Widgets.listPhoneStorage.selecteditem.id": [function(_plus, _minus, _isDef, getPPVal, _ppc, _ctx, locals) {
            "use strict";
            var v0, v1, v2, v3, v4, v5, v6, v7, v8, v9, v10, v11, v12, v13, v14, v15, v16, v17, v18, v19, v20, v21, ctx;
            v0 = Object.assign({}, locals);
            Object.setPrototypeOf(v0, _ctx);
            ctx = v0;
            v1 = ctx && ctx.selectedproductid;
            v2 = _plus("phoneId\u003d", v1);
            v3 = _plus(v2, " and phoneColorId\u003d");
            v4 = ctx && ctx.Widgets;
            v5 = v4 && v4.listPhoneColorsMobile;
            if (v5) {
                v7 = ctx && ctx.Widgets;
                v8 = v7 && v7.listPhoneColorsMobile;
                v9 = v8 && v8.selecteditem;
                v10 = v9 && v9.id;
                v6 = v10;
            } else {
                v11 = ctx && ctx.Widgets;
                v12 = v11 && v11.GetPhoneColorsList1;
                v13 = v12 && v12.selecteditem;
                v14 = v13 && v13.id;
                v6 = v14;
            };
            v15 = _plus(v3, v6);
            v16 = _plus(v15, " and phoneStorageSizeId\u003d");
            v17 = ctx && ctx.Widgets;
            v18 = v17 && v17.listPhoneStorage;
            v19 = v18 && v18.selecteditem;
            v20 = v19 && v19.id;
            v21 = _plus(v16, v20);
            return v21;
        },
        []
    ],
    "Variables.wsGetProductVariantDetails.dataSet[0]": [function(_plus, _minus, _isDef, getPPVal, _ppc, _ctx, locals) {
            "use strict";
            var v0, v1, v2, v3, v4, ctx;
            v0 = Object.assign({}, locals);
            Object.setPrototypeOf(v0, _ctx);
            ctx = v0;
            v1 = ctx && ctx.Variables;
            v2 = v1 && v1.wsGetProductVariantDetails;
            v3 = v2 && v2.dataSet;
            v4 = v3 && v3[0];
            return v4;
        },
        []
    ],
    "Variables.wsGetProductVariantDetails.dataSet[0].id": [function(_plus, _minus, _isDef, getPPVal, _ppc, _ctx, locals) {
            "use strict";
            var v0, v1, v2, v3, v4, v5, ctx;
            v0 = Object.assign({}, locals);
            Object.setPrototypeOf(v0, _ctx);
            ctx = v0;
            v1 = ctx && ctx.Variables;
            v2 = v1 && v1.wsGetProductVariantDetails;
            v3 = v2 && v2.dataSet;
            v4 = v3 && v3[0];
            v5 = v4 && v4.id;
            return v5;
        },
        []
    ],
};