import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Pastor {
  name: string;
  role: string;
  photo: string;
  description: string;
}

interface Service {
  icon: string;
  day: string;
  times: string[];
  format: string;
  description: string;
}

interface Church {
  name: string;
  address: string;
  city: string;
  phone: string;
  schedule: string;
  isMain: boolean;
}

interface ContactForm {
  name: string;
  email: string;
  phone: string;
  message: string;
}

@Component({
  selector: 'app-nossa-igreja',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './nossa-igreja.component.html',
  styleUrl: './nossa-igreja.component.css'
})
export class NossaIgrejaComponent {
  showModal = false;
  formSent = false;

  contactForm: ContactForm = { name: '', email: '', phone: '', message: '' };

  pastors: Pastor[] = [
    {
      name: 'Nilson Amorim',
      role: 'Pastor Líder',
      photo: '/staff.jpg',
      description: 'Fundador da Comunidade Shalom, com mais de 25 anos dedicados ao ministério em Londrina e na região.'
    },
    {
      name: 'Sandra Amorim',
      role: 'Pastora de Mulheres',
      photo: '/prayer-team.jpg',
      description: 'Lidera o ministério feminino com um coração voltado para a restauração e o fortalecimento das famílias.'
    },
    {
      name: 'Thiago Moreira',
      role: 'Pastor de Jovens',
      photo: '/youth.jpg',
      description: 'Apaixonado por ver a próxima geração encontrar seu propósito em Cristo e impactar Londrina.'
    },
    {
      name: 'Débora Lima',
      role: 'Pastora de Kids',
      photo: '/teens.jpg',
      description: 'Cuida do ministério infantil com amor e criatividade, plantando sementes eternas no coração das crianças.'
    }
  ];

  services: Service[] = [
    {
      icon: '☀️',
      day: 'Domingo',
      times: ['10:30', '19:00'],
      format: 'Culto Principal',
      description: 'Nossa reunião principal da semana. Louvor contemporâneo, pregação da Palavra e acolhimento para todos.'
    },
    {
      icon: '📖',
      day: 'Quarta-feira',
      times: ['20:00'],
      format: 'Culto de Ensino e Oração',
      description: 'Uma noite dedicada ao estudo profundo da Bíblia e à oração intercessória pela cidade.'
    },
    {
      icon: '🎵',
      day: 'Sexta-feira',
      times: ['20:00'],
      format: 'Noite de Adoração',
      description: 'Tempo estendido de louvor e adoração. Ideal para mergulhar fundo na presença de Deus.'
    }
  ];

  churches: Church[] = [
    {
      name: 'Comunidade Shalom — Sede Central',
      address: 'Av. JK, 3130 - Centro',
      city: 'Londrina - PR',
      phone: '(43) 3323-6717 / WhatsApp: (43) 98415-0196',
      schedule: 'Cultos aos domingos às 10:30 e 19:00',
      isMain: true
    },
    {
      name: 'Jardim Veneza',
      address: 'Av. Robert Koch, 1872',
      city: 'Londrina - PR',
      phone: '(43) 3323-6717',
      schedule: 'Cultos aos domingos às 19:00',
      isMain: false
    },
    {
      name: 'Jardim Bandeirantes',
      address: 'Rua Serra Negra, 119',
      city: 'Londrina - PR',
      phone: '(43) 3323-6717',
      schedule: 'Cultos aos domingos às 10:00',
      isMain: false
    },
    {
      name: 'Prado Ferreira',
      address: 'Rua Ulisses Guimarães, 207',
      city: 'Prado Ferreira - PR',
      phone: '(43) 3323-6717',
      schedule: 'Cultos aos domingos às 19:30',
      isMain: false
    },
    {
      name: 'Comunidade do Parque',
      address: 'Rua Dançarino Rosado, 122',
      city: 'Arapongas - PR',
      phone: '(43) 3323-6717',
      schedule: 'Cultos às segundas às 20:00',
      isMain: false
    }
  ];

  openModal(): void {
    this.showModal = true;
    this.formSent = false;
    this.contactForm = { name: '', email: '', phone: '', message: '' };
  }

  closeModal(): void {
    this.showModal = false;
  }

  submitForm(): void {
    if (this.contactForm.name && this.contactForm.email && this.contactForm.message) {
      this.formSent = true;
    }
  }

  @HostListener('keydown.escape')
  onEscape(): void {
    this.closeModal();
  }
}
