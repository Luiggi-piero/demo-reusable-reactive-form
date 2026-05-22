import { Component, forwardRef, inject, Input } from '@angular/core';
import {
  AbstractControl,
  ControlValueAccessor,
  NG_VALIDATORS,
  NG_VALUE_ACCESSOR,
  NonNullableFormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  Validator,
  Validators,
} from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { IPersonData, IPersonDataForm } from '../../model/person-data-model';

@Component({
  selector: 'app-person-data',
  standalone: true,
  imports: [MatFormFieldModule, MatInputModule, ReactiveFormsModule],
  templateUrl: './person-data.component.html',
  styleUrl: './person-data.component.scss',
  providers: [
    /**
     * - Para  NG_VALUE_ACCESSOR
     * Cuando exista la instancia del componente(PersonDataComponent) aplica la referencia
     * de la api de CONTROL VALUE ACCESSOR a este componente
     * - Lo mismo para el NG_VALIDATORS
     */
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => PersonDataComponent),
      multi: true, // porque usamos más de un proveedor
    },
    {
      provide: NG_VALIDATORS,
      useExisting: forwardRef(() => PersonDataComponent),
      multi: true,
    },
  ],
})
export class PersonDataComponent implements ControlValueAccessor, Validator {
  @Input({ required: true }) title = '';

  private readonly _formBuilder = inject(NonNullableFormBuilder);

  private _onChanged: Function = (_value: {
    name: string;
    rating: number;
  }) => {};
  private _onTouch: Function = (_value: { name: string; rating: number }) => {};

  formGroup = this._formBuilder.group<IPersonDataForm>({
    names: this._formBuilder.control('', { validators: [Validators.required] }),
    lastName: this._formBuilder.control('', {
      validators: [Validators.required],
    }),
  });

  constructor() {
    // Cuando ocurran cambios en el formulario
    // se ejecutan los métodos para informar al form control relacionado
    // a este componente
    this.formGroup.valueChanges.subscribe(() => {
      const value = this.formGroup.value;
      this._onChanged(value);
      this._onTouch(value);
    });
  }

  //#region Implementaciones de Control Value Accessor

  // Inicializa el formulario
  writeValue(obj: IPersonData): void {
    if (obj) {
      this.formGroup.setValue(obj);
    }
  }

  /**
   * Sirve para que angular registre una función que se ejecuta
   * cada vez que exista un cambio de valor en este formulario(formGroup)
   * @param fn
   */
  registerOnChange(fn: Function): void {
    this._onChanged = fn;
  }

  /**
   * Sirve para que angular registre una función que se ejecuta
   * cada vez que exista un cambio touch  en este formulario(formGroup)
   * @param fn
   */
  registerOnTouched(fn: Function): void {
    this._onTouch = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    isDisabled ? this.formGroup.disable() : this.formGroup.enable();
  }
  //#endregion

  //#region Implementaciones de Validator
  /**
   *
   * - Los errores que se produzcan dentro de este formulario reactivo
   * se van a replicar/propagar hacia el formulario reactivo padre
   * - Si formGroup tiene algún error de validación el formulario padre
   * NO va a ser válido
   * - Agrega el proveedor NG_VALIDATOR
   */

  validate(_control: AbstractControl): ValidationErrors | null {
    return this.formGroup.valid ? null : { personData: true };
  }

  // Método que se ejecuta para registrar una función que se usará
  // en el registro del cambio de validación
  // - registerOnValidatorChange sirve para que Angular registre una función
  // que debe ejecutarse cuando cambian las validaciones del componente personalizado.
  registerOnValidatorChange?(fn: () => void): void {
    this._onChanged = fn;
  }
  //#endregion
}
