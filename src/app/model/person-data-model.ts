import { FormControl, FormGroup } from '@angular/forms';

export interface IPersonDataForm {
  names: FormControl<string>;
  lastName: FormControl<string>;
}

export interface IPersonData {
  names: string;
  lastName: string;
}

export interface IStudentAdvancedForm {
  doYouPayAttentionToClasses: FormControl<boolean>;
  doYouSubmitYourAssignmentsOnTime: FormControl<boolean>;
  missingClasses: FormControl<boolean>;
}

export interface IStudentAdvanced2Form {
  doYouPayAttentionToClasses: FormControl<boolean>;
  doYouSubmitYourAssignmentsOnTime: FormControl<boolean>;
  missingClasses: FormControl<boolean>;
  dataFather: FormGroup<IPersonDataForm>;
  dataMother: FormGroup<IPersonDataForm>;
}
