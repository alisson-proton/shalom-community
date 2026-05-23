import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

interface KidsSlide {
  image: string;
  label: string;
  title: string;
  description: string;
}

interface Activity {
  icon: string;
  label: string;
  desc: string;
}

interface Step {
  icon: string;
  title: string;
  description: string;
}

@Component({
  selector: 'app-my-kids',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './my-kids.component.html',
  styleUrl: './my-kids.component.css'
})
export class MyKidsComponent implements OnInit, OnDestroy {
  currentSlide = 0;
  private autoPlayInterval: ReturnType<typeof setInterval> | null = null;

  slides: KidsSlide[] = [
    {
      image: '/kids.jpg',
      label: 'Nossa Estrutura',
      title: 'Ambientes preparados para receber suas crianças',
      description: 'Salas amplas, coloridas e seguras, projetadas especialmente para que as crianças se sintam em casa enquanto os pais participam do culto principal.'
    },
    {
      image: '/teaching.jpg',
      label: 'Ensino Bíblico',
      title: 'Aprendendo sobre Jesus de um jeito divertido',
      description: 'Cada aula é preparada com cuidado, adaptada à faixa etária, com histórias bíblicas, dinâmicas e reflexões que constroem a fé das crianças.'
    },
    {
      image: '/youth.jpg',
      label: 'Eventos Especiais',
      title: 'Momentos que ficam na memória',
      description: 'Ao longo do ano realizamos eventos temáticos, encenações, apresentações musicais e celebrações especiais para as crianças e suas famílias.'
    },
    {
      image: '/worship.jpg',
      label: 'Louvor Kids',
      title: 'Adoração no coração das crianças',
      description: 'A música é parte essencial do nosso programa. As crianças aprendem a adorar a Deus com músicas e movimentos feitos especialmente para elas.'
    }
  ];

  activities: Activity[] = [
    { icon: '🎮', label: 'Brincadeiras', desc: 'Jogos e atividades recreativas em um ambiente seguro e supervisionado.' },
    { icon: '🎭', label: 'Teatro', desc: 'Encenações de histórias bíblicas que ensinam valores de forma lúdica.' },
    { icon: '🎵', label: 'Música', desc: 'Louvor infantil com músicas e instrumentos adequados para cada faixa etária.' },
    { icon: '📖', label: 'Leitura Bíblica', desc: 'Histórias da Bíblia contadas de forma criativa e cativante.' },
    { icon: '✏️', label: 'Aprendizado', desc: 'Atividades pedagógicas que integram fé, criatividade e desenvolvimento.' },
    { icon: '🤝', label: 'Amizade', desc: 'Um espaço para as crianças fazerem amigos e crescerem juntas na fé.' }
  ];

  steps: Step[] = [
    {
      icon: '📱',
      title: 'Check-in pelo app',
      description: 'Ao chegar, o responsável faz o check-in da criança pelo aplicativo My Kids. Um código de segurança único é gerado.'
    },
    {
      icon: '🏷️',
      title: 'Tag de identificação',
      description: 'A criança recebe uma tag com seu nome e o código de segurança, garantindo que somente o responsável cadastrado possa buscá-la.'
    },
    {
      icon: '⛪',
      title: 'Participe do culto',
      description: 'Com tudo resolvido, os pais aproveitam o culto principal com tranquilidade, sabendo que seus filhos estão em boas mãos.'
    },
    {
      icon: '✅',
      title: 'Check-out seguro',
      description: 'Após o culto, o responsável apresenta o código no app para confirmar a retirada da criança. Simples, rápido e seguro.'
    }
  ];

  ngOnInit(): void {
    this.startAutoPlay();
  }

  ngOnDestroy(): void {
    this.stopAutoPlay();
  }

  prevSlide(): void {
    this.currentSlide = this.currentSlide === 0
      ? this.slides.length - 1
      : this.currentSlide - 1;
    this.resetAutoPlay();
  }

  nextSlide(): void {
    this.currentSlide = (this.currentSlide + 1) % this.slides.length;
    this.resetAutoPlay();
  }

  goToSlide(index: number): void {
    this.currentSlide = index;
    this.resetAutoPlay();
  }

  private startAutoPlay(): void {
    this.autoPlayInterval = setInterval(() => {
      this.currentSlide = (this.currentSlide + 1) % this.slides.length;
    }, 5000);
  }

  private stopAutoPlay(): void {
    if (this.autoPlayInterval) {
      clearInterval(this.autoPlayInterval);
      this.autoPlayInterval = null;
    }
  }

  private resetAutoPlay(): void {
    this.stopAutoPlay();
    this.startAutoPlay();
  }
}
