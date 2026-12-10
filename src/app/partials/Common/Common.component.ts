import { Component, Injector, Optional, ViewEncapsulation, ChangeDetectionStrategy } from '@angular/core';
import { UserDefinedExecutionContext } from '@wm/core';
import { initScript } from './Common.component.script';
import { getVariables } from './Common.component.variables';
import { expressionData } from './Common.component.expressions';
import { AppRef, BasePartialComponent } from '@wm/runtime/base';
import { CommonModule } from '@angular/common';
import { PartialParamHandlerDirective as WM_PartialParamHandlerDirective } from '@wm/components/base';
import { PartialContainerDirective as WM_PartialContainerDirective } from '@wm/components/base';
import { FormsModule as ngFormsModule } from '@angular/forms';
import { ReactiveFormsModule as ngReactiveFormsModule } from '@angular/forms';
import { ContainerDirective as WM_ContainerDirective } from '@wm/components/base';
import { PartialDirective as WM_PartialDirective } from '@wm/components/base';
import { AnchorComponent as WM_AnchorComponent } from '@wm/components/basic/anchor';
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
import { DialogFooterDirective as WM_DialogFooterDirective } from '@wm/components/dialogs';
import { AlertDialogComponent as WM_AlertDialogComponent } from '@wm/components/dialogs/alert-dialog';
import { ConfirmDialogComponent as WM_ConfirmDialogComponent } from '@wm/components/dialogs/confirm-dialog';
import { DialogComponent as WM_DialogComponent } from '@wm/components/dialogs/design-dialog';
import { LoginDialogDirective as WM_LoginDialogDirective } from '@wm/components/dialogs/login-dialog';
import { ButtonComponent as WM_ButtonComponent } from '@wm/components/input/button';
import { CaptionPositionDirective as WM_CaptionPositionDirective } from '@wm/components/input/caption-position';
import { InputCalendarComponent as WM_InputCalendarComponent } from '@wm/components/input/text';
import { InputColorComponent as WM_InputColorComponent } from '@wm/components/input/text';
import { InputEmailComponent as WM_InputEmailComponent } from '@wm/components/input/text';
import { InputNumberComponent as WM_InputNumberComponent } from '@wm/components/input/text';
import { InputTextComponent as WM_InputTextComponent } from '@wm/components/input/text';


const requiredComponentModules = [
    WM_PartialParamHandlerDirective,
	WM_PartialContainerDirective,
	ngFormsModule,
	ngReactiveFormsModule,
	WM_ContainerDirective,
	WM_PartialDirective,
	WM_AnchorComponent,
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
	WM_DialogFooterDirective,
	WM_AlertDialogComponent,
	WM_ConfirmDialogComponent,
	WM_DialogComponent,
	WM_LoginDialogDirective,
	WM_ButtonComponent,
	WM_CaptionPositionDirective,
	WM_InputCalendarComponent,
	WM_InputColorComponent,
	WM_InputEmailComponent,
	WM_InputNumberComponent,
	WM_InputTextComponent
];

const requiredPartialModules: any[] = [
    
];


@Component({
    changeDetection: ChangeDetectionStrategy.Eager,
    selector: 'app-partial-Common',
    templateUrl: './Common.component.html',
    styleUrls: ['./Common.component.css'],
    encapsulation: ViewEncapsulation.None,
    providers: [
        {
            provide: UserDefinedExecutionContext,
            useExisting: CommonComponent
        }
    ],
    standalone: true,
    imports: [
        ...requiredComponentModules,
        ...requiredPartialModules, 
        CommonModule
    ],
})
export class CommonComponent extends BasePartialComponent {

    override partialName = 'Common';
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
