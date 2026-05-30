import { Component, EventEmitter, HostListener, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { MockDataService } from '../../../services/mock-data.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  @Output() openSidebar = new EventEmitter<void>();
  @Output() openLogin = new EventEmitter<void>();

  showUserMenu = false;

  constructor(
    private mockDataService: MockDataService,
    private router: Router
  ) {}

  get user() {
    return this.mockDataService.getCurrentUser();
  }

  toggleUserMenu(event: MouseEvent): void {
    event.stopPropagation();
    this.showUserMenu = !this.showUserMenu;
  }

  @HostListener('document:click')
  closeMenu(): void {
    this.showUserMenu = false;
  }

  openMenu(): void {
    this.openSidebar.emit();
  }

  goToLogin(): void {
    this.openLogin.emit();
  }

  goToProfile(): void {
    this.showUserMenu = false;
    this.router.navigate(['/profile']);
  }

  goToAbout(): void {
    this.showUserMenu = false;
    this.router.navigate(['/']);
  }

  logout(): void {
    this.showUserMenu = false;
    this.mockDataService.logout();
    this.router.navigate(['/']);
  }
}
