import { Component, Injector, ViewEncapsulation, CUSTOM_ELEMENTS_SCHEMA, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule as NgCommonModule } from '@angular/common';
import { UserDefinedExecutionContext } from '@wm/core';
import { initScript } from './ProductDetails.component.script';
import { getVariables } from './ProductDetails.component.variables';
import { expressionData } from './ProductDetails.component.expressions';
import { BasePrefabComponent } from '@wm/runtime/base';
import { PartialParamHandlerDirective as WM_PartialParamHandlerDirective } from '@wm/components/base';
import { PartialContainerDirective as WM_PartialContainerDirective } from '@wm/components/base';
import { FormsModule as ngFormsModule } from '@angular/forms';
import { ContainerDirective as WM_ContainerDirective } from '@wm/components/base';
import { ShowInDeviceDirective as WM_ShowInDeviceDirective } from '@wm/components/base';
import { LabelDirective as WM_LabelDirective } from '@wm/components/basic/label';
import { LayoutGridColumnDirective as WM_LayoutGridColumnDirective } from '@wm/components/containers/layout-grid';
import { LayoutGridRowDirective as WM_LayoutGridRowDirective } from '@wm/components/containers/layout-grid';
import { LayoutgridDirective as WM_LayoutgridDirective } from '@wm/components/containers/layout-grid';
import { LinearLayoutDirective as WM_LinearLayoutDirective } from '@wm/components/containers/linear-layout';
import { LinearLayoutItemDirective as WM_LinearLayoutItemDirective } from '@wm/components/containers/linear-layout';
import { TabPaneComponent as WM_TabPaneComponent } from '@wm/components/containers/tabs';
import { TabsComponent as WM_TabsComponent } from '@wm/components/containers/tabs';
import { ListComponent as WM_ListComponent } from '@wm/components/data/list';
import { ListItemDirective as WM_ListItemDirective } from '@wm/components/data/list';
import { PaginationComponent as WM_PaginationComponent } from '@wm/components/data/pagination';
import { ButtonComponent as WM_ButtonComponent } from '@wm/components/input/button';
import { SwitchComponent as WM_SwitchComponent } from '@wm/components/input/switch';
import { PrefabContainerDirective as WM_PrefabContainerDirective } from '@wm/components/prefab';
import { PrefabDirective as WM_PrefabDirective } from '@wm/components/prefab';
import { PaginationModule as ngxPaginationModule } from 'ngx-bootstrap/pagination';
import { PrefabDirective as PrefabLoader } from '@wm/runtime/base';


const requiredComponentModules = [
    WM_PartialParamHandlerDirective,
	WM_PartialContainerDirective,
	ngFormsModule,
	WM_ContainerDirective,
	WM_ShowInDeviceDirective,
	WM_LabelDirective,
	WM_LayoutGridColumnDirective,
	WM_LayoutGridRowDirective,
	WM_LayoutgridDirective,
	WM_LinearLayoutDirective,
	WM_LinearLayoutItemDirective,
	WM_TabPaneComponent,
	WM_TabsComponent,
	WM_ListComponent,
	WM_ListItemDirective,
	WM_PaginationComponent,
	WM_ButtonComponent,
	WM_SwitchComponent,
	WM_PrefabContainerDirective,
	WM_PrefabDirective,
	ngxPaginationModule,
	PrefabLoader
];

const requiredPartialModules = [
    
];

@Component({
    changeDetection: ChangeDetectionStrategy.Eager,
    selector: 'app-prefab-ProductDetails',
    templateUrl: './ProductDetails.component.html',
    styleUrls: ['./ProductDetails.component.css'],
    encapsulation: ViewEncapsulation.None,
    providers: [
        {
            provide: UserDefinedExecutionContext,
            useExisting: ProductDetailsComponent
        }
    ],
    standalone: true,
    imports: [
        ...requiredComponentModules,
        ...requiredPartialModules,
        NgCommonModule
    ],
})
export class ProductDetailsComponent extends BasePrefabComponent {

    prefabName = 'ProductDetails';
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
