import { Component, Injector, Optional, ViewEncapsulation, ChangeDetectionStrategy } from '@angular/core';
import { UserDefinedExecutionContext } from '@wm/core';
import { initScript } from './header.component.script';
import { getVariables } from './header.component.variables';
import { expressionData } from './header.component.expressions';
import { AppRef, BasePartialComponent } from '@wm/runtime/base';
import { CommonModule } from '@angular/common';
import { PartialParamHandlerDirective as WM_PartialParamHandlerDirective } from '@wm/components/base';
import { PartialContainerDirective as WM_PartialContainerDirective } from '@wm/components/base';
import { ContainerDirective as WM_ContainerDirective } from '@wm/components/base';
import { PartialDirective as WM_PartialDirective } from '@wm/components/base';
import { AnchorComponent as WM_AnchorComponent } from '@wm/components/basic/anchor';
import { PictureDirective as WM_PictureDirective } from '@wm/components/basic/picture';
import { LayoutGridColumnDirective as WM_LayoutGridColumnDirective } from '@wm/components/containers/layout-grid';
import { LayoutGridRowDirective as WM_LayoutGridRowDirective } from '@wm/components/containers/layout-grid';
import { LayoutgridDirective as WM_LayoutgridDirective } from '@wm/components/containers/layout-grid';
import { MenuComponent as WM_MenuComponent } from '@wm/components/navigation/menu';
import { MenuDropdownComponent as WM_MenuDropdownComponent } from '@wm/components/navigation/menu';
import { NavComponent as WM_NavComponent } from '@wm/components/navigation/menu';
import { NavItemDirective as WM_NavItemDirective } from '@wm/components/navigation/menu';
import { NavigationControlDirective as WM_NavigationControlDirective } from '@wm/components/navigation/menu';
import { BsDropdownModule as ngxBsDropdownModule } from 'ngx-bootstrap/dropdown';


const requiredComponentModules = [
    WM_PartialParamHandlerDirective,
	WM_PartialContainerDirective,
	WM_ContainerDirective,
	WM_PartialDirective,
	WM_AnchorComponent,
	WM_PictureDirective,
	WM_LayoutGridColumnDirective,
	WM_LayoutGridRowDirective,
	WM_LayoutgridDirective,
	WM_MenuComponent,
	WM_MenuDropdownComponent,
	WM_NavComponent,
	WM_NavItemDirective,
	WM_NavigationControlDirective,
	ngxBsDropdownModule
];

const requiredPartialModules: any[] = [
    
];


@Component({
    changeDetection: ChangeDetectionStrategy.Eager,
    selector: 'app-partial-header',
    templateUrl: './header.component.html',
    styleUrls: ['./header.component.css'],
    encapsulation: ViewEncapsulation.None,
    providers: [
        {
            provide: UserDefinedExecutionContext,
            useExisting: HeaderComponent
        }
    ],
    standalone: true,
    imports: [
        ...requiredComponentModules,
        ...requiredPartialModules, 
        CommonModule
    ],
})
export class HeaderComponent extends BasePartialComponent {

    override partialName = 'header';
    [key: string]: any;
    

    constructor() {
        super();
        super.init();
    }

    getVariables() {
        return getVariables();
    }

    evalUserScript(Partial: BasePartialComponent, App: AppRef, Utils: any) {
        initScript(Partial, App, Utils);
    }

    getExpressions() {
        return expressionData;
    }

}
