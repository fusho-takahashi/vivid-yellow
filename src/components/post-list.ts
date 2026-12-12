import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { VltCard, VltStack } from '@fusho-takahashi/voltage';
import type { Post } from '../types/blog';
import { DATE_FORMAT, DATE_TIMEZONE } from './date';
import { TagList } from './tag-list';

/** 記事の一覧。トップページとタグ別の一覧で共通。 */
@Component({
  selector: 'app-post-list',
  imports: [VltCard, VltStack, DatePipe, TagList],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (posts().length) {
      <ul role="list" vltStack gap="6" class="post-list">
        @for (post of posts(); track post.id) {
          <li>
            <article vltCard vltStack gap="2" class="post-card">
              <h2 class="post-card-title">
                <a [href]="'/posts/' + post.id">{{ post.title }}</a>
              </h2>
              <time class="post-meta" [attr.datetime]="post.publishedAt">
                {{ post.publishedAt | date: dateFormat : timezone }}
              </time>
              <app-tag-list [tags]="post.tags ?? []" />
            </article>
          </li>
        }
      </ul>
    } @else {
      <p class="empty">{{ emptyText() }}</p>
    }
  `,
})
export class PostList {
  readonly posts = input<Post[]>([]);
  readonly emptyText = input('記事がありません。');

  protected readonly dateFormat = DATE_FORMAT;
  protected readonly timezone = DATE_TIMEZONE;
}
