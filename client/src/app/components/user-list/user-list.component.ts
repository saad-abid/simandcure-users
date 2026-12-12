import { Component, EventEmitter, Input, Output } from '@angular/core';
import { User } from '../../models/user';

@Component({
  selector: 'app-user-list',
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.scss'],
})
export class UserListComponent {
  @Input() users: User[] = [];
  @Input() selectedId?: number;
  @Output() userSelected = new EventEmitter<User>();

  selectUser(user: User): void {
    this.userSelected.emit(user);
  }
}
