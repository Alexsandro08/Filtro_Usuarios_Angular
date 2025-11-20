import { Pipe, PipeTransform } from '@angular/core';
import { Address } from '../interfaces/users/address.interface';

@Pipe({
  name: 'address'
})
export class AddressPipe implements PipeTransform {

  transform(adress: Address): string {
    const INVALID_ADDRESS = 
          !adress || 
          !adress.rua || 
          !adress.cidade ||
          !adress.estado ||
          adress.numero === null || adress.numero === undefined;
    
    if(INVALID_ADDRESS){
      return 'Endereço inválido!!'
    }

    return `${adress.rua}, ${adress.numero}, ${adress.cidade} - ${adress.estado}`
  }

}
