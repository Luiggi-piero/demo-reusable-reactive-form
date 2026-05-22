import { CommonModule } from '@angular/common';
import { Component, inject, Input, OnInit } from '@angular/core';
import {
  ControlContainer,
  FormGroup,
  NonNullableFormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { IPersonDataForm } from '../../model/person-data-model';

@Component({
  selector: 'app-person-data-advanced',
  standalone: true,
  imports: [
    MatFormFieldModule,
    MatInputModule,
    ReactiveFormsModule,
    CommonModule,
  ],
  templateUrl: './person-data-advanced.component.html',
  styleUrl: './person-data-advanced.component.scss',
  viewProviders: [
    {
      provide: ControlContainer,
      // - Busca la referencia al instancia de ControlContainter, pero fuera de este componente
      // - Busca la referencia al control container más cercano, es del padre
      useFactory: () => inject(ControlContainer, { skipSelf: true }),
    },
  ],
})
export class PersonDataAdvancedComponent implements OnInit {
  @Input({ required: true }) title = '';
  @Input({ required: true }) controlKey = '';

  // parentContainer es una referencia al contenedor del formulario padre.
  parentContainer = inject(ControlContainer);
  private readonly _formBuilder = inject(NonNullableFormBuilder);

  ngOnInit(): void {
    // Toma la instancia del formulario padre y agregamos un nuevo control
    this.parentFormGroup.addControl(
      this.controlKey, // Nombre del control, viene del input
      // Nuevo control agregado, en este caso es un formgroup
      this._formBuilder.group<IPersonDataForm>({
        names: this._formBuilder.control('', {
          validators: [Validators.required],
        }),
        lastName: this._formBuilder.control('', {
          validators: [Validators.required],
        }),
      }),
    );
  }

  get parentFormGroup() {
    return this.parentContainer.control as FormGroup;
  }
}
