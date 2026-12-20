# Prime Fit

Repo của app Prime Fit (iOS, khung 375 × 812). Hiện có design token: các biến thiết kế của app, lấy từ [trang Foundation trong Figma](https://www.figma.com/design/1uh37EHGQxhjqTetk7VRZr/?node-id=4470-13246). Lấy ngày 20/12/2026.

| Tệp | Dùng để |
|---|---|
| `design-tokens/tokens.json` | Nguồn gốc, giữ nguyên tên biến trong Figma. Sửa ở đây. |
| `design-tokens/tokens.css` | Biến CSS, tự sinh từ `tokens.json`. Không sửa tay. |
| `design-tokens/build.mjs` | Sinh lại `tokens.css` và báo lỗi nếu token trỏ sai. |

## Chọn token nào

Màu chia 3 cấp, cấp sau trỏ về cấp trước:

```
palette          semantic                         component
Pink/400     →   button/primary/bg-default    →   (nút chính)
#f81865          nền nút màu thương hiệu
Pink/100     →                                    badge/primary/bg-pink
```

1. Đang làm phần có trong bảng **component** (ô nhập, dropdown, badge, toast): dùng token component.
2. Còn lại dùng token **semantic** theo vai trò: `surface color` là nền, `text` là chữ, `icon`, `border` là viền, `status` là trạng thái, `button` và `badge` cho nút và nhãn.
3. Không dùng thẳng **palette** trên màn hình. Palette chỉ để hai cấp trên trỏ vào.

Khoảng cách dùng `gap & margin`, bo góc dùng `corner radius`, không dùng `root`. Chữ dùng cả kiểu chữ (ví dụ `.pf-body-14-medium`), không ghép lẻ cỡ chữ với chiều cao dòng.

```css
@import './design-tokens/tokens.css';

.cta {
  background: var(--pf-button-primary-bg-default);
  color: var(--pf-button-primary-text-neutral);
  padding: var(--pf-gap-margin-12) var(--pf-gap-margin-16);
  border-radius: var(--pf-corner-radius-8);
}
```

Mode **Dark** nằm ở bộ palette: mỗi dải màu đảo thứ tự (ví dụ `neutral/0` là trắng ở Light, đen ở Dark). Semantic và component chỉ có một mode nên tự đổi theo palette. Thêm `data-theme="dark"` vào thẻ `<html>` để đổi. `tokens.css` không kèm font, dự án cần tự nạp Inter và Roboto Condensed.

## Cập nhật khi Figma đổi

1. Sửa giá trị trong `tokens.json`.
2. Chạy `node design-tokens/build.mjs` (không cần cài gói nào).
3. Sửa bảng dưới đây nếu thêm, xoá hoặc đổi giá trị token, rồi commit cả ba tệp.

Cách viết trong `tokens.json`: `{palette.Pink.400}` là trỏ tới token khác. Màu có `$extensions.mix` là màu gốc nhân độ mờ, `$value` là kết quả đã tính. Giá trị Dark nằm ở `$extensions.modes.dark`, chỉ ghi khi khác Light.

Cột "Có trên màn" đánh dấu token đã gắn vào ít nhất một lớp trên các trang màn hình và component, tính cả khi gắn qua token cấp trên. Ô trống nghĩa là đã khai báo nhưng chưa thấy gắn.

## Semantic (53)

| Token Figma | Biến CSS | Trỏ tới | Light | Dark | Có trên màn |
|---|---|---|---|---|---|
| badge/primary/text-disable | `--pf-badge-primary-text-disable` | `neutral/700` | `#49526a` | `#e8e9ef` | ✓ |
| badge/primary/text-error | `--pf-badge-primary-text-error` | `Red/400` | `#ff0000` | `#bf0000` | ✓ |
| badge/primary/text-focus | `--pf-badge-primary-text-focus` | `Blue/400` | `#33b1f8` | `#2685ba` | ✓ |
| badge/primary/text-primary | `--pf-badge-primary-text-primary` | `text/second/primary` | `#f81865` | `#ba124c` | ✓ |
| badge/primary/text-second | `--pf-badge-primary-text-second` | `text/second/second` | `#16ca97` | `#19e4aa` | ✓ |
| badge/primary/text-tertiary | `--pf-badge-primary-text-tertiary` | `Yellow/400` | `#ffb800` | `#cc9300` | ✓ |
| badge/second/bg | `--pf-badge-second-bg` | `Red/400` | `#ff0000` | `#bf0000` |  |
| border/inverse | `--pf-border-inverse` | `neutral/900` | `#1d202a` | `#f8f9fa` | ✓ |
| border/primary | `--pf-border-primary` | `Green/600` | `#16ca97` | `#19e4aa` | ✓ |
| border/second | `--pf-border-second` | `Pink/400` | `#f81865` | `#ba124c` | ✓ |
| border/subtle | `--pf-border-subtle` | `neutral/900` | `#1d202a` | `#f8f9fa` | ✓ |
| border/tertiary | `--pf-border-tertiary` | `neutral/0` | `#ffffff` | `#000000` | ✓ |
| button/neutral/bg-accent | `--pf-button-neutral-bg-accent` | `neutral/100` | `#f3f4f7` | `#303646` | ✓ |
| button/neutral/bg-default | `--pf-button-neutral-bg-default` | `neutral/200` | `#e8e9ef` | `#49526a` | ✓ |
| button/neutral/border-default | `--pf-button-neutral-border-default` | `neutral/300` | `#e2e4eb` | `#73788b` | ✓ |
| button/neutral/text-default | `--pf-button-neutral-text-default` | `neutral/900` | `#1d202a` | `#f8f9fa` | ✓ |
| button/primary/bg-accent | `--pf-button-primary-bg-accent` | `Pink/500` | `#df165b` | `#c61351` | ✓ |
| button/primary/bg-default | `--pf-button-primary-bg-default` | `Pink/400` | `#f81865` | `#ba124c` | ✓ |
| button/primary/border-default | `--pf-button-primary-border-default` | `Pink/400` | `#f81865` | `#ba124c` | ✓ |
| button/primary/text-neutral | `--pf-button-primary-text-neutral` | `neutral/0` | `#ffffff` | `#000000` | ✓ |
| button/primary/text-primary | `--pf-button-primary-text-primary` | `Pink/400` | `#f81865` | `#ba124c` | ✓ |
| button/second/bg-accent | `--pf-button-second-bg-accent` | `Green/700` | `#15be8e` | `#1cfdbd` | ✓ |
| button/second/bg-default | `--pf-button-second-bg-default` | `Green/600` | `#16ca97` | `#19e4aa` | ✓ |
| button/second/border-default | `--pf-button-second-border-default` | `Green/600` | `#16ca97` | `#19e4aa` | ✓ |
| button/second/text-neutral | `--pf-button-second-text-neutral` | `neutral/0` | `#ffffff` | `#000000` | ✓ |
| button/second/text-primary | `--pf-button-second-text-primary` | `Green/600` | `#16ca97` | `#19e4aa` | ✓ |
| icon/primary/accent | `--pf-icon-primary-accent` | `neutral/0` | `#ffffff` | `#000000` | ✓ |
| icon/primary/hilight | `--pf-icon-primary-hilight` | `Pink/400` | `#f81865` | `#ba124c` | ✓ |
| icon/primary/inverse | `--pf-icon-primary-inverse` | `neutral/100` | `#f3f4f7` | `#303646` | ✓ |
| icon/primary/primary | `--pf-icon-primary-primary` | `neutral/900` | `#1d202a` | `#f8f9fa` | ✓ |
| icon/primary/second | `--pf-icon-primary-second` | `neutral/700` | `#49526a` | `#e8e9ef` |  |
| icon/primary/tertiary | `--pf-icon-primary-tertiary` | `neutral/500` | `#838899` | `#a2a6b4` | ✓ |
| status/error | `--pf-status-error` | `Red/400` | `#ff0000` | `#bf0000` | ✓ |
| status/focus | `--pf-status-focus` | `Blue/500` | `#2e9fdf` | `#298ec6` | ✓ |
| status/neutral | `--pf-status-neutral` | `neutral/500` | `#838899` | `#a2a6b4` | ✓ |
| status/success | `--pf-status-success` | `Green/600` | `#16ca97` | `#19e4aa` | ✓ |
| status/warning | `--pf-status-warning` | `Yellow/400` | `#ffb800` | `#cc9300` | ✓ |
| surface color/alpha/dark-16% | `--pf-surface-color-alpha-dark-16` | `neutral/200` × 16% | `#e8e9ef29` | `#49526a29` | ✓ |
| surface color/alpha/dark-8% | `--pf-surface-color-alpha-dark-8` | `neutral/300` × 50% | `#e2e4eb80` | `#73788b80` | ✓ |
| surface color/alpha/light-primary | `--pf-surface-color-alpha-light-primary` | `neutral/100` × 48% | `#f3f4f77a` | `#3036467a` | ✓ |
| surface color/brand/primary | `--pf-surface-color-brand-primary` | `Pink/400` | `#f81865` | `#ba124c` | ✓ |
| surface color/brand/second | `--pf-surface-color-brand-second` | `Green/600` | `#16ca97` | `#19e4aa` | ✓ |
| surface color/neutral/base | `--pf-surface-color-neutral-base` | `neutral/50` | `#f8f9fa` | `#1d202a` | ✓ |
| surface color/neutral/canvas | `--pf-surface-color-neutral-canvas` | `neutral/0` | `#ffffff` | `#000000` | ✓ |
| surface color/neutral/default | `--pf-surface-color-neutral-default` | `neutral/100` | `#f3f4f7` | `#303646` | ✓ |
| surface color/neutral/inverse | `--pf-surface-color-neutral-inverse` | `neutral/0` | `#ffffff` | `#000000` | ✓ |
| surface color/neutral/overlay | `--pf-surface-color-neutral-overlay` | `neutral/0` × 8% | `#ffffff14` | `#00000014` | ✓ |
| text/primary/h1 | `--pf-text-primary-h1` | `neutral/900` | `#1d202a` | `#f8f9fa` | ✓ |
| text/primary/h2 | `--pf-text-primary-h2` | `neutral/700` | `#49526a` | `#e8e9ef` | ✓ |
| text/primary/h3 | `--pf-text-primary-h3` | `neutral/500` | `#838899` | `#a2a6b4` | ✓ |
| text/primary/h4 | `--pf-text-primary-h4` | `neutral/0` | `#ffffff` | `#000000` | ✓ |
| text/second/primary | `--pf-text-second-primary` | `Pink/400` | `#f81865` | `#ba124c` | ✓ |
| text/second/second | `--pf-text-second-second` | `Green/600` | `#16ca97` | `#19e4aa` | ✓ |

## Component (25)

| Token Figma | Biến CSS | Trỏ tới | Light | Dark | Có trên màn |
|---|---|---|---|---|---|
| badge/primary/bg-blue | `--pf-badge-primary-bg-blue` | `Blue/100` | `#ebf7fe` | `#0d2f41` | ✓ |
| badge/primary/bg-green | `--pf-badge-primary-bg-green` | `Green/100` | `#e8fff8` | `#05281e` | ✓ |
| badge/primary/bg-pink | `--pf-badge-primary-bg-pink` | `Pink/100` | `#fee8f0` | `#360616` | ✓ |
| badge/primary/text-blue | `--pf-badge-primary-text-blue` | `Blue/500` | `#2e9fdf` | `#298ec6` | ✓ |
| badge/primary/text-green | `--pf-badge-primary-text-green` | `Green/600` | `#16ca97` | `#19e4aa` | ✓ |
| badge/primary/text-pink | `--pf-badge-primary-text-pink` | `Pink/400` | `#f81865` | `#ba124c` | ✓ |
| dropdown/bg-default | `--pf-dropdown-bg-default` | `neutral/900` × 3% | `#1d202a08` | `#f8f9fa08` |  |
| dropdown/bg-focus | `--pf-dropdown-bg-focus` | `neutral/900` × 5% | `#1d202a0d` | `#f8f9fa0d` |  |
| dropdown/fw-placeholder | `--pf-dropdown-fw-placeholder` |  | `medium (500)` |  | ✓ |
| dropdown/fw-title | `--pf-dropdown-fw-title` |  | `medium (500)` |  |  |
| dropdown/size-note | `--pf-dropdown-size-note` | `Font-size/10` | `10px` |  |  |
| dropdown/size-placeholder | `--pf-dropdown-size-placeholder` | `Font-size/12` | `12px` |  | ✓ |
| dropdown/size-title | `--pf-dropdown-size-title` | `Font-size/12` | `12px` |  | ✓ |
| input/bg-default | `--pf-input-bg-default` | `neutral/100` | `#f3f4f7` | `#303646` |  |
| input/fw-placeholder | `--pf-input-fw-placeholder` |  | `regular (400)` |  |  |
| input/fw-title | `--pf-input-fw-title` |  | `medium (500)` |  | ✓ |
| input/note | `--pf-input-note` | `Font-size/10` | `10px` |  | ✓ |
| input/placeholder | `--pf-input-placeholder` | `Font-size/12` | `12px` |  | ✓ |
| input/title | `--pf-input-title` | `Font-size/12` | `12px` |  |  |
| toats mess/bg | `--pf-toats-mess-bg` | `neutral/100` × 50% | `#f3f4f780` | `#30364680` | ✓ |
| toats mess/text-description | `--pf-toats-mess-text-description` | `text/primary/h2` | `#49526a` | `#e8e9ef` | ✓ |
| toats mess/text-error | `--pf-toats-mess-text-error` | `status/error` | `#ff0000` | `#bf0000` | ✓ |
| toats mess/text-infor | `--pf-toats-mess-text-infor` | `status/focus` | `#2e9fdf` | `#298ec6` | ✓ |
| toats mess/text-normal | `--pf-toats-mess-text-normal` | `text/primary/h1` | `#1d202a` | `#f8f9fa` |  |
| toats mess/text-success | `--pf-toats-mess-text-success` | `status/success` | `#16ca97` | `#19e4aa` | ✓ |

## Palette (62)

Giá trị Light. Ở Dark mỗi dải đảo ngược (bước 100 lấy màu của 1000...). Biến CSS dạng `--pf-pink-400`. Dải Pink là màu thương hiệu, Green là màu phụ.

| Dải | 0 | 50 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900 | 1000 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Green |  |  | `#e8fff8` | `#ddfff5` | `#b9feeb` | `#1cfdbd` | `#19e4aa` | `#16ca97` | `#15be8e` | `#119871` | `#0d7255` | `#05281e` |
| Red |  |  | `#ffe6e6` | `#ffd9d9` | `#ffb0b0` | `#ff0000` | `#e60000` | `#cc0000` | `#bf0000` | `#990000` | `#730000` | `#270202` |
| Yellow |  |  | `#fff8e6` | `#fff4d9` | `#ffe9b0` | `#ffb800` | `#e6a600` | `#cc9300` | `#bf8a00` | `#996e00` | `#735300` | `#231a02` |
| Blue |  |  | `#ebf7fe` | `#e0f3fe` | `#c0e7fd` | `#33b1f8` | `#2e9fdf` | `#298ec6` | `#2685ba` | `#1f6a95` | `#175070` | `#0d2f41` |
| neutral | `#ffffff` | `#f8f9fa` | `#f3f4f7` | `#e8e9ef` | `#e2e4eb` | `#a2a6b4` | `#838899` | `#73788b` | `#49526a` | `#303646` | `#1d202a` | `#000000` |
| Pink |  |  | `#fee8f0` | `#fedce8` | `#fdb7cf` | `#f81865` | `#df165b` | `#c61351` | `#ba124c` | `#950e3d` | `#700b2d` | `#360616` |

## Kích thước (39)

| Nhóm | Token | Giá trị |
|---|---|---|
| root | `0`, `1`, `2`, `4`, `6`, `8`, `10`, `12`, `14`, `16`, `20`, `24`, `28`, `32`, `40`, `48`, `56`, `64` | 0px, 1px, 2px, 4px, 6px, 8px, 10px, 12px, 14px, 16px, 20px, 24px, 28px, 32px, 40px, 48px, 56px, 64px |
| corner radius | `2`, `4`, `6`, `8` | 2px, 4px, 6px, 8px |
| gap & margin | `2`, `4`, `8`, `12`, `16`, `24`, `32` | 2px, 4px, 8px, 12px, 16px, 24px, 32px |
| border | `1`, `2` | 1px, 2px |
| opacity | `8`, `16`, `24`, `32`, `40`, `48`, `56`, `64` | 0.08, 0.16, 0.24, 0.32, 0.4, 0.48, 0.56, 0.64 |

## Biến chữ (22)

| Nhóm | Token | Giá trị |
|---|---|---|
| Font-size | `8`, `10`, `12`, `14`, `16`, `20`, `24`, `32`, `48`, `64` | 8px, 10px, 12px, 14px, 16px, 20px, 24px, 32px, 48px, 64px |
| line-heigt | `Font family`, `Fw-regular`, `Fw-bold`, `Fw-medium`, `Fw-ExB`, `Fw-bold italic` | Inter, 400, 700, 500, 800, 700 |
| Font Inter | `Font family`, `Fw-regular`, `Fw-bold`, `Fw-medium`, `Fw-ExB`, `Fw-bold italic` | Inter, 400, 700, 500, 800, 700 |

## Kiểu chữ (19)

Các kiểu chữ đặt trên trang Foundation. Dùng class theo kiểu chữ, ví dụ `.pf-body-14-medium`.

| Style Figma | Class CSS | Font | Cỡ / dòng | Đậm | Có trên màn |
|---|---|---|---|---|---|
| Headline/32px/bold.ag | `.pf-headline-32-bold` | Roboto Condensed | 32px / 140% | 700 | ✓ |
| Headline/48px/bold.ag | `.pf-headline-48-bold` | Inter | 48px / 140% | 700 | ✓ |
| Headline/64px/bold.ag | `.pf-headline-64-bold` | Inter | 64px / 140% | 700 | ✓ |
| body/10px/medium.ag | `.pf-body-10-medium` | Roboto Condensed | 10px / 140% | 500 | ✓ |
| body/12px/medium.ag | `.pf-body-12-medium` | Inter | 12px / 140% | 500 | ✓ |
| body/14px/medium.ag | `.pf-body-14-medium` | Inter | 14px / 140% | 500 | ✓ |
| body/16px/medium.ag | `.pf-body-16-medium` | Inter | 16px / 140% | 500 | ✓ |
| body/10px/regular.ag | `.pf-body-10-regular` | Inter | 10px / 140% | 400 | ✓ |
| body/12px/regular.ag | `.pf-body-12-regular` | Inter | 12px / 140% | 400 | ✓ |
| body/14px/regular.ag | `.pf-body-14-regular` | Inter | 14px / 140% | 400 |  |
| body/16px/regular.ag | `.pf-body-16-regular` | Inter | 16px / 140% | 400 | ✓ |
| token/button/12px.medium.ag | `.pf-token-button-12-medium` | Inter | 12px / 140% | 500 | ✓ |
| token/button/14px.medium.ag | `.pf-token-button-14-medium` | Inter | 14px / 140% | 500 | ✓ |
| token/button/16px.medium.ag | `.pf-token-button-16-medium` | Inter | 16px / 140% | 500 | ✓ |
| token/button/10px.medium.ag | `.pf-token-button-10-medium` | Inter | 10px / 150% | 500 | ✓ |
| token/link/14px.regular.ag | `.pf-token-link-14-regular` | Inter | 14px / 140% | 400 |  |
| token/link/12px.regular.ag | `.pf-token-link-12-regular` | Inter | 12px / 140% | 400 |  |
| token/link/16px.regular.ag | `.pf-token-link-16-regular` | Inter | 16px / 140% | 400 |  |
| token/link/10px.regular.ag | `.pf-token-link-10-regular` | Inter | 10px / 140% | 400 |  |

## Hiệu ứng (8)

Chỉ gồm các effect style đã gắn lên màn.

| Style Figma | Class CSS | Gồm |
|---|---|---|
| bg blur/primary | `.pf-effect-bg-blur-primary` | blur nền 45px |
| dropdown/second | `.pf-effect-dropdown-second` | bóng 0px 4px blur 10.6px spread 0px `#0b071b0f` |
| bg blur/second | `.pf-effect-bg-blur-second` | blur nền 15px |
| glass/primary | `.pf-effect-glass-primary` | Glass 29px (CSS làm gần đúng bằng blur nền) |
| bg blur/tertiary | `.pf-effect-bg-blur-tertiary` | blur nền 100px |
| glass/second | `.pf-effect-glass-second` | Glass 8px (CSS làm gần đúng bằng blur nền) |
| dropdown/button/primary | `.pf-effect-dropdown-button-primary` | bóng 0px 0px blur 8.2px spread 3px `#ff5c7f40` |
| dropdown/button/second | `.pf-effect-dropdown-button-second` | bóng 0px 0px blur 8.2px spread 3px `#5cffc640` |

## Điểm cần lưu ý trong tệp Figma

- **Tên giữ đúng như Figma, kể cả chỗ sai chính tả**, để tra hai bên khớp nhau: `line-heigt/*` (line-height), `toats mess/*` (toast message).
- **Nhóm `line-heigt/*` không chứa chiều cao dòng** mà chứa tên font và độ đậm (regular, medium, bold...). Nhóm `Font Inter/*` lặp lại y hệt và chưa gắn vào đâu. Repo đổi độ đậm sang số (400, 500, 700, 800); `Fw-bold italic` ghi 700 vì CSS tách in nghiêng ra riêng.
- **Tên token độ mờ không khớp giá trị:** `surface color/alpha/dark-8%` thật ra là `neutral/300` × 50%, còn `dark-16%` là `neutral/200` (màu sáng) × 16%. Nên đặt lại tên theo giá trị.
- **Dark mode chỉ đảo palette.** Vì vậy `text/primary/h4`, `button/primary/text-neutral` và `icon/primary/accent` (chữ trắng trên nền hồng) thành chữ đen ở Dark. Cần soát lại độ tương phản trên nút chính khi làm Dark.
- **Hai token cùng tên `icon/primary/tertiary`:** bản `neutral/700` đã xoá nhưng vẫn gắn trên trang Local Component, bản đang dùng là `neutral/500`. `media post/play` cũng đã xoá mà còn gắn trên màn.
- **Còn 2 bộ biến đã xoá vẫn nằm trong tệp:** `Mode` (10 màu Neutral cũ) và `3. Global Dimensions` cũ (`Coner/Md`, `Coner/Sm`, `Coner/X-sm` = 6, 4, 2px). Bộ bo góc cũ vẫn gắn trên các trang button, dialog, workout, schedule. Repo này không đưa vào; nên đổi các lớp đó sang `corner radius/*`.
- **Opacity trỏ về `root/*`** (số pixel) nên repo ghi lại thành số thập phân: `opacity/8` là 0.08.
- **Kiểu chữ trộn hai font:** `Headline/32px/bold` và `body/10px/medium` dùng Roboto Condensed, các kiểu còn lại dùng Inter. Bộ `.AG` viết hoa (`body/10px/medium.AG`...) lặp lại bộ `.ag`, riêng `body/14px/medium.AG` là Roboto Condensed. Repo chỉ lấy bộ `.ag`.
- **Một số kiểu chữ dùng trên màn nhưng không có trên trang Foundation** nên repo chưa đưa vào: `Headline/24px/bold`, `body/10px/bold`, `body/12px/bold`, `body/14px/bold`, `body/16px/bold`, `token/tab/*`, `token/label/8px.medium`. Có hai style trùng tên `body/14px/medium.ag`, hai `body/14px/regular.ag` và hai `body/14px/bold.ag`.
- Các effect `Shadow/xs*` và `Button/*` (bóng cứng 2px) chưa gắn vào lớp nào nên không đưa vào.
