import { Component, Injector, ViewEncapsulation, CUSTOM_ELEMENTS_SCHEMA, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule as NgCommonModule } from '@angular/common';
import { UserDefinedExecutionContext } from '@wm/core';
import { initScript } from './PhoneOrderSummary.component.script';
import { getVariables } from './PhoneOrderSummary.component.variables';
import { expressionData } from './PhoneOrderSummary.component.expressions';
import { BasePrefabComponent } from '@wm/runtime/base';
import { PartialParamHandlerDirective as WM_PartialParamHandlerDirective } from '@wm/components/base';
import { PartialContainerDirective as WM_PartialContainerDirective } from '@wm/components/base';
import { FormsModule as ngFormsModule } from '@angular/forms';
import { ContainerDirective as WM_ContainerDirective } from '@wm/components/base';
import { LazyLoadDirective as WM_LazyLoadDirective } from '@wm/components/base';
import { IconComponent as WM_IconComponent } from '@wm/components/basic/icon';
import { LabelDirective as WM_LabelDirective } from '@wm/components/basic/label';
import { PictureDirective as WM_PictureDirective } from '@wm/components/basic/picture';
import { LayoutGridColumnDirective as WM_LayoutGridColumnDirective } from '@wm/components/containers/layout-grid';
import { LayoutGridRowDirective as WM_LayoutGridRowDirective } from '@wm/components/containers/layout-grid';
import { LayoutgridDirective as WM_LayoutgridDirective } from '@wm/components/containers/layout-grid';
import { ListComponent as WM_ListComponent } from '@wm/components/data/list';
import { ListItemDirective as WM_ListItemDirective } from '@wm/components/data/list';
import { PaginationComponent as WM_PaginationComponent } from '@wm/components/data/pagination';
import { PrefabContainerDirective as WM_PrefabContainerDirective } from '@wm/components/prefab';
import { PaginationModule as ngxPaginationModule } from 'ngx-bootstrap/pagination';


const requiredComponentModules = [
    WM_PartialParamHandlerDirective,
	WM_PartialContainerDirective,
	ngFormsModule,
	WM_ContainerDirective,
	WM_LazyLoadDirective,
	WM_IconComponent,
	WM_LabelDirective,
	WM_PictureDirective,
	WM_LayoutGridColumnDirective,
	WM_LayoutGridRowDirective,
	WM_LayoutgridDirective,
	WM_ListComponent,
	WM_ListItemDirective,
	WM_PaginationComponent,
	WM_PrefabContainerDirective,
	ngxPaginationModule
];

const requiredPartialModules = [
    
];

@Component({
    changeDetection: ChangeDetectionStrategy.Eager,
    selector: 'app-prefab-PhoneOrderSummary',
    templateUrl: './PhoneOrderSummary.component.html',
    styleUrls: ['./PhoneOrderSummary.component.css'],
    encapsulation: ViewEncapsulation.None,
    providers: [
        {
            provide: UserDefinedExecutionContext,
            useExisting: PhoneOrderSummaryComponent
        }
    ],
    standalone: true,
    imports: [
        ...requiredComponentModules,
        ...requiredPartialModules,
        NgCommonModule
    ],
})
export class PhoneOrderSummaryComponent extends BasePrefabComponent {

    prefabName = 'PhoneOrderSummary';
    [key: string]: any;
    

    constructor(public injector: Injector) {
        super();
        super.init();
    }

    getVariables() {
        return getVariables();
    }

    evalUserScript(Prefab, App, Utils) {
        initScript(Prefab, App, Utils);
    }

    getExpressions() {
        return expressionData;
    }

}
