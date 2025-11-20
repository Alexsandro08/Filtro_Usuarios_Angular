import { Component, EventEmitter, Input, Output } from '@angular/core';
import { User } from '../../interfaces/users/user.interface';


@Component({
  selector: 'app-users-list',
  templateUrl: './users-list.component.html',
  styleUrl: './users-list.component.scss'
})

export class UsersListComponent {
  @Input({ required: true }) usersList: User[] = []
  displayedColumns: string[] = ['name', 'date', 'status'];

  @Output('userSelected') userSelectedEmitt = new EventEmitter<User>();

  onUserSelect(user: User){
    this.userSelectedEmitt.emit(user);
  }
}
