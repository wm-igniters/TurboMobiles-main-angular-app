import { Component, Injector, Optional, ViewEncapsulation, ChangeDetectionStrategy } from '@angular/core';
import { UserDefinedExecutionContext } from '@wm/core';
import { initScript } from './footer.component.script';
import { getVariables } from './footer.component.variables';
import { expressionData } from './footer.component.expressions';
import { AppRef, BasePartialComponent } from '@wm/runtime/base';
import { CommonModule } from '@angular/common';
import { PartialParamHandlerDirective as WM_PartialParamHandlerDirective } from '@wm/components/base';
import { PartialContainerDirective as WM_PartialContainerDirective } from '@wm/components/base';
import { ContainerDirective as WM_ContainerDirective } from '@wm/components/base';
import { PartialDirective as WM_PartialDirective } from '@wm/components/base';
import { IconComponent as WM_IconComponent } from '@wm/components/basic/icon';
import { LabelDirective as WM_LabelDirective } from '@wm/components/basic/label';
import { LayoutGridColumnDirective as WM_LayoutGridColumnDirective } from '@wm/components/containers/layout-grid';
import { LayoutGridRowDirective as WM_LayoutGridRowDirective } from '@wm/components/containers/layout-grid';
import { LayoutgridDirective as WM_LayoutgridDirective } from '@wm/components/containers/layout-grid';


const requiredComponentModules = [
    WM_PartialParamHandlerDirective,
	WM_PartialContainerDirective,
	WM_ContainerDirective,
	WM_PartialDirective,
	WM_IconComponent,
	WM_LabelDirective,
	WM_LayoutGridColumnDirective,
	WM_LayoutGridRowDirective,
	WM_LayoutgridDirective
];

const requiredPartialModules: any[] = [
    
];


@Component({
    changeDetection: ChangeDetectionStrategy.Eager,
    selector: 'app-partial-footer',
    templateUrl: './footer.component.html',
    styleUrls: ['./footer.component.css'],
    encapsulation: ViewEncapsulation.None,
    providers: [
        {
            provide: UserDefinedExecutionContext,
            useExisting: FooterComponent
        }
    ],
    standalone: true,
    imports: [
        ...requiredComponentModules,
        ...requiredPartialModules, 
        CommonModule
    ],
})
export class FooterComponent extends BasePartialComponent {

    override partialName = 'footer';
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
