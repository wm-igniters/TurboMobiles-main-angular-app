import { registerPrefabConfig } from '../../framework/util/page-util';

export const initPrefabConfig = () => {
    registerPrefabConfig('BroadBand', {
  "displayName" : "BroadBand",
  "group" : "",
  "iconUrl" : "/resources/images/imagelists/broad_brand.png",
  "resources" : {
    "styles" : [ "/pages/Main/Main.css" ],
    "scripts" : [ ]
  },
  "properties" : {
    "loggedinuserid" : {
      "type" : "number",
      "displayName" : "Loggedinuserid",
      "description" : "pass the logged in user _id",
      "bindable" : "in-bound",
      "value" : "bind:1",
      "widget" : "string",
      "show" : true,
      "showAt" : "",
      "disabled" : false
    }
  },
  "events" : {
    "onConfirmorder" : {
      "description" : "call back event on confirm order",
      "eventData" : "",
      "displayName" : "Confirmorder"
    },
    "onVieworder" : {
      "description" : "Call back even to naviagate to orders page",
      "eventData" : "",
      "displayName" : "Vieworder"
    },
    "onContinueshopping" : {
      "description" : "Call back even to Continue hopping",
      "eventData" : "",
      "displayName" : "Continueshopping"
    }
  },
  "methods" : { }
}
)
registerPrefabConfig('OrdersList', {
  "displayName" : "OrdersList",
  "group" : "",
  "iconUrl" : "/resources/images/imagelists/orders_list.png",
  "resources" : {
    "styles" : [ "/pages/Main/Main.css" ],
    "scripts" : [ ]
  },
  "properties" : {
    "userid" : {
      "type" : "string",
      "displayName" : "Userid",
      "description" : "loggedin user id",
      "bindable" : "in-bound",
      "widget" : "string",
      "show" : true,
      "disabled" : false
    }
  },
  "events" : { },
  "methods" : { }
}
)
registerPrefabConfig('PhoneOrderSummary', {
  "displayName" : "PhoneOrderSummary",
  "group" : "",
  "iconUrl" : "/resources/images/imagelists/order_summary.png",
  "resources" : {
    "styles" : [ "/pages/Main/Main.css" ],
    "scripts" : [ ]
  },
  "properties" : {
    "phonevarient" : {
      "type" : "object",
      "displayName" : "Phonevarient",
      "description" : "Phone varient",
      "bindable" : "in-bound",
      "widget" : "string",
      "show" : true,
      "showAt" : "",
      "disabled" : false
    },
    "priceplan" : {
      "type" : "object",
      "displayName" : "Priceplan",
      "description" : "Price plan",
      "bindable" : "in-bound",
      "widget" : "string",
      "show" : true,
      "showAt" : "",
      "disabled" : false
    },
    "simtype" : {
      "type" : "string",
      "displayName" : "Simtype",
      "description" : "Sim Type",
      "bindable" : "in-bound",
      "widget" : "string",
      "show" : true,
      "showAt" : "",
      "disabled" : false
    },
    "addons" : {
      "type" : "object",
      "displayName" : "Addons",
      "description" : "Add-ons",
      "bindable" : "in-bound",
      "isList" : true,
      "widget" : "string",
      "show" : true,
      "showAt" : "",
      "disabled" : false
    }
  },
  "events" : { },
  "methods" : { }
}
)
registerPrefabConfig('PhonePricePlans', {
  "displayName" : "PhonePricePlans",
  "group" : "",
  "iconUrl" : "/resources/images/imagelists/price_plan.png",
  "resources" : {
    "styles" : [ "/pages/Main/Main.css" ],
    "scripts" : [ ]
  },
  "properties" : {
    "selectedppriceplan" : {
      "type" : "object",
      "displayName" : "selected price plan",
      "description" : "Selected Price Plan",
      "bindable" : "out-bound",
      "value" : "bind:Variables.stvPricePlan.dataSet",
      "widget" : "string",
      "show" : false,
      "showAt" : "",
      "disabled" : true
    },
    "prepopulatedplanid" : {
      "type" : "number",
      "displayName" : "Prepopulatedplanid",
      "description" : "Prepopulated Plan Id",
      "bindable" : "in-bound",
      "widget" : "string",
      "show" : true,
      "showAt" : "",
      "disabled" : false
    }
  },
  "events" : {
    "onPlanchange" : {
      "description" : "callback on plan change",
      "eventData" : "",
      "displayName" : "Planchange"
    }
  },
  "methods" : { }
}
)
registerPrefabConfig('PhonesList', {
  "displayName" : "PhonesList",
  "group" : "",
  "iconUrl" : "/resources/images/imagelists/Phones_list_Rectangle.png",
  "resources" : {
    "styles" : [ "/pages/Main/Main.css" ],
    "scripts" : [ ]
  },
  "properties" : {
    "selectedphone" : {
      "type" : "number",
      "displayName" : "Selectedphone",
      "description" : "selected phone id",
      "bindable" : "out-bound",
      "value" : "bind:Widgets.PhoneslistList.selecteditem.id",
      "widget" : "string",
      "show" : false,
      "showAt" : "",
      "disabled" : true
    },
    "selectphonedetails" : {
      "type" : "object",
      "displayName" : "selectphonedetails",
      "description" : "selectphonedetails",
      "bindable" : "out-bound",
      "value" : "",
      "widget" : "string",
      "show" : false,
      "showAt" : "",
      "disabled" : true
    },
    "produclistdirection" : {
      "type" : "string",
      "displayName" : "Produclistdirection",
      "description" : "select the direction that to be diplayed",
      "bindable" : "in-bound",
      "value" : "bind:'vertical'",
      "widget" : "list",
      "options" : [ "horizontal", "vertical" ],
      "show" : true,
      "showAt" : "",
      "disabled" : false
    }
  },
  "events" : {
    "onSelectphone" : {
      "description" : "call bacl event on select of a phone",
      "eventData" : "",
      "displayName" : "Selectphone"
    }
  },
  "methods" : {
    "getselectphonedetails" : {
      "description" : "selectphonedetails",
      "parameters" : [ ],
      "returnType" : "any",
      "example" : ""
    }
  }
}
)
registerPrefabConfig('ProductDetails', {
  "displayName" : "ProductDetails",
  "group" : "",
  "iconUrl" : "/resources/images/imagelists/product_details.png",
  "resources" : {
    "styles" : [ "/pages/Main/Main.css" ],
    "scripts" : [ ]
  },
  "properties" : {
    "selectedproductid" : {
      "type" : "number",
      "displayName" : "Selectedproductid",
      "description" : "bind the select product id",
      "bindable" : "in-bound",
      "widget" : "string",
      "show" : true,
      "showAt" : "",
      "disabled" : false
    },
    "productvariant" : {
      "type" : "object",
      "displayName" : "Productvariant",
      "description" : "selected Product variant details",
      "bindable" : "out-bound",
      "value" : "bind:Variables.wsGetProductVariantDetails.dataSet[0]",
      "widget" : "string",
      "show" : false,
      "showAt" : "",
      "disabled" : true
    },
    "productvariantid" : {
      "type" : "number",
      "displayName" : "Productvariantid",
      "description" : "selected Product variant ]id",
      "bindable" : "out-bound",
      "value" : "bind:Variables.wsGetProductVariantDetails.dataSet[0].id",
      "widget" : "string",
      "show" : false,
      "showAt" : "",
      "disabled" : true
    }
  },
  "events" : {
    "onContinue" : {
      "description" : "call back on continue",
      "eventData" : "",
      "displayName" : "Continue"
    },
    "onCancel" : {
      "description" : "callback on cancel",
      "eventData" : "",
      "displayName" : "Cancel"
    }
  },
  "methods" : { }
}
)
registerPrefabConfig('ProductImageViewer', {
  "displayName" : "ProductPictorialView",
  "group" : "",
  "iconUrl" : "/resources/images/imagelists/Pictorial_View.png",
  "resources" : {
    "styles" : [ "/pages/Main/Main.css" ],
    "scripts" : [ ]
  },
  "properties" : {
    "productcolorid" : {
      "type" : "number",
      "displayName" : "Productcolorid",
      "description" : "bind te product color id",
      "bindable" : "in-bound",
      "value" : 9,
      "widget" : "string",
      "show" : true,
      "showAt" : "",
      "disabled" : false
    }
  },
  "events" : { },
  "methods" : { }
}
)
registerPrefabConfig('ProductPictorialView', {
  "displayName" : "ProductPictorialView",
  "group" : "",
  "iconUrl" : "/resources/images/imagelists/Pictorial_View.png",
  "resources" : {
    "styles" : [ "/pages/Main/Main.css" ],
    "scripts" : [ ]
  },
  "properties" : {
    "productcolorid" : {
      "type" : "number",
      "displayName" : "Productcolorid",
      "description" : "bind te product color id",
      "bindable" : "in-bound",
      "value" : 9,
      "widget" : "string",
      "show" : true,
      "showAt" : "",
      "disabled" : false
    }
  },
  "events" : { },
  "methods" : { }
}
)
registerPrefabConfig('ShopPhones', {
  "displayName" : "ShopPhones",
  "group" : "",
  "iconUrl" : "/resources/images/imagelists/shop_mobile.png",
  "resources" : {
    "styles" : [ "/pages/Main/Main.css" ],
    "scripts" : [ ]
  },
  "properties" : {
    "phonevariant" : {
      "type" : "object",
      "displayName" : "Phonevariant",
      "description" : "Phone variant",
      "bindable" : "in-bound",
      "widget" : "string",
      "show" : "bind:type == 'Shop Phone'",
      "showAt" : "",
      "disabled" : false
    },
    "type" : {
      "type" : "string",
      "displayName" : "Type",
      "description" : "Feature Type",
      "bindable" : "in-bound",
      "widget" : "list",
      "options" : [ "Shop Phone", "Bring Your Own Phone" ],
      "show" : true,
      "showAt" : "",
      "disabled" : false
    },
    "userid" : {
      "type" : "string",
      "displayName" : "Userid",
      "description" : "loggedin user id",
      "bindable" : "in-bound",
      "widget" : "string",
      "show" : true,
      "showAt" : "",
      "disabled" : false
    },
    "addonsview" : {
      "type" : "string",
      "displayName" : "Add-Ons View",
      "description" : "Display view of Add-Ons",
      "bindable" : "in-bound",
      "value" : "Card",
      "widget" : "list",
      "options" : [ "Card", "List" ],
      "show" : true,
      "showAt" : "",
      "disabled" : false
    }
  },
  "events" : {
    "onVieworders" : {
      "description" : "Callback on click of view orders",
      "eventData" : "",
      "displayName" : "Vieworders"
    },
    "onContinueshopping" : {
      "description" : "Callback on click of continue shopping",
      "eventData" : "",
      "displayName" : "Continueshopping"
    },
    "onCancel" : {
      "description" : "Callback on wizard cancel",
      "eventData" : "",
      "displayName" : "Cancel"
    }
  },
  "methods" : { }
}
)
    return true;
};