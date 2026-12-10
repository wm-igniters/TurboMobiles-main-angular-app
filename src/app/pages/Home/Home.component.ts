import { Component, ViewEncapsulation, NO_ERRORS_SCHEMA, ChangeDetectionStrategy } from '@angular/core';
import { UserDefinedExecutionContext } from '@wm/core';
import { initScript } from './Home.component.script';
import { getVariables } from './Home.component.variables';
import { expressionData } from './Home.component.expressions';
import { CommonModule } from '@angular/common';
import { BasePageComponent } from '@wm/runtime/base';

import { PartialParamHandlerDirective as WM_PartialParamHandlerDirective } from '@wm/components/base';
import { PartialContainerDirective as WM_PartialContainerDirective } from '@wm/components/base';
import { ContainerDirective as WM_ContainerDirective } from '@wm/components/base';
import { LabelDirective as WM_LabelDirective } from '@wm/components/basic/label';
import { PictureDirective as WM_PictureDirective } from '@wm/components/basic/picture';
import { LayoutGridColumnDirective as WM_LayoutGridColumnDirective } from '@wm/components/containers/layout-grid';
import { LayoutGridRowDirective as WM_LayoutGridRowDirective } from '@wm/components/containers/layout-grid';
import { LayoutgridDirective as WM_LayoutgridDirective } from '@wm/components/containers/layout-grid';
import { LinearLayoutDirective as WM_LinearLayoutDirective } from '@wm/components/containers/linear-layout';
import { LinearLayoutItemDirective as WM_LinearLayoutItemDirective } from '@wm/components/containers/linear-layout';
import { ContentComponent as WM_ContentComponent } from '@wm/components/page';
import { PageContentComponent as WM_PageContentComponent } from '@wm/components/page';
import { PageDirective as WM_PageDirective } from '@wm/components/page';
import { HeaderComponent as WM_HeaderComponent } from '@wm/components/page/header';
import { PrefabDirective as WM_PrefabDirective } from '@wm/components/prefab';
import { PrefabDirective as PrefabLoader } from '@wm/runtime/base';

import { HeaderComponent as PartialHeaderComponent} from '../../partials/header/header.component';


const requiredComponentModules = [
    WM_PartialParamHandlerDirective,
	WM_PartialContainerDirective,
	WM_ContainerDirective,
	WM_LabelDirective,
	WM_PictureDirective,
	WM_LayoutGridColumnDirective,
	WM_LayoutGridRowDirective,
	WM_LayoutgridDirective,
	WM_LinearLayoutDirective,
	WM_LinearLayoutItemDirective,
	WM_ContentComponent,
	WM_PageContentComponent,
	WM_PageDirective,
	WM_HeaderComponent,
	WM_PrefabDirective,
	PrefabLoader
];

const requiredCustomWidgetComponents= [
    
]

const requiredPartialModules: any[] = [
    PartialHeaderComponent
];

@Component({
    changeDetection: ChangeDetectionStrategy.Eager,
    selector: 'app-page-Home',
    templateUrl: './Home.component.html',
    styleUrls: ['./Home.component.css'],
    encapsulation: ViewEncapsulation.None,
    providers: [
        {
            provide: UserDefinedExecutionContext,
            useExisting: HomeComponent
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
export class HomeComponent extends BasePageComponent {

    override pageName = 'Home';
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
