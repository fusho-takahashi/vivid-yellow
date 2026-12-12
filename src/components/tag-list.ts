import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { VltButton, VltCluster } from '@fusho-takahashi/voltage';
import type { Tag } from '../types/blog';

/** 記事に付いたタグ。それぞれタグ別の記事一覧へのリンク。 */
@Component({
  selector: 'app-tag-list',
  imports: [VltButton, VltCluster],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (tags().length) {
      <ul role="list" vltCluster gap="2" class="tag-list" aria-label="タグ">
        @for (tag of tags(); track tag.id) {
          <li>
            <a vltButton variant="soft" size="sm" [href]="'/tags/' + tag.id">#{{ tag.name }}</a>
          </li>
        }
      </ul>
    }
  `,
})
export class TagList {
  readonly tags = input<Tag[]>([]);
}
