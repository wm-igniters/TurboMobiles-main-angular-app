import { Component, ViewEncapsulation, NO_ERRORS_SCHEMA, ChangeDetectionStrategy } from '@angular/core';
import { UserDefinedExecutionContext } from '@wm/core';
import { initScript } from './ShopPhones.component.script';
import { getVariables } from './ShopPhones.component.variables';
import { expressionData } from './ShopPhones.component.expressions';
import { CommonModule } from '@angular/common';
import { BasePageComponent } from '@wm/runtime/base';

import { PartialParamHandlerDirective as WM_PartialParamHandlerDirective } from '@wm/components/base';
import { PartialContainerDirective as WM_PartialContainerDirective } from '@wm/components/base';
import { LabelDirective as WM_LabelDirective } from '@wm/components/basic/label';
import { LayoutGridColumnDirective as WM_LayoutGridColumnDirective } from '@wm/components/containers/layout-grid';
import { LayoutGridRowDirective as WM_LayoutGridRowDirective } from '@wm/components/containers/layout-grid';
import { LayoutgridDirective as WM_LayoutgridDirective } from '@wm/components/containers/layout-grid';
import { BreadcrumbComponent as WM_BreadcrumbComponent } from '@wm/components/navigation/breadcrumb';
import { MenuComponent as WM_MenuComponent } from '@wm/components/navigation/menu';
import { MenuDropdownComponent as WM_MenuDropdownComponent } from '@wm/components/navigation/menu';
import { NavComponent as WM_NavComponent } from '@wm/components/navigation/menu';
import { NavItemDirective as WM_NavItemDirective } from '@wm/components/navigation/menu';
import { NavigationControlDirective as WM_NavigationControlDirective } from '@wm/components/navigation/menu';
import { ContentComponent as WM_ContentComponent } from '@wm/components/page';
import { PageContentComponent as WM_PageContentComponent } from '@wm/components/page';
import { PageDirective as WM_PageDirective } from '@wm/components/page';
import { HeaderComponent as WM_HeaderComponent } from '@wm/components/page/header';
import { PrefabDirective as WM_PrefabDirective } from '@wm/components/prefab';
import { BsDropdownModule as ngxBsDropdownModule } from 'ngx-bootstrap/dropdown';
import { PrefabDirective as PrefabLoader } from '@wm/runtime/base';

import { HeaderComponent as PartialHeaderComponent} from '../../partials/header/header.component';


const requiredComponentModules = [
    WM_PartialParamHandlerDirective,
	WM_PartialContainerDirective,
	WM_LabelDirective,
	WM_LayoutGridColumnDirective,
	WM_LayoutGridRowDirective,
	WM_LayoutgridDirective,
	WM_BreadcrumbComponent,
	WM_MenuComponent,
	WM_MenuDropdownComponent,
	WM_NavComponent,
	WM_NavItemDirective,
	WM_NavigationControlDirective,
	WM_ContentComponent,
	WM_PageContentComponent,
	WM_PageDirective,
	WM_HeaderComponent,
	WM_PrefabDirective,
	ngxBsDropdownModule,
	PrefabLoader
];

const requiredCustomWidgetComponents= [
    
]

const requiredPartialModules: any[] = [
    PartialHeaderComponent
];

@Component({
    changeDetection: ChangeDetectionStrategy.Eager,
    selector: 'app-page-ShopPhones',
    templateUrl: './ShopPhones.component.html',
    styleUrls: ['./ShopPhones.component.css'],
    encapsulation: ViewEncapsulation.None,
    providers: [
        {
            provide: UserDefinedExecutionContext,
            useExisting: ShopPhonesComponent
        }
    ],
    standalone: true,
    imports: [
        ...requiredComponentModules,
        ...requiredPartialModules,
        ...requiredCustomWidgetComponents, 
        CommonModule,
    ],
})
export class ShopPhonesComponent extends BasePageComponent {

    override pageName = 'ShopPhones';
    [key: string]: any;

    constructor() {
        super();
        super.init();
    }

    getVariables() {
        return getVariables();
    }

    evalUserScript(Page, App, Utils) {
        initScript(Page, App, Utils);
    }

    getExpressions() {
        return expressionData;
    }

}
