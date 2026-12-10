import { Component, Injector, ViewEncapsulation, CUSTOM_ELEMENTS_SCHEMA, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule as NgCommonModule } from '@angular/common';
import { UserDefinedExecutionContext } from '@wm/core';
import { initScript } from './ShopPhones.component.script';
import { getVariables } from './ShopPhones.component.variables';
import { expressionData } from './ShopPhones.component.expressions';
import { BasePrefabComponent } from '@wm/runtime/base';
import { PartialParamHandlerDirective as WM_PartialParamHandlerDirective } from '@wm/components/base';
import { PartialContainerDirective as WM_PartialContainerDirective } from '@wm/components/base';
import { FormsModule as ngFormsModule } from '@angular/forms';
import { ReactiveFormsModule as ngReactiveFormsModule } from '@angular/forms';
import { ContainerDirective as WM_ContainerDirective } from '@wm/components/base';
import { LazyLoadDirective as WM_LazyLoadDirective } from '@wm/components/base';
import { ShowInDeviceDirective as WM_ShowInDeviceDirective } from '@wm/components/base';
import { AnchorComponent as WM_AnchorComponent } from '@wm/components/basic/anchor';
import { IconComponent as WM_IconComponent } from '@wm/components/basic/icon';
import { LabelDirective as WM_LabelDirective } from '@wm/components/basic/label';
import { PictureDirective as WM_PictureDirective } from '@wm/components/basic/picture';
import { LayoutGridColumnDirective as WM_LayoutGridColumnDirective } from '@wm/components/containers/layout-grid';
import { LayoutGridRowDirective as WM_LayoutGridRowDirective } from '@wm/components/containers/layout-grid';
import { LayoutgridDirective as WM_LayoutgridDirective } from '@wm/components/containers/layout-grid';
import { LinearLayoutDirective as WM_LinearLayoutDirective } from '@wm/components/containers/linear-layout';
import { LinearLayoutItemDirective as WM_LinearLayoutItemDirective } from '@wm/components/containers/linear-layout';
import { WizardActionDirective as WM_WizardActionDirective } from '@wm/components/containers/wizard';
import { WizardComponent as WM_WizardComponent } from '@wm/components/containers/wizard';
import { WizardStepComponent as WM_WizardStepComponent } from '@wm/components/containers/wizard';
import { CardActionsDirective as WM_CardActionsDirective } from '@wm/components/data/card';
import { CardComponent as WM_CardComponent } from '@wm/components/data/card';
import { CardContentComponent as WM_CardContentComponent } from '@wm/components/data/card';
import { CardFooterDirective as WM_CardFooterDirective } from '@wm/components/data/card';
import { DependsonDirective as WM_DependsonDirective } from '@wm/components/data/form';
import { FormActionDirective as WM_FormActionDirective } from '@wm/components/data/form';
import { FormComponent as WM_FormComponent } from '@wm/components/data/form';
import { FormFieldDirective as WM_FormFieldDirective } from '@wm/components/data/form';
import { FormWidgetDirective as WM_FormWidgetDirective } from '@wm/components/data/form';
import { LiveActionsDirective as WM_LiveActionsDirective } from '@wm/components/data/form';
import { LiveFilterDirective as WM_LiveFilterDirective } from '@wm/components/data/form';
import { LiveFormDirective as WM_LiveFormDirective } from '@wm/components/data/form';
import { ListComponent as WM_ListComponent } from '@wm/components/data/list';
import { ListItemDirective as WM_ListItemDirective } from '@wm/components/data/list';
import { PaginationComponent as WM_PaginationComponent } from '@wm/components/data/pagination';
import { DialogFooterDirective as WM_DialogFooterDirective } from '@wm/components/dialogs';
import { DialogComponent as WM_DialogComponent } from '@wm/components/dialogs/design-dialog';
import { ButtonComponent as WM_ButtonComponent } from '@wm/components/input/button';
import { CaptionPositionDirective as WM_CaptionPositionDirective } from '@wm/components/input/caption-position';
import { CheckboxComponent as WM_CheckboxComponent } from '@wm/components/input/checkbox';
import { CompositeDirective as WM_CompositeDirective } from '@wm/components/input/composite';
import { SelectComponent as WM_SelectComponent } from '@wm/components/input/select';
import { SwitchComponent as WM_SwitchComponent } from '@wm/components/input/switch';
import { InputCalendarComponent as WM_InputCalendarComponent } from '@wm/components/input/text';
import { InputColorComponent as WM_InputColorComponent } from '@wm/components/input/text';
import { InputEmailComponent as WM_InputEmailComponent } from '@wm/components/input/text';
import { InputNumberComponent as WM_InputNumberComponent } from '@wm/components/input/text';
import { InputTextComponent as WM_InputTextComponent } from '@wm/components/input/text';
import { MenuComponent as WM_MenuComponent } from '@wm/components/navigation/menu';
import { MenuDropdownComponent as WM_MenuDropdownComponent } from '@wm/components/navigation/menu';
import { NavComponent as WM_NavComponent } from '@wm/components/navigation/menu';
import { NavItemDirective as WM_NavItemDirective } from '@wm/components/navigation/menu';
import { NavigationControlDirective as WM_NavigationControlDirective } from '@wm/components/navigation/menu';
import { PrefabContainerDirective as WM_PrefabContainerDirective } from '@wm/components/prefab';
import { PrefabDirective as WM_PrefabDirective } from '@wm/components/prefab';
import { BsDropdownModule as ngxBsDropdownModule } from 'ngx-bootstrap/dropdown';
import { PaginationModule as ngxPaginationModule } from 'ngx-bootstrap/pagination';
import { PrefabDirective as PrefabLoader } from '@wm/runtime/base';


