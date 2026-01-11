import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AdminUserService } from '../../../services/admin-user/admin-user.service';

@Component({
  selector: 'app-user-management',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './user-management.html',
  styleUrls: ['./user-management.css']
})
export class UserManagementComponent implements OnInit {

  searchText = '';
  users: any[] = [];
  selectedUser: any = null;

  constructor(private adminUserService: AdminUserService) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers() {
    this.adminUserService.getUsers().subscribe((res: any[]) => {
      this.users = res;
    });
  }

  filteredUsers() {
    return this.users.filter(user =>
      user.name.toLowerCase().includes(this.searchText.toLowerCase()) ||
      user.email.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }

  editUser(user: any) {
    this.selectedUser = { ...user };
  }

  saveUser() {
    this.adminUserService.updateUser(this.selectedUser).subscribe(() => {
      this.loadUsers();
      this.selectedUser = null;
    });
  }

  deleteUser(id: number) {
    this.adminUserService.deleteUser(id).subscribe(() => {
      this.loadUsers();
    });
  }
}
