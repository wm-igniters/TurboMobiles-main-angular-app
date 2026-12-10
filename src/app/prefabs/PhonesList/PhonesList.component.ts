import { Component, Injector, ViewEncapsulation, CUSTOM_ELEMENTS_SCHEMA, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule as NgCommonModule } from '@angular/common';
import { UserDefinedExecutionContext } from '@wm/core';
import { initScript } from './PhonesList.component.script';
import { getVariables } from './PhonesList.component.variables';
import { expressionData } from './PhonesList.component.expressions';
import { BasePrefabComponent } from '@wm/runtime/base';
import { PartialParamHandlerDirective as WM_PartialParamHandlerDirective } from '@wm/components/base';
import { PartialContainerDirective as WM_PartialContainerDirective } from '@wm/components/base';
import { FormsModule as ngFormsModule } from '@angular/forms';
import { ContainerDirective as WM_ContainerDirective } from '@wm/components/base';
import { ShowInDeviceDirective as WM_ShowInDeviceDirective } from '@wm/components/base';
import { LabelDirective as WM_LabelDirective } from '@wm/components/basic/label';
import { PictureDirective as WM_PictureDirective } from '@wm/components/basic/picture';
import { LayoutGridColumnDirective as WM_LayoutGridColumnDirective } from '@wm/components/containers/layout-grid';
import { LayoutGridRowDirective as WM_LayoutGridRowDirective } from '@wm/components/containers/layout-grid';
import { LayoutgridDirective as WM_LayoutgridDirective } from '@wm/components/containers/layout-grid';
import { CardActionsDirective as WM_CardActionsDirective } from '@wm/components/data/card';
import { CardComponent as WM_CardComponent } from '@wm/components/data/card';
import { CardContentComponent as WM_CardContentComponent } from '@wm/components/data/card';
import { CardFooterDirective as WM_CardFooterDirective } from '@wm/components/data/card';
import { ListComponent as WM_ListComponent } from '@wm/components/data/list';
import { ListItemDirective as WM_ListItemDirective } from '@wm/components/data/list';
import { PaginationComponent as WM_PaginationComponent } from '@wm/components/data/pagination';
import { ButtonComponent as WM_ButtonComponent } from '@wm/components/input/button';
import { MenuComponent as WM_MenuComponent } from '@wm/components/navigation/menu';
import { MenuDropdownComponent as WM_MenuDropdownComponent } from '@wm/components/navigation/menu';
import { NavComponent as WM_NavComponent } from '@wm/components/navigation/menu';
import { NavItemDirective as WM_NavItemDirective } from '@wm/components/navigation/menu';
import { NavigationControlDirective as WM_NavigationControlDirective } from '@wm/components/navigation/menu';
import { PrefabContainerDirective as WM_PrefabContainerDirective } from '@wm/components/prefab';
import { BsDropdownModule as ngxBsDropdownModule } from 'ngx-bootstrap/dropdown';
import { PaginationModule as ngxPaginationModule } from 'ngx-bootstrap/pagination';


const requiredComponentModules = [
    WM_PartialParamHandlerDirective,
	WM_PartialContainerDirective,
	ngFormsModule,
	WM_ContainerDirective,
	WM_ShowInDeviceDirective,
	WM_LabelDirective,
	WM_PictureDirective,
	WM_LayoutGridColumnDirective,
	WM_LayoutGridRowDirective,
	WM_LayoutgridDirective,
	WM_CardActionsDirective,
	WM_CardComponent,
	WM_CardContentComponent,
	WM_CardFooterDirective,
	WM_ListComponent,
	WM_ListItemDirective,
	WM_PaginationComponent,
	WM_ButtonComponent,
	WM_MenuComponent,
	WM_MenuDropdownComponent,
	WM_NavComponent,
	WM_NavItemDirective,
	WM_NavigationControlDirective,
	WM_PrefabContainerDirective,
	ngxBsDropdownModule,
	ngxPaginationModule
];

const requiredPartialModules = [
    
];

@Component({
    changeDetection: ChangeDetectionStrategy.Eager,
    selector: 'app-prefab-PhonesList',
    templateUrl: './PhonesList.component.html',
    styleUrls: ['./PhonesList.component.css'],
    encapsulation: ViewEncapsulation.None,
    providers: [
        {
            provide: UserDefinedExecutionContext,
            useExisting: PhonesListComponent
        }
    ],
    standalone: true,
    imports: [
        ...requiredComponentModules,
        ...requiredPartialModules,
        NgCommonModule
    ],
})
export class PhonesListComponent extends BasePrefabComponent {

    prefabName = 'PhonesList';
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
