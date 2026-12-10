import { Component, ViewEncapsulation, NO_ERRORS_SCHEMA, ChangeDetectionStrategy } from '@angular/core';
import { UserDefinedExecutionContext } from '@wm/core';
import { initScript } from './Login.component.script';
import { getVariables } from './Login.component.variables';
import { expressionData } from './Login.component.expressions';
import { CommonModule } from '@angular/common';
import { BasePageComponent } from '@wm/runtime/base';

import { PartialParamHandlerDirective as WM_PartialParamHandlerDirective } from '@wm/components/base';
import { PartialContainerDirective as WM_PartialContainerDirective } from '@wm/components/base';
import { FormsModule as ngFormsModule } from '@angular/forms';
import { ReactiveFormsModule as ngReactiveFormsModule } from '@angular/forms';
import { LoginComponent as WM_LoginComponent } from '@wm/components/advanced/login';
import { ContainerDirective as WM_ContainerDirective } from '@wm/components/base';
import { IconComponent as WM_IconComponent } from '@wm/components/basic/icon';
import { LabelDirective as WM_LabelDirective } from '@wm/components/basic/label';
import { PictureDirective as WM_PictureDirective } from '@wm/components/basic/picture';
import { LayoutGridColumnDirective as WM_LayoutGridColumnDirective } from '@wm/components/containers/layout-grid';
import { LayoutGridRowDirective as WM_LayoutGridRowDirective } from '@wm/components/containers/layout-grid';
import { LayoutgridDirective as WM_LayoutgridDirective } from '@wm/components/containers/layout-grid';
import { DependsonDirective as WM_DependsonDirective } from '@wm/components/data/form';
import { FormActionDirective as WM_FormActionDirective } from '@wm/components/data/form';
import { FormComponent as WM_FormComponent } from '@wm/components/data/form';
import { FormFieldDirective as WM_FormFieldDirective } from '@wm/components/data/form';
import { FormWidgetDirective as WM_FormWidgetDirective } from '@wm/components/data/form';
import { LiveActionsDirective as WM_LiveActionsDirective } from '@wm/components/data/form';
import { LiveFilterDirective as WM_LiveFilterDirective } from '@wm/components/data/form';
import { LiveFormDirective as WM_LiveFormDirective } from '@wm/components/data/form';
import { ButtonComponent as WM_ButtonComponent } from '@wm/components/input/button';
import { CaptionPositionDirective as WM_CaptionPositionDirective } from '@wm/components/input/caption-position';
import { CheckboxComponent as WM_CheckboxComponent } from '@wm/components/input/checkbox';
import { InputCalendarComponent as WM_InputCalendarComponent } from '@wm/components/input/text';
import { InputColorComponent as WM_InputColorComponent } from '@wm/components/input/text';
import { InputEmailComponent as WM_InputEmailComponent } from '@wm/components/input/text';
import { InputNumberComponent as WM_InputNumberComponent } from '@wm/components/input/text';
import { InputTextComponent as WM_InputTextComponent } from '@wm/components/input/text';
import { ContentComponent as WM_ContentComponent } from '@wm/components/page';
import { PageContentComponent as WM_PageContentComponent } from '@wm/components/page';
import { PageDirective as WM_PageDirective } from '@wm/components/page';




const requiredComponentModules = [
    WM_PartialParamHandlerDirective,
	WM_PartialContainerDirective,
	ngFormsModule,
	ngReactiveFormsModule,
	WM_LoginComponent,
	WM_ContainerDirective,
	WM_IconComponent,
	WM_LabelDirective,
	WM_PictureDirective,
	WM_LayoutGridColumnDirective,
	WM_LayoutGridRowDirective,
	WM_LayoutgridDirective,
	WM_DependsonDirective,
	WM_FormActionDirective,
	WM_FormComponent,
	WM_FormFieldDirective,
	WM_FormWidgetDirective,
	WM_LiveActionsDirective,
	WM_LiveFilterDirective,
	WM_LiveFormDirective,
	WM_ButtonComponent,
	WM_CaptionPositionDirective,
	WM_CheckboxComponent,
	WM_InputCalendarComponent,
	WM_InputColorComponent,
	WM_InputEmailComponent,
	WM_InputNumberComponent,
	WM_InputTextComponent,
	WM_ContentComponent,
	WM_PageContentComponent,
	WM_PageDirective
];

const requiredCustomWidgetComponents= [
    
]

const requiredPartialModules: any[] = [
    
];

@Component({
    changeDetection: ChangeDetectionStrategy.Eager,
    selector: 'app-page-Login',
    templateUrl: './Login.component.html',
    styleUrls: ['./Login.component.css'],
    encapsulation: ViewEncapsulation.None,
    providers: [
        {
            provide: UserDefinedExecutionContext,
            useExisting: LoginComponent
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
export class LoginComponent extends BasePageComponent {

    override pageName = 'Login';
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
