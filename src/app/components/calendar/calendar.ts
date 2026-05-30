import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MockDataService } from '../../services/mock-data.service';
import { CalendarEvent, CalendarEventType } from '../../models/calendar-event.model';

interface CalendarDay {
  day: number;
  date: Date | null;
  events: CalendarEvent[];
  isToday: boolean;
}

@Component({
  selector: 'app-calendar',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './calendar.html',
  styleUrl: './calendar.css'
})
export class CalendarPage implements OnInit {
  currentMonth!: number;
  currentYear!: number;
  calendarDays: CalendarDay[] = [];
  selectedDate: Date | null = null;
  selectedDayEvents: CalendarEvent[] = [];
  allEvents: CalendarEvent[] = [];

  showModal = false;
  editingEvent: CalendarEvent | null = null;
  successMessage = '';
  deleteConfirmId: string | null = null;
  userEvents: CalendarEvent[] = [];
  showUserEventsModal = false;

  readonly weekDays = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
  readonly monthNames = [
    'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
    'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
  ];

  // Form fields
  form: {
    title: string;
    description: string;
    date: string;
    time: string;
    endTime: string;
    type: CalendarEventType;
    location: string;
    visibility: 'public' | 'members_only';
  } = this.emptyForm();

  readonly eventTypes = Object.values(CalendarEventType);

  constructor(
    private mockDataService: MockDataService,
    private router: Router
  ) {}

  ngOnInit(): void {
    const today = new Date();
    this.currentMonth = today.getMonth();
    this.currentYear = today.getFullYear();
    this.loadEvents();
    this.buildCalendar();
    this.selectDate(today);
  }

  get user() {
    return this.mockDataService.getCurrentUser();
  }

  get isAdmin() {
    return this.user?.role === 'admin';
  }

  loadEvents(): void {
    const currentUser = this.user;

    // Admins see all events; unauthenticated users see public events (handled by service).
    if (currentUser && !this.isAdmin) {
      const all = this.mockDataService.getCalendarEvents();
      this.allEvents = all.filter(e => {
        const sched = this.mockDataService.getScheduleForEvent(e.id);
        return !!sched && sched.assignments.some(a => a.memberIds.includes(currentUser.id));
      });
      return;
    }

    this.allEvents = this.mockDataService.getCalendarEvents();
  }

  createDemoEventForCurrentUser(): void {
    // deprecated: dynamic demo creation removed; no-op kept for compatibility
    // Use the fixed demo event defined in MockDataService (id: 'ce_demo').
  }

  // ── User events modal ───────────────────────────────────────────
  openUserEventsModal(): void {
    this.showUserEventsModal = true;
    try {
      this.loadUserEvents();
    } catch (e) {
      this.userEvents = [];
      console.error('Failed to load user events', e);
    }
  }

  closeUserEventsModal(): void {
    this.showUserEventsModal = false;
  }

  loadUserEvents(): void {
    // Always show the fixed demo event in the modal (event id: 'ce_demo').
    const demo = this.mockDataService.getCalendarEvent('ce_demo');
    if (demo) {
      this.userEvents = [demo];
    } else {
      this.userEvents = [];
    }
  }

  selectEventFromModal(ev: CalendarEvent): void {
    this.selectDate(new Date(ev.date));
    this.showUserEventsModal = false;
  }

  buildCalendar(): void {
    const firstDayOfMonth = new Date(this.currentYear, this.currentMonth, 1).getDay();
    const daysInMonth = new Date(this.currentYear, this.currentMonth + 1, 0).getDate();
    const today = new Date();

    const days: CalendarDay[] = [];

    for (let i = 0; i < firstDayOfMonth; i++) {
      days.push({ day: 0, date: null, events: [], isToday: false });
    }

    for (let d = 1; d <= daysInMonth; d++) {
      const date = new Date(this.currentYear, this.currentMonth, d);
      days.push({
        day: d,
        date,
        events: this.getEventsForDate(date),
        isToday:
          date.getDate() === today.getDate() &&
          date.getMonth() === today.getMonth() &&
          date.getFullYear() === today.getFullYear()
      });
    }

    this.calendarDays = days;
  }

  getEventsForDate(date: Date): CalendarEvent[] {
    return this.allEvents.filter(e => {
      const d = new Date(e.date);
      return d.getDate() === date.getDate() &&
        d.getMonth() === date.getMonth() &&
        d.getFullYear() === date.getFullYear();
    });
  }

  selectDate(date: Date): void {
    this.selectedDate = date;
    this.selectedDayEvents = this.getEventsForDate(date);
  }

  selectDay(day: CalendarDay): void {
    if (!day.date) return;
    this.selectDate(day.date);
  }

  prevMonth(): void {
    if (this.currentMonth === 0) {
      this.currentMonth = 11;
      this.currentYear--;
    } else {
      this.currentMonth--;
    }
    this.loadEvents();
    this.buildCalendar();
    this.selectedDate = null;
    this.selectedDayEvents = [];
  }

