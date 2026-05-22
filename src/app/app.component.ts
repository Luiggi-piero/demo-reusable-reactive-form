import { FormStudentAdvanced2Component } from './form-advanced-2/form-student-advanced-2/form-student-advanced-2.component';
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { FormStudentBasicComponent } from './form-student-basic/form-student-basic.component';
import { FormStudentMiddleComponent } from './form-middle/form-student-middle/form-student-middle.component';
import { FormStudentAdvancedComponent } from './form-advanced/form-student-advanced/form-student-advanced.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    FormStudentBasicComponent,
    FormStudentMiddleComponent,
    FormStudentAdvancedComponent,
    FormStudentAdvanced2Component,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  title = 'demo-reusable-reactive-form';
}
