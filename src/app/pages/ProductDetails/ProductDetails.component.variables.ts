export const variables = {
    nav_goto_shopPhones: {
        _id: "wm-av_goto_shopPhones-wm.NavigationAction-1682332580373",
        name: "nav_goto_shopPhones",
        owner: "Page",
        category: "wm.NavigationAction",
        dataBinding: [
            {
                target: "pageName",
                value: "ShopPhones",
                type: "string"
            }
        ],
        operation: "gotoPage",
        dataSet: [
            {
                type: "integer",
                target: "product_variant_id",
                value: "bind:Widgets.ProductDetails1.productvariantid"
            }
        ],
        pageTransitions: "none"
    }
}

export const getVariables = () => JSON.parse(JSON.stringify(variables))
