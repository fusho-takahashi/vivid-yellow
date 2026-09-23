import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { VltButton, VltIcon } from '@fusho-takahashi/voltage';

/** 一覧などへ戻るリンク。 */
@Component({
  selector: 'app-back-link',
  imports: [VltButton, VltIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <a vltButton variant="ghost" intent="neutral" [href]="href()">
      <vlt-icon name="arrow_back" />{{ label() }}
    </a>
  `,
})
export class BackLink {
  // Astro から置く部品は input.required を使わない（Astro 統合は最初の描画のあとで値を渡すため）
  readonly href = input('/');
  readonly label = input('記事一覧に戻る');
}
