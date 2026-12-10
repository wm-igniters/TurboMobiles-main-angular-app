import { Component, ViewEncapsulation, NO_ERRORS_SCHEMA, ChangeDetectionStrategy } from '@angular/core';
import { UserDefinedExecutionContext } from '@wm/core';
import { initScript } from './OrdersList.component.script';
import { getVariables } from './OrdersList.component.variables';
import { expressionData } from './OrdersList.component.expressions';
import { CommonModule } from '@angular/common';
import { BasePageComponent } from '@wm/runtime/base';

import { PartialParamHandlerDirective as WM_PartialParamHandlerDirective } from '@wm/components/base';
import { PartialContainerDirective as WM_PartialContainerDirective } from '@wm/components/base';
import { LayoutGridColumnDirective as WM_LayoutGridColumnDirective } from '@wm/components/containers/layout-grid';
import { LayoutGridRowDirective as WM_LayoutGridRowDirective } from '@wm/components/containers/layout-grid';
import { LayoutgridDirective as WM_LayoutgridDirective } from '@wm/components/containers/layout-grid';
import { ContentComponent as WM_ContentComponent } from '@wm/components/page';
import { PageContentComponent as WM_PageContentComponent } from '@wm/components/page';
import { PageDirective as WM_PageDirective } from '@wm/components/page';
import { FooterDirective as WM_FooterDirective } from '@wm/components/page/footer';
import { HeaderComponent as WM_HeaderComponent } from '@wm/components/page/header';
import { LeftPanelDirective as WM_LeftPanelDirective } from '@wm/components/page/left-panel';
import { PrefabDirective as WM_PrefabDirective } from '@wm/components/prefab';
import { PrefabDirective as PrefabLoader } from '@wm/runtime/base';

import { HeaderComponent as PartialHeaderComponent} from '../../partials/header/header.component';
import { LeftnavComponent as PartialLeftnavComponent} from '../../partials/leftnav/leftnav.component';
import { FooterComponent as PartialFooterComponent} from '../../partials/footer/footer.component';


const requiredComponentModules = [
    WM_PartialParamHandlerDirective,
	WM_PartialContainerDirective,
	WM_LayoutGridColumnDirective,
	WM_LayoutGridRowDirective,
	WM_LayoutgridDirective,
	WM_ContentComponent,
	WM_PageContentComponent,
	WM_PageDirective,
	WM_FooterDirective,
	WM_HeaderComponent,
	WM_LeftPanelDirective,
	WM_PrefabDirective,
	PrefabLoader
];

const requiredCustomWidgetComponents= [
    
]

const requiredPartialModules: any[] = [
    PartialHeaderComponent,
	PartialLeftnavComponent,
	PartialFooterComponent
];

@Component({
    changeDetection: ChangeDetectionStrategy.Eager,
    selector: 'app-page-OrdersList',
    templateUrl: './OrdersList.component.html',
    styleUrls: ['./OrdersList.component.css'],
    encapsulation: ViewEncapsulation.None,
    providers: [
        {
            provide: UserDefinedExecutionContext,
            useExisting: OrdersListComponent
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
export class OrdersListComponent extends BasePageComponent {

    override pageName = 'OrdersList';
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
