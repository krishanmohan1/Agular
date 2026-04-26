import { AbstractControl } from "@angular/forms";

export function UsernameValidators(controls:AbstractControl){
    if(controls.value === 'mohan'){
        return { "username":true}
    }else{
        return null
    }
}