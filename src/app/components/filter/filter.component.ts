
import { Component, EventEmitter, Output } from '@angular/core';
import { FilterOptions } from '../../interfaces/filter-options.interface';


interface Food {
  value: string;
  viewValue: string;
}

@Component({
  selector: 'app-filter',
  templateUrl: './filter.component.html',
  styleUrl: './filter.component.scss'
})

export class FilterComponent {
  filterOptions: FilterOptions = { 
    name: undefined,
    startDate: undefined,
    endDate: undefined,
    status: undefined
  };

  statusList = [
    {
      description: 'Ativo', value: true
    }, 

    {
      description: 'Inativo', value: false
    }
  ];

  @Output('OnFilter') filterEmitt = new EventEmitter<FilterOptions>();


  OnFilter(){
    this.filterEmitt.emit(this.filterOptions);
  }
}

