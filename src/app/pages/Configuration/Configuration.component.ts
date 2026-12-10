import { Component, ViewEncapsulation, NO_ERRORS_SCHEMA, ChangeDetectionStrategy } from '@angular/core';
import { UserDefinedExecutionContext } from '@wm/core';
import { initScript } from './Configuration.component.script';
import { getVariables } from './Configuration.component.variables';
import { expressionData } from './Configuration.component.expressions';
import { CommonModule } from '@angular/common';
import { BasePageComponent } from '@wm/runtime/base';

import { PartialParamHandlerDirective as WM_PartialParamHandlerDirective } from '@wm/components/base';
import { PartialContainerDirective as WM_PartialContainerDirective } from '@wm/components/base';
import { FormsModule as ngFormsModule } from '@angular/forms';
import { ReactiveFormsModule as ngReactiveFormsModule } from '@angular/forms';
import { ContainerDirective as WM_ContainerDirective } from '@wm/components/base';
import { AnchorComponent as WM_AnchorComponent } from '@wm/components/basic/anchor';
import { LabelDirective as WM_LabelDirective } from '@wm/components/basic/label';
import { LayoutGridColumnDirective as WM_LayoutGridColumnDirective } from '@wm/components/containers/layout-grid';
import { LayoutGridRowDirective as WM_LayoutGridRowDirective } from '@wm/components/containers/layout-grid';
import { LayoutgridDirective as WM_LayoutgridDirective } from '@wm/components/containers/layout-grid';
import { ListComponent as WM_ListComponent } from '@wm/components/data/list';
import { ListItemDirective as WM_ListItemDirective } from '@wm/components/data/list';
import { PaginationComponent as WM_PaginationComponent } from '@wm/components/data/pagination';
import { TableActionDirective as WM_TableActionDirective } from '@wm/components/data/table';
import { TableCUDDirective as WM_TableCUDDirective } from '@wm/components/data/table';
import { TableColumnDirective as WM_TableColumnDirective } from '@wm/components/data/table';
import { TableColumnGroupDirective as WM_TableColumnGroupDirective } from '@wm/components/data/table';
import { TableComponent as WM_TableComponent } from '@wm/components/data/table';
import { TableFilterSortDirective as WM_TableFilterSortDirective } from '@wm/components/data/table';
import { TableRowActionDirective as WM_TableRowActionDirective } from '@wm/components/data/table';
import { TableRowDirective as WM_TableRowDirective } from '@wm/components/data/table';
import { ButtonComponent as WM_ButtonComponent } from '@wm/components/input/button';
import { CheckboxComponent as WM_CheckboxComponent } from '@wm/components/input/checkbox';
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
import { ContentComponent as WM_ContentComponent } from '@wm/components/page';
import { PageContentComponent as WM_PageContentComponent } from '@wm/components/page';
import { PageDirective as WM_PageDirective } from '@wm/components/page';
import { FooterDirective as WM_FooterDirective } from '@wm/components/page/footer';
import { HeaderComponent as WM_HeaderComponent } from '@wm/components/page/header';
import { LeftPanelDirective as WM_LeftPanelDirective } from '@wm/components/page/left-panel';
import { BsDropdownModule as ngxBsDropdownModule } from 'ngx-bootstrap/dropdown';
import { PaginationModule as ngxPaginationModule } from 'ngx-bootstrap/pagination';
import { TooltipModule as ngxTooltipModule } from 'ngx-bootstrap/tooltip';

import { HeaderComponent as PartialHeaderComponent} from '../../partials/header/header.component';
import { LeftnavComponent as PartialLeftnavComponent} from '../../partials/leftnav/leftnav.component';
import { FooterComponent as PartialFooterComponent} from '../../partials/footer/footer.component';


const requiredComponentModules = [
    WM_PartialParamHandlerDirective,
	WM_PartialContainerDirective,
	ngFormsModule,
	ngReactiveFormsModule,
	WM_ContainerDirective,
	WM_AnchorComponent,
	WM_LabelDirective,
	WM_LayoutGridColumnDirective,
	WM_LayoutGridRowDirective,
	WM_LayoutgridDirective,
	WM_ListComponent,
	WM_ListItemDirective,
	WM_PaginationComponent,
	WM_TableActionDirective,
	WM_TableCUDDirective,
	WM_TableColumnDirective,
	WM_TableColumnGroupDirective,
	WM_TableComponent,
	WM_TableFilterSortDirective,
	WM_TableRowActionDirective,
	WM_TableRowDirective,
	WM_ButtonComponent,
	WM_CheckboxComponent,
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
	WM_ContentComponent,
	WM_PageContentComponent,
	WM_PageDirective,
	WM_FooterDirective,
	WM_HeaderComponent,
	WM_LeftPanelDirective,
	ngxBsDropdownModule,
	ngxPaginationModule,
	ngxTooltipModule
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
    selector: 'app-page-Configuration',
    templateUrl: './Configuration.component.html',
    styleUrls: ['./Configuration.component.css'],
    encapsulation: ViewEncapsulation.None,
    providers: [
        {
            provide: UserDefinedExecutionContext,
            useExisting: ConfigurationComponent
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
export class ConfigurationComponent extends BasePageComponent {

    override pageName = 'Configuration';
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
