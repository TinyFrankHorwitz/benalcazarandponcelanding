import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { BLOG_ENTRIES } from '../blog.data';

@Component({
  selector: 'app-blog-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './blog-detail.html',
  styleUrl: './blog-detail.scss',
})
export class BlogDetail {
  readonly entry;

  constructor(route: ActivatedRoute) {
    this.entry = BLOG_ENTRIES.find((item) => item.slug === route.snapshot.paramMap.get('slug'));
  }
}
