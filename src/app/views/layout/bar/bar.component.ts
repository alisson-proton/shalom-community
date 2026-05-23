import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive, Router } from '@angular/router';
import { MockDataService } from '../../../services/mock-data.service';

@Component({
  selector: 'app-bar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './bar.component.html',
  styleUrl: './bar.component.css'
})
export class BarComponent {
  @Input() isOpen = false;
  @Output() closeBar = new EventEmitter<void>();

  constructor(
    private mockDataService: MockDataService,
    private router: Router
  ) {}

  get user() {
    return this.mockDataService.getCurrentUser();
  }

  get isAdmin() {
    return this.user?.role === 'admin';
  }

  close(): void {
    this.closeBar.emit();
  }

  logout(): void {
    this.mockDataService.logout();
    this.router.navigate(['/']);
    this.close();
  }
}