const requiredComponentModules = [
    WM_PartialParamHandlerDirective,
	WM_PartialContainerDirective,
	ngFormsModule,
	ngReactiveFormsModule,
	WM_ContainerDirective,
	WM_LazyLoadDirective,
	WM_ShowInDeviceDirective,
	WM_AnchorComponent,
	WM_IconComponent,
	WM_LabelDirective,
	WM_PictureDirective,
	WM_LayoutGridColumnDirective,
	WM_LayoutGridRowDirective,
	WM_LayoutgridDirective,
	WM_LinearLayoutDirective,
	WM_LinearLayoutItemDirective,
	WM_WizardActionDirective,
	WM_WizardComponent,
	WM_WizardStepComponent,
	WM_CardActionsDirective,
	WM_CardComponent,
	WM_CardContentComponent,
	WM_CardFooterDirective,
	WM_DependsonDirective,
	WM_FormActionDirective,
	WM_FormComponent,
	WM_FormFieldDirective,
	WM_FormWidgetDirective,
	WM_LiveActionsDirective,
	WM_LiveFilterDirective,
	WM_LiveFormDirective,
	WM_ListComponent,
	WM_ListItemDirective,
	WM_PaginationComponent,
	WM_DialogFooterDirective,
	WM_DialogComponent,
	WM_ButtonComponent,
	WM_CaptionPositionDirective,
	WM_CheckboxComponent,
	WM_CompositeDirective,
	WM_SelectComponent,
	WM_SwitchComponent,
	WM_InputCalendarComponent,
	WM_InputColorComponent,
	WM_InputEmailComponent,
	WM_InputNumberComponent,
	WM_InputTextComponent,
	WM_MenuComponent,
	WM_MenuDropdownComponent,
	WM_NavComponent,
	WM_NavItemDirective,
	WM_NavigationControlDirective,
	WM_PrefabContainerDirective,
	WM_PrefabDirective,
	ngxBsDropdownModule,
	ngxPaginationModule,
	PrefabLoader
];

const requiredPartialModules = [
    
];

@Component({
    changeDetection: ChangeDetectionStrategy.Eager,
    selector: 'app-prefab-ShopPhones',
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
        NgCommonModule
    ],
})
export class ShopPhonesComponent extends BasePrefabComponent {

    prefabName = 'ShopPhones';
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
