import {
    Routes,
    ActivatedRouteSnapshot,
    RouterStateSnapshot
} from "@angular/router"

import {
    AppJSResolve,
    CanDeactivateNgPageGuard,
    CanComponentDeactivate,
    AppExtensionJSResolve,
    AppVariablesResolve,
    AuthGuard,
    RoleGuard,
    EmptyPageComponent,
    PageNotFoundGuard
} from "@wm/runtime/base"

import { LazyLoadScriptsResolve } from "./lazy-load-scripts.resolve"
import { inject } from "@angular/core"

const appDependenciesResolve = {
    lazyLoadScriptsResolv: () => inject(LazyLoadScriptsResolve).resolve()
}

export const routes: Routes = [
    {
        path: "",
        pathMatch: "full",
        component: EmptyPageComponent,
        resolve: appDependenciesResolve
    },
    {
        path: "",
        resolve: appDependenciesResolve,
        children: [
            {
                path: "BringYourOwnPhone",
                pathMatch: "full",
                loadComponent: () =>
                    import(
                        "./pages/BringYourOwnPhone/BringYourOwnPhone.component"
                    ).then(m => m.BringYourOwnPhoneComponent),
                canActivate: [route => inject(AuthGuard).canActivate(route)],
                data: {
                    pageName: "BringYourOwnPhone"
                },
                canDeactivate: [
                    (
                        component: CanComponentDeactivate,
                        currentRoute: ActivatedRouteSnapshot,
                        currentState: RouterStateSnapshot,
                        nextState: RouterStateSnapshot
                    ) =>
                        inject(CanDeactivateNgPageGuard).canDeactivate(
                            component,
                            currentRoute,
                            currentState,
                            nextState
                        )
                ]
            },
            {
                path: "Configuration",
                pathMatch: "full",
                loadComponent: () =>
                    import(
                        "./pages/Configuration/Configuration.component"
                    ).then(m => m.ConfigurationComponent),

                data: {
                    pageName: "Configuration"
                },
                canDeactivate: [
                    (
                        component: CanComponentDeactivate,
                        currentRoute: ActivatedRouteSnapshot,
                        currentState: RouterStateSnapshot,
                        nextState: RouterStateSnapshot
                    ) =>
                        inject(CanDeactivateNgPageGuard).canDeactivate(
                            component,
                            currentRoute,
                            currentState,
                            nextState
                        )
                ]
            },
            {
                path: "Home",
                pathMatch: "full",
                loadComponent: () =>
                    import("./pages/Home/Home.component").then(
                        m => m.HomeComponent
                    ),

                data: {
                    pageName: "Home"
                },
                canDeactivate: [
                    (
                        component: CanComponentDeactivate,
                        currentRoute: ActivatedRouteSnapshot,
                        currentState: RouterStateSnapshot,
                        nextState: RouterStateSnapshot
                    ) =>
                        inject(CanDeactivateNgPageGuard).canDeactivate(
                            component,
                            currentRoute,
                            currentState,
                            nextState
                        )
                ]
            },
            {
                path: "Login",
                pathMatch: "full",
                loadComponent: () =>
                    import("./pages/Login/Login.component").then(
                        m => m.LoginComponent
                    ),

                data: {
                    pageName: "Login"
                },
                canDeactivate: [
                    (
                        component: CanComponentDeactivate,
                        currentRoute: ActivatedRouteSnapshot,
                        currentState: RouterStateSnapshot,
                        nextState: RouterStateSnapshot
                    ) =>
                        inject(CanDeactivateNgPageGuard).canDeactivate(
                            component,
                            currentRoute,
                            currentState,
                            nextState
                        )
                ]
            },
            {
                path: "Main",
                pathMatch: "full",
                loadComponent: () =>
                    import("./pages/Main/Main.component").then(
                        m => m.MainComponent
                    ),

                data: {
                    pageName: "Main"
                },
                canDeactivate: [
                    (
                        component: CanComponentDeactivate,
                        currentRoute: ActivatedRouteSnapshot,
                        currentState: RouterStateSnapshot,
                        nextState: RouterStateSnapshot
                    ) =>
                        inject(CanDeactivateNgPageGuard).canDeactivate(
                            component,
                            currentRoute,
                            currentState,
                            nextState
                        )
                ]
            },
            {
                path: "OrdersList",
                pathMatch: "full",
                loadComponent: () =>
                    import("./pages/OrdersList/OrdersList.component").then(
                        m => m.OrdersListComponent
                    ),
                canActivate: [route => inject(AuthGuard).canActivate(route)],
                data: {
                    pageName: "OrdersList"
                },
                canDeactivate: [
                    (
                        component: CanComponentDeactivate,
                        currentRoute: ActivatedRouteSnapshot,
                        currentState: RouterStateSnapshot,
                        nextState: RouterStateSnapshot
                    ) =>
                        inject(CanDeactivateNgPageGuard).canDeactivate(
                            component,
                            currentRoute,
                            currentState,
                            nextState
                        )
                ]
            },
            {
                path: "ProductDetails",
                pathMatch: "full",
                loadComponent: () =>
                    import(
                        "./pages/ProductDetails/ProductDetails.component"
                    ).then(m => m.ProductDetailsComponent),

                data: {
                    pageName: "ProductDetails"
                },
                canDeactivate: [
                    (
                        component: CanComponentDeactivate,
                        currentRoute: ActivatedRouteSnapshot,
                        currentState: RouterStateSnapshot,
                        nextState: RouterStateSnapshot
                    ) =>
                        inject(CanDeactivateNgPageGuard).canDeactivate(
                            component,
                            currentRoute,
                            currentState,
                            nextState
                        )
                ]
            },
            {
                path: "ProductList",
                pathMatch: "full",
                loadComponent: () =>
                    import("./pages/ProductList/ProductList.component").then(
                        m => m.ProductListComponent
                    ),

                data: {
                    pageName: "ProductList"
                },
                canDeactivate: [
                    (
                        component: CanComponentDeactivate,
                        currentRoute: ActivatedRouteSnapshot,
                        currentState: RouterStateSnapshot,
                        nextState: RouterStateSnapshot
                    ) =>
                        inject(CanDeactivateNgPageGuard).canDeactivate(
                            component,
                            currentRoute,
                            currentState,
                            nextState
                        )
                ]
            },
            {
                path: "ShopBroadbands",
                pathMatch: "full",
                loadComponent: () =>
                    import(
                        "./pages/ShopBroadbands/ShopBroadbands.component"
                    ).then(m => m.ShopBroadbandsComponent),
                canActivate: [route => inject(AuthGuard).canActivate(route)],
                data: {
                    pageName: "ShopBroadbands"
                },
                canDeactivate: [
                    (
                        component: CanComponentDeactivate,
                        currentRoute: ActivatedRouteSnapshot,
                        currentState: RouterStateSnapshot,
                        nextState: RouterStateSnapshot
                    ) =>
                        inject(CanDeactivateNgPageGuard).canDeactivate(
                            component,
                            currentRoute,
                            currentState,
                            nextState
                        )
                ]
            },
            {
                path: "ShopPhones",
                pathMatch: "full",
                loadComponent: () =>
                    import("./pages/ShopPhones/ShopPhones.component").then(
                        m => m.ShopPhonesComponent
                    ),
                canActivate: [route => inject(AuthGuard).canActivate(route)],
                data: {
                    pageName: "ShopPhones"
                },
                canDeactivate: [
                    (
                        component: CanComponentDeactivate,
                        currentRoute: ActivatedRouteSnapshot,
                        currentState: RouterStateSnapshot,
                        nextState: RouterStateSnapshot
                    ) =>
                        inject(CanDeactivateNgPageGuard).canDeactivate(
                            component,
                            currentRoute,
                            currentState,
                            nextState
                        )
                ]
            }
        ]
    },
    {
        path: "**",
        canActivate: [route => inject(PageNotFoundGuard).canActivate(route)],
        component: EmptyPageComponent
    }
]
