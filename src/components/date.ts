/**
 * 日付の表示形式。
 *
 * タイムゾーンを日本時間に固定する。ビルドは Cloudflare（UTC）で走るので、
 * 固定しないと朝 9 時前に公開した記事の日付が 1 日ずれる。
 */
export const DATE_FORMAT = 'yyyy/M/d';
export const DATE_TIMEZONE = '+0900';
