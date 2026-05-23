import { Component, OnDestroy, OnInit } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { MockDataService } from '../../../services/mock-data.service';
import { Post } from '../../../models/post.model';

@Component({
  selector: 'app-main-page',
  standalone: true,
  imports: [],
  templateUrl: './main-page.component.html',
  styleUrls: ['./main-page.component.css']
})
export class MainPageComponent implements OnInit, OnDestroy {
  videoUrl: SafeResourceUrl;
  latestNews: Post[] = [];
  currentIndex = 0;
  private autoPlayInterval: ReturnType<typeof setInterval> | null = null;

  constructor(private sanitizer: DomSanitizer, private mockDataService: MockDataService) {
    this.videoUrl = this.sanitizer.bypassSecurityTrustResourceUrl(
      'https://www.youtube.com/embed/6ZFsJ9GzHUo'
    );
  }

  ngOnInit(): void {
    this.latestNews = this.mockDataService.getPosts()
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, 5);
    this.startAutoPlay();
  }

  ngOnDestroy(): void {
    this.stopAutoPlay();
  }

  get visibleNews(): Post[] {
    return this.latestNews;
  }

  prevSlide(): void {
    this.currentIndex = this.currentIndex === 0
      ? this.latestNews.length - 1
      : this.currentIndex - 1;
    this.resetAutoPlay();
  }

  nextSlide(): void {
    this.currentIndex = (this.currentIndex + 1) % this.latestNews.length;
    this.resetAutoPlay();
  }

  goToSlide(index: number): void {
    this.currentIndex = index;
    this.resetAutoPlay();
  }

  getExcerpt(content: string, maxLength = 100): string {
    return content.length > maxLength ? content.slice(0, maxLength).trimEnd() + '...' : content;
  }

  private startAutoPlay(): void {
    this.autoPlayInterval = setInterval(() => {
      this.currentIndex = (this.currentIndex + 1) % this.latestNews.length;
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
