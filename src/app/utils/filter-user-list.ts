import { FilterOptions } from "../interfaces/filter-options.interface";
import { User } from "../interfaces/users/user.interface";
import { isWithinInterval } from 'date-fns';


const filterUsersList = (filterOptios: FilterOptions, userList: User[]): User[] => {
    let filteredList: User[] = [];

    filteredList = filterUsersListByName(filterOptios.name, userList);
    filteredList = filterUsersListByStatus(filterOptios.status, filteredList);
    filteredList = filterUsersListByDate(filterOptios.startDate, filterOptios.endDate, filteredList);
  
    return filteredList;
}

const filterUsersListByName = (name: string | undefined, userList: User[]): User[] => {
    const NAME_NOT_TYPPED = name === undefined;

    if(NAME_NOT_TYPPED){
      return userList
    }

    const filteredList = userList.filter((user)=> user.nome.toLowerCase().includes(name.toLowerCase()))

    return filteredList;
}

const filterUsersListByStatus = (status: boolean | undefined, userList: User[]): User[] => {
    const STATUS_NOT_SELECTED = status === undefined; 

    if(STATUS_NOT_SELECTED){ 
      return userList 
    } 

    const filteredListStatus = userList.filter((user)=> user.ativo === status) 

    return filteredListStatus
}

const filterUsersListByDate = (startDate: Date | undefined, endDate: Date | undefined, userList: User[]): User[] => {
    const DATES_NOT_SELECTED = startDate === undefined || endDate === undefined;

    if(DATES_NOT_SELECTED) {
      return userList;
    }

    const filteredListDate = userList.filter((user)=> isWithinInterval(new Date(user.dataCadastro), {
      start: startDate,
      end: endDate
    }));

    return filteredListDate
}

export { filterUsersList  }