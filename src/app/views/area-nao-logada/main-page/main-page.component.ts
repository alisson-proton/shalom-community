import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { MockDataService } from '../../../services/mock-data.service';
import { Post } from '../../../models/post.model';
import { PostCard } from '../../../components/post-card/post-card';

@Component({
  selector: 'app-main-page',
  standalone: true,
  imports: [CommonModule, PostCard],
  templateUrl: './main-page.component.html',
  styleUrls: ['./main-page.component.css']
})
export class MainPageComponent implements OnInit, OnDestroy {
  videoUrl: SafeResourceUrl;
  latestNews: Post[] = [];

  constructor(private sanitizer: DomSanitizer, private mockDataService: MockDataService) {
    this.videoUrl = this.sanitizer.bypassSecurityTrustResourceUrl(
      'https://www.youtube.com/embed/6ZFsJ9GzHUo'
    );
  }

  ngOnInit(): void {
    this.latestNews = this.mockDataService.getPosts()
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  ngOnDestroy(): void {
    // no-op
  }
}
