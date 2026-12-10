import { Component, Injector, Optional, ViewEncapsulation, ChangeDetectionStrategy } from '@angular/core';
import { UserDefinedExecutionContext } from '@wm/core';
import { initScript } from './topnav.component.script';
import { getVariables } from './topnav.component.variables';
import { expressionData } from './topnav.component.expressions';
import { AppRef, BasePartialComponent } from '@wm/runtime/base';
import { CommonModule } from '@angular/common';
import { PartialDirective as WM_PartialDirective } from '@wm/components/base';
import { AnchorComponent as WM_AnchorComponent } from '@wm/components/basic/anchor';
import { NavComponent as WM_NavComponent } from '@wm/components/navigation/menu';
import { NavItemDirective as WM_NavItemDirective } from '@wm/components/navigation/menu';
import { NavbarComponent as WM_NavbarComponent } from '@wm/components/navigation/navbar';


const requiredComponentModules = [
    WM_PartialDirective,
	WM_AnchorComponent,
	WM_NavComponent,
	WM_NavItemDirective,
	WM_NavbarComponent
];

const requiredPartialModules: any[] = [
    
];


@Component({
    changeDetection: ChangeDetectionStrategy.Eager,
    selector: 'app-partial-topnav',
    templateUrl: './topnav.component.html',
    styleUrls: ['./topnav.component.css'],
    encapsulation: ViewEncapsulation.None,
    providers: [
        {
            provide: UserDefinedExecutionContext,
            useExisting: TopnavComponent
        }
    ],
    standalone: true,
    imports: [
        ...requiredComponentModules,
        ...requiredPartialModules, 
        CommonModule
    ],
})
export class TopnavComponent extends BasePartialComponent {

    override partialName = 'topnav';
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
