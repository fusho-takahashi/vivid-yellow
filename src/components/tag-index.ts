import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

export interface TagWithCount {
  id: string;
  name: string;
  count: number;
}

/**
 * タグ一覧ページの中身。タグを傾けたステッカーにして散らす。
 * 記事の多いタグほど大きく、多い順に並べる。
 */
@Component({
  selector: 'app-tag-index',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (sorted().length) {
      <ul role="list" class="tag-cloud">
        @for (tag of sorted(); track tag.id) {
          <li [style.--tag-scale]="scaleOf(tag.count)">
            <a class="tag-sticker" [href]="'/tags/' + tag.id">
              #{{ tag.name }}
              <span class="tag-sticker-count">
                {{ tag.count }}<span class="visually-hidden">件の記事</span>
              </span>
            </a>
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

  protected readonly sorted = computed(() => [...this.tags()].sort((a, b) => b.count - a.count));

  private readonly range = computed(() => {
    const counts = this.tags().map((t) => t.count);
    return { min: Math.min(...counts), max: Math.max(...counts) };
  });

  /** 記事数を 1〜1.8 倍の大きさに対応させる。差がなければ中くらいにそろえる。 */
  protected scaleOf(count: number): number {
    const { min, max } = this.range();
    if (max === min) return 1.2;
    return 1 + ((count - min) / (max - min)) * 0.8;
  }
}
