import { FormGroup } from '@angular/forms';

// - Retorna el valor del control del formulario, pero tipado
// - Para tener el tipado fuerte y usar sus propiedades de forma más rápida
export const getFormControlValueAsType = <T>(
  formGroup: FormGroup,
  controlName: string,
): T | null => {
  const control = formGroup.get(controlName);

  if (control) {
    return control.value as T;
  }
  return null;
};
