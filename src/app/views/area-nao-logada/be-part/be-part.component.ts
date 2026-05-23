import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface CourseWeek {
  weeks: string;
  title: string;
  icon: string;
  topics: string[];
}

interface Schedule {
  id: string;
  label: string;
}

interface RegistrationForm {
  name: string;
  email: string;
  age: string;
  profession: string;
  baptized: string;
  memberElsewhere: string;
  scheduleId: string;
}

type FormStep = 'form' | 'payment' | 'done';
type PaymentMethod = 'pix' | 'card';

@Component({
  selector: 'app-be-part',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './be-part.component.html',
  styleUrl: './be-part.component.css'
})
export class BePartComponent {
  showModal = false;
  formStep: FormStep = 'form';
  paymentMethod: PaymentMethod = 'pix';

  form: RegistrationForm = {
    name: '', email: '', age: '', profession: '',
    baptized: '', memberElsewhere: '', scheduleId: ''
  };

  courseWeeks: CourseWeek[] = [
    {
      weeks: '1 — 2',
      title: 'Quem é Deus?',
      icon: '✨',
      topics: ['A existência de Deus', 'A Bíblia como Palavra viva', 'Como ouvir a voz de Deus']
    },
    {
      weeks: '3 — 4',
      title: 'Quem é Jesus?',
      icon: '✝️',
      topics: ['A vida e o ministério de Jesus', 'A cruz, a ressurreição e a salvação', 'Como receber Jesus como Senhor']
    },
    {
      weeks: '5 — 6',
      title: 'O Espírito Santo',
      icon: '🕊️',
      topics: ['A pessoa e o papel do Espírito Santo', 'Batismo no Espírito e dons espirituais', 'Como viver guiado pelo Espírito']
    },
    {
      weeks: '7 — 8',
      title: 'A Igreja',
      icon: '⛪',
      topics: ['O que é e qual o propósito da Igreja', 'Pertencimento, comunidade e grupos', 'Os ministérios e como servir']
    },
    {
      weeks: '9 — 10',
      title: 'Missão & Compromisso',
      icon: '🌍',
      topics: ['Seu propósito e o chamado de Deus', 'Como impactar a cidade com o Evangelho', 'O compromisso como membro da Shalom']
    }
  ];

  benefits = [
    { icon: '📖', title: 'Fundamentos Sólidos', desc: 'Aprenda os pilares da fé cristã de forma clara, profunda e aplicável ao seu dia a dia.' },
    { icon: '🤝', title: 'Pertencimento Real', desc: 'Faça parte de um grupo que vai acompanhar você ao longo das 10 semanas — e além delas.' },
    { icon: '🎯', title: 'Propósito Claro', desc: 'Descubra o chamado de Deus para a sua vida e como ele se conecta à missão da Shalom.' }
  ];

  schedules: Schedule[] = [
    { id: 'sab-manha', label: 'Sábado às 09:00h (presencial)' },
    { id: 'sab-tarde', label: 'Sábado às 14:00h (presencial)' },
    { id: 'qua-noite', label: 'Quarta-feira às 20:00h (presencial)' },
    { id: 'online-livre', label: 'Online — acesso livre (gravado)' }
  ];

  get isFormValid(): boolean {
    const f = this.form;
    return !!(f.name && f.email && f.age && f.profession && f.baptized && f.memberElsewhere && f.scheduleId);
  }

  openModal(): void {
    this.showModal = true;
    this.formStep = 'form';
    this.paymentMethod = 'pix';
    this.form = { name: '', email: '', age: '', profession: '', baptized: '', memberElsewhere: '', scheduleId: '' };
  }

  closeModal(): void {
    this.showModal = false;
  }

  submitForm(): void {
    if (this.isFormValid) {
      this.formStep = 'payment';
    }
  }

  confirmPayment(): void {
    this.formStep = 'done';
  }

  getScheduleLabel(id: string): string {
    return this.schedules.find(s => s.id === id)?.label ?? '';
  }

  @HostListener('keydown.escape')
  onEscape(): void {
    this.closeModal();
  }
}
