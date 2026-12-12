import {
  ChangeDetectionStrategy,
  Component,
  DOCUMENT,
  afterNextRender,
  computed,
  inject,
  signal,
} from '@angular/core';
import { VltButton, VltIcon } from '@fusho-takahashi/voltage';

type Theme = 'light' | 'dark';

const STORAGE_KEY = 'theme';

/**
 * ライト／ダークの切り替え。client:load で読み込む唯一の部品。
 *
 * 初期表示のちらつきは Layout.astro の <head> のインラインスクリプトが防ぐ
 * （保存済みの設定を描画前に <html data-theme> へ反映する）。
 * 設定がなければ OS の設定に従う。
 */
@Component({
  selector: 'app-theme-toggle',
  imports: [VltButton, VltIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <button
      vltButton
      variant="ghost"
      intent="neutral"
      iconOnly
      class="theme-toggle"
      [attr.aria-label]="label()"
      (click)="toggle()"
    >
      <vlt-icon [name]="theme() === 'dark' ? 'light_mode' : 'dark_mode'" />
    </button>
  `,
})
export class ThemeToggle {
  private readonly document = inject(DOCUMENT);

  protected readonly theme = signal<Theme>('light');
  protected readonly label = computed(() =>
    this.theme() === 'dark' ? 'ライトテーマにする' : 'ダークテーマにする',
  );

  constructor() {
    // ブラウザでだけ実際のテーマを読む（ビルド時の描画では window がない）
    afterNextRender(() => this.theme.set(this.current()));
  }

  protected toggle(): void {
    const next: Theme = this.theme() === 'dark' ? 'light' : 'dark';
    this.document.documentElement.dataset['theme'] = next;
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // プライベートモードなどで保存できなくても、この画面では切り替わる
    }
    this.theme.set(next);
  }

  private current(): Theme {
    const explicit = this.document.documentElement.dataset['theme'];
    if (explicit === 'light' || explicit === 'dark') return explicit;
    return matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
}
