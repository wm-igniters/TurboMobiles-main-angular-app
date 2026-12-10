import { Component, Injector, Optional, ViewEncapsulation, ChangeDetectionStrategy } from '@angular/core';
import { UserDefinedExecutionContext } from '@wm/core';
import { initScript } from './rightnav.component.script';
import { getVariables } from './rightnav.component.variables';
import { expressionData } from './rightnav.component.expressions';
import { AppRef, BasePartialComponent } from '@wm/runtime/base';
import { CommonModule } from '@angular/common';
import { PartialDirective as WM_PartialDirective } from '@wm/components/base';
import { AnchorComponent as WM_AnchorComponent } from '@wm/components/basic/anchor';
import { NavComponent as WM_NavComponent } from '@wm/components/navigation/menu';
import { NavItemDirective as WM_NavItemDirective } from '@wm/components/navigation/menu';


const requiredComponentModules = [
    WM_PartialDirective,
	WM_AnchorComponent,
	WM_NavComponent,
	WM_NavItemDirective
];

const requiredPartialModules: any[] = [
    
];


@Component({
    changeDetection: ChangeDetectionStrategy.Eager,
    selector: 'app-partial-rightnav',
    templateUrl: './rightnav.component.html',
    styleUrls: ['./rightnav.component.css'],
    encapsulation: ViewEncapsulation.None,
    providers: [
        {
            provide: UserDefinedExecutionContext,
            useExisting: RightnavComponent
        }
    ],
    standalone: true,
    imports: [
        ...requiredComponentModules,
        ...requiredPartialModules, 
        CommonModule
    ],
})
export class RightnavComponent extends BasePartialComponent {

    override partialName = 'rightnav';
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
