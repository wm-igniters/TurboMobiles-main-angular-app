export const prefabLazyModules = {
    BroadBand: {
        loadComponent: () =>
            import("src/app/prefabs/BroadBand/BroadBand.component").then(
                m => m.BroadBandComponent
            )
    },
    OrdersList: {
        loadComponent: () =>
            import("src/app/prefabs/OrdersList/OrdersList.component").then(
                m => m.OrdersListComponent
            )
    },
    PhoneOrderSummary: {
        loadComponent: () =>
            import(
                "src/app/prefabs/PhoneOrderSummary/PhoneOrderSummary.component"
            ).then(m => m.PhoneOrderSummaryComponent)
    },
    PhonePricePlans: {
        loadComponent: () =>
            import(
                "src/app/prefabs/PhonePricePlans/PhonePricePlans.component"
            ).then(m => m.PhonePricePlansComponent)
    },
    PhonesList: {
        loadComponent: () =>
            import("src/app/prefabs/PhonesList/PhonesList.component").then(
                m => m.PhonesListComponent
            )
    },
    ProductDetails: {
        loadComponent: () =>
            import(
                "src/app/prefabs/ProductDetails/ProductDetails.component"
            ).then(m => m.ProductDetailsComponent)
    },
    ProductImageViewer: {
        loadComponent: () =>
            import(
                "src/app/prefabs/ProductImageViewer/ProductImageViewer.component"
            ).then(m => m.ProductImageViewerComponent)
    },
    ProductPictorialView: {
        loadComponent: () =>
            import(
                "src/app/prefabs/ProductPictorialView/ProductPictorialView.component"
            ).then(m => m.ProductPictorialViewComponent)
    },
    ShopPhones: {
        loadComponent: () =>
            import("src/app/prefabs/ShopPhones/ShopPhones.component").then(
                m => m.ShopPhonesComponent
            )
    }
}
export const partialLazyModules = {
    Common: {
        loadComponent: () =>
            import("src/app/partials/Common/Common.component").then(
                m => m.CommonComponent
            )
    },
    footer: {
        loadComponent: () =>
            import("src/app/partials/footer/footer.component").then(
                m => m.FooterComponent
            )
    },
    header: {
        loadComponent: () =>
            import("src/app/partials/header/header.component").then(
                m => m.HeaderComponent
            )
    },
    leftnav: {
        loadComponent: () =>
            import("src/app/partials/leftnav/leftnav.component").then(
                m => m.LeftnavComponent
            )
    },
    rightnav: {
        loadComponent: () =>
            import("src/app/partials/rightnav/rightnav.component").then(
                m => m.RightnavComponent
            )
    },
    topnav: {
        loadComponent: () =>
            import("src/app/partials/topnav/topnav.component").then(
                m => m.TopnavComponent
            )
    }
}
export const prefabPartialLazyModules = {}
