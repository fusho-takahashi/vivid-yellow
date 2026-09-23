import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { VltCard, VltStack } from '@fusho-takahashi/voltage';

export interface TagWithCount {
  id: string;
  name: string;
  count: number;
}

/** タグ一覧ページの中身。タグごとの記事数を並べる。 */
@Component({
  selector: 'app-tag-index',
  imports: [VltCard, VltStack],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (tags().length) {
      <ul role="list" class="tag-grid">
        @for (tag of tags(); track tag.id) {
          <li vltCard padding="sm" vltStack gap="1">
            <a class="tag-grid-name" [href]="'/tags/' + tag.id">#{{ tag.name }}</a>
            <span class="post-meta">{{ tag.count }}件の記事</span>
          </li>
        }
      </ul>
    } @else {
      <p class="empty">タグがありません。</p>
    }
  `,
})
export class TagIndex {
  readonly tags = input<TagWithCount[]>([]);
}
