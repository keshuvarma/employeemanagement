import { ValidatorFn, Validators } from "@angular/forms";

export class GenericUtil {
  // Base URL for API calls from Angular
  public static employeeContextroot: string = '/'; // keep empty or '/'

  static validNumberInput():ValidatorFn | null{
    return  Validators.pattern("^[0-9]*$");
  }


}