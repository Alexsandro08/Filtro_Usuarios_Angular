import { Component, OnInit } from '@angular/core';
import { User } from './interfaces/users/user.interface';
import { userList } from './data/users-list';
import { FilterOptions } from './interfaces/filter-options.interface';
import { filterUsersList } from './utils/filter-user-list';


@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnInit {
  usersList: User[] = [];
  userListFiltered: User[] = [];
  userSelected: User = { } as User;
  showUserDetails: boolean = false;

  ngOnInit() {
    setTimeout(()=>{
      this.usersList = userList;
      this.userListFiltered = userList;
     }, 3000);
  }

  onUserSelected(user: User){
    this.userSelected = user;
    this.showUserDetails = true;
  }
  
  onFilter(filterOptios: FilterOptions ){

    this.userListFiltered = filterUsersList(filterOptios, this.usersList);
}

}