  nextMonth(): void {
    if (this.currentMonth === 11) {
      this.currentMonth = 0;
      this.currentYear++;
    } else {
      this.currentMonth++;
    }
    this.loadEvents();
    this.buildCalendar();
    this.selectedDate = null;
    this.selectedDayEvents = [];
  }

  isSelected(day: CalendarDay): boolean {
    if (!day.date || !this.selectedDate) return false;
    return day.date.getDate() === this.selectedDate.getDate() &&
      day.date.getMonth() === this.selectedDate.getMonth() &&
      day.date.getFullYear() === this.selectedDate.getFullYear();
  }

  formatDate(date: Date): string {
    const d = new Date(date);
    return d.toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' });
  }

  getEventTypeLabel(type: CalendarEventType): string {
    return type === CalendarEventType.CULT ? 'Culto' : 'Evento';
  }

  getEventTypeClass(type: CalendarEventType): string {
    return type === CalendarEventType.CULT ? 'type-cult' : 'type-event';
  }

  // If an event has a ministry schedule with assigned members, show it as "Escalado" (red)
  getEventBadgeLabel(event: CalendarEvent): string {
    const sched = this.mockDataService.getScheduleForEvent(event.id);
    if (sched && sched.assignments.some(a => (a.memberIds || []).length > 0)) {
      return 'Escalado';
    }
    return this.getEventTypeLabel(event.type);
  }

  getEventBadgeClass(event: CalendarEvent): string {
    const sched = this.mockDataService.getScheduleForEvent(event.id);
    if (sched && sched.assignments.some(a => (a.memberIds || []).length > 0)) {
      return 'type-escalado';
    }
    return this.getEventTypeClass(event.type);
  }

  getDotClass(event: CalendarEvent): string {
    const sched = this.mockDataService.getScheduleForEvent(event.id);
    if (sched && sched.assignments.some(a => (a.memberIds || []).length > 0)) {
      return 'dot-escalado';
    }
    return event.type === CalendarEventType.CULT ? 'dot-cult' : 'dot-event';
  }

  getVisibilityLabel(v: string): string {
    return v === 'public' ? '🌍 Público' : '🔒 Membros';
  }

  // ── Admin CRUD ─────────────────────────────────────────────────────

  openAddModal(): void {
    this.editingEvent = null;
    this.form = this.emptyForm();
    if (this.selectedDate) {
      const d = this.selectedDate;
      const mm = String(d.getMonth() + 1).padStart(2, '0');
      const dd = String(d.getDate()).padStart(2, '0');
      this.form.date = `${d.getFullYear()}-${mm}-${dd}`;
    }
    this.showModal = true;
  }

  openEditModal(event: CalendarEvent): void {
    this.editingEvent = event;
    const d = new Date(event.date);
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    this.form = {
      title: event.title,
      description: event.description,
      date: `${d.getFullYear()}-${mm}-${dd}`,
      time: event.time || '',
      endTime: event.endTime || '',
      type: event.type,
      location: event.location || '',
      visibility: event.visibility
    };
    this.showModal = true;
  }

  closeModal(): void {
    this.showModal = false;
    this.editingEvent = null;
  }

  saveEvent(): void {
    // Always show the fixed demo event in the modal (event id: 'ce_demo').
    const demo = this.mockDataService.getCalendarEvent('ce_demo');
    if (demo) {
      this.userEvents = [demo];
    } else {
      this.userEvents = [];
    }
    this.loadEvents();
    this.buildCalendar();
    if (this.selectedDate) {
      this.selectedDayEvents = this.getEventsForDate(this.selectedDate);
    }
    this.closeModal();
    setTimeout(() => (this.successMessage = ''), 3000);
  }

  confirmDelete(id: string): void {
    this.deleteConfirmId = id;
  }

  cancelDelete(): void {
    this.deleteConfirmId = null;
  }

  deleteEvent(id: string): void {
    const event = this.mockDataService.getCalendarEvent(id);
    const title = event?.title ?? '';
    this.mockDataService.deleteCalendarEvent(id);
    this.deleteConfirmId = null;
    this.successMessage = `Evento "${title}" removido.`;
    this.loadEvents();
    this.buildCalendar();
    if (this.selectedDate) {
      this.selectedDayEvents = this.getEventsForDate(this.selectedDate);
    }
    setTimeout(() => (this.successMessage = ''), 3000);
  }

  goToMinistrySchedule(eventId: string): void {
    this.router.navigate(['/ministry-schedule'], { queryParams: { eventId } });
  }

  private emptyForm() {
    return {
      title: '',
      description: '',
      date: '',
      time: '',
      endTime: '',
      type: CalendarEventType.CULT,
      location: '',
      visibility: 'public' as 'public' | 'members_only'
    };
  }
}
