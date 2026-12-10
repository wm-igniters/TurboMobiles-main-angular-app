import { Component, ViewEncapsulation, NO_ERRORS_SCHEMA, ChangeDetectionStrategy } from '@angular/core';
import { UserDefinedExecutionContext } from '@wm/core';
import { initScript } from './Main.component.script';
import { getVariables } from './Main.component.variables';
import { expressionData } from './Main.component.expressions';
import { CommonModule } from '@angular/common';
import { BasePageComponent } from '@wm/runtime/base';

import { PartialParamHandlerDirective as WM_PartialParamHandlerDirective } from '@wm/components/base';
import { PartialContainerDirective as WM_PartialContainerDirective } from '@wm/components/base';
import { ContentComponent as WM_ContentComponent } from '@wm/components/page';
import { PageContentComponent as WM_PageContentComponent } from '@wm/components/page';
import { PageDirective as WM_PageDirective } from '@wm/components/page';
import { HeaderComponent as WM_HeaderComponent } from '@wm/components/page/header';
import { LeftPanelDirective as WM_LeftPanelDirective } from '@wm/components/page/left-panel';

import { HeaderComponent as PartialHeaderComponent} from '../../partials/header/header.component';
import { LeftnavComponent as PartialLeftnavComponent} from '../../partials/leftnav/leftnav.component';


const requiredComponentModules = [
    WM_PartialParamHandlerDirective,
	WM_PartialContainerDirective,
	WM_ContentComponent,
	WM_PageContentComponent,
	WM_PageDirective,
	WM_HeaderComponent,
	WM_LeftPanelDirective
];

const requiredCustomWidgetComponents= [
    
]

const requiredPartialModules: any[] = [
    PartialHeaderComponent,
	PartialLeftnavComponent
];

@Component({
    changeDetection: ChangeDetectionStrategy.Eager,
    selector: 'app-page-Main',
    templateUrl: './Main.component.html',
    styleUrls: ['./Main.component.css'],
    encapsulation: ViewEncapsulation.None,
    providers: [
        {
            provide: UserDefinedExecutionContext,
            useExisting: MainComponent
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
export class MainComponent extends BasePageComponent {

    override pageName = 'Main';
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
