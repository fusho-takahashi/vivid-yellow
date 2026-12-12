import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { VltStack } from '@fusho-takahashi/voltage';
import type { Post } from '../types/blog';
import { DATE_FORMAT, DATE_TIMEZONE } from './date';
import { TagList } from './tag-list';

/** 記事詳細の見出し部分。 */
@Component({
  selector: 'app-post-header',
  imports: [VltStack, DatePipe, TagList],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (post(); as post) {
      <header vltStack gap="3" class="post-header">
        <h1 class="post-title"><span class="post-title-label">{{ post.title }}</span></h1>
        <time class="post-meta" [attr.datetime]="post.publishedAt">
          {{ post.publishedAt | date: dateFormat : timezone }}
        </time>
        <app-tag-list [tags]="post.tags ?? []" />
      </header>
    }
  `,
})
export class PostHeader {
  // Astro から置く部品は input.required を使わない（Astro 統合は最初の描画のあとで値を渡すため）
  readonly post = input<Post>();

  protected readonly dateFormat = DATE_FORMAT;
  protected readonly timezone = DATE_TIMEZONE;
}
