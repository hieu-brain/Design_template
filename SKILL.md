# SKILL: Detail Design Specification Deck (NOD style)

Template dùng cho tài liệu đặc tả chỉnh sửa / 詳細設計書 / IT detail design spec.
Template mẫu: `Template_VN.html` (Việt) · `Template_JP.html` (Nhật).
Style dùng chung: `styles.css`. Khung: `deck-stage.js`.

---

## 1. Khi nào dùng

- Tạo tài liệu đặc tả chỉnh sửa / detail design / 詳細設計書 / IT spec.
- Thêm slide kiểu "change-list + API table + screenshot".
- Deck song ngữ Việt/Nhật, bảng dày.

Không dùng cho: marketing / pitch deck.

## 2. Nguyên tắc

1. Trung tính đen / trắng / xám. Đỏ (`--link`) chỉ cho URL mẫu.
2. Mật độ cao — bảng 5–10 dòng/slide OK, font 20–26px.
3. Mỗi slide = `.dd-header` + body + `.dd-pageno` (trừ cover & divider).
4. Không SVG tay. Screenshot → `.dd-shot` placeholder.
5. Không emoji. Dùng `○ ● ■ ① ② ③ → △`.
6. Parallelism: header / divider / chân trang đồng nhất.
7. Font Noto Sans (+ Noto Sans JP).
8. 1920 × 1080, padding `48px 64px 64px`.

## 3. Files

```
styles.css          ← class .dd-*
deck-stage.js       ← <deck-stage>
tweaks-panel.jsx    ← shell panel (starter)
tweaks-app.jsx      ← panel tweak metadata
Template_VN.html    ← bản Việt
Template_JP.html    ← bản Nhật
```

Tạo deck mới → copy template, đổi tên, sửa block `/*EDITMODE-BEGIN*/…/*EDITMODE-END*/` trong `<head>`.

## 4. Slide types

| Kiểu | Pattern / class |
|---|---|
| Cover | `<section class="dd-cover">` |
| Section divider | `<section class="dd-divider">` + `.dd-sec-num/title/sub` |
| Content (mặc định) | `<section>` + `.dd-header` + body + `.dd-pageno` |
| Revision history | `.dd-table.zebra` |
| TOC | `.dd-toc` + `.toc-group` / `.toc-item` |
| Change list | `.dd-table` + `.dd-dot` (ký hiệu ○) |
| Section detail | `.dd-row` (shot 520px + API table) |
| API spec | 2-col, table + `.dd-code` |
| Screen spec | `.dd-shot` 620px + element table |
| Flow / sequence | `.dd-lanes` + `.ln-head` + `.ln-row` |
| Before/After | `.dd-ba` + `.side` + `.arrow` |
| XML schema | table + `.dd-code` |
| **State diagram** | `.dd-states` + `.dd-state-row` (nm + tr) |
| **ERD** | `.dd-erd` + `.dd-entity` + `.dd-rels` |
| **Test case matrix** | `.dd-table.tc` + `.prio-{H,M,L}` + `.res-{P,F,NA,NR}` |
| Appendix | free layout |

## 5. Snippets

### Header chuẩn
```html
<div class="dd-header">
  <h2>Title</h2>
  <div class="dd-mark" data-bind="headerMark">NOD</div>
</div>
```

### Table
```html
<table class="dd-table">
  <thead><tr><th>Col</th><th class="c">Center</th></tr></thead>
  <tbody>
    <tr><td class="mono">param</td><td class="c"><span class="dd-dot"></span></td></tr>
    <tr class="subhd"><td colspan="2">Sub-group</td></tr>
  </tbody>
</table>
```

### Screenshot
```html
<div class="dd-shot" style="height:220px;">
  <div>Screenshot here<small>Mô tả · 520 × 220</small></div>
</div>
<div class="dd-caption">Hình X — chú thích.</div>
```

### Section detail (shot + API song song)
```html
<div class="dd-row" style="align-items:flex-start;">
  <div style="flex:0 0 520px;">…dd-shot + caption…</div>
  <div class="dd-grow">…dd-h3.dd-square + dd-table…</div>
</div>
```

### Flow lane
```html
<div class="dd-lanes" style="--cols:3;">
  <div class="ln-head"><div>Lane 1</div><div>Lane 2</div><div>Lane 3</div></div>
  <div class="ln-row"><div class="step-n">①</div><div class="step-desc">…</div></div>
</div>
```

### Before / After
```html
<div class="dd-ba">
  <div class="side"><h4>Before</h4>…</div>
  <div class="arrow">→</div>
  <div class="side"><h4>After</h4>…</div>
</div>
```

### State diagram
```html
<div class="dd-states">
  <div class="dd-state-row">
    <div class="nm"><span class="badge">S0</span>DRAFT</div>
    <div class="tr"><table><tbody>
      <tr><td class="ev">evt_name</td><td class="to">NEXT_STATE</td><td>Note.</td></tr>
    </tbody></table></div>
  </div>
</div>
```

### ERD
```html
<div class="dd-erd" style="--cols:3;">
  <div class="dd-entity">
    <div class="nm">EntityName <small>sub</small></div>
    <ul>
      <li><span class="k pk">PK</span><span>id_field</span><span class="t">string</span></li>
      <li><span class="k">FK</span><span>other_id</span><span class="t">string</span></li>
      <li><span class="k">—</span><span>field</span><span class="t">type</span></li>
    </ul>
  </div>
</div>
<div class="dd-rels"><b>Quan hệ:</b> <code>A (1)</code> ── <code>(N) B</code></div>
```

### Test case matrix
```html
<table class="dd-table tc">
  <thead><!-- ID / Scenario / Target / Prio / platforms / Note --></thead>
  <tbody>
    <tr>
      <td class="id">TC-01</td>
      <td>Scenario.</td>
      <td>Target</td>
      <td class="prio prio-H">Cao</td>
      <td class="c res-P"></td>  <!-- Pass ✓ -->
      <td class="c res-F"></td>  <!-- Fail ✗ -->
      <td class="c res-NA"></td> <!-- N/A – -->
      <td class="c res-NR"></td> <!-- Not run ○ -->
    </tr>
  </tbody>
</table>
```

### Code block
`<div class="dd-code">…</div>` + spans `.tag` `.at` `.s` `.c`.

### Heading nhỏ
`.dd-h3.dd-bullet` (●) · `.dd-h3.dd-square` (■).

### Key-value
```html
<div class="dd-kv"><b>Nơi sử dụng:</b> HOME page</div>
<div class="dd-kv"><b>URL:</b> <span class="dd-url">https://…</span></div>
```

### Note / chip / pageno
- `<p class="dd-note">` → tự prefix `※`
- `<span class="dd-chip">S3</span>` · `.dd-chip.solid`
- `<div class="dd-pageno">N</div>`

## 6. Copywriting

- Tiêu đề: noun-phrase ngắn, có thể đánh số (`2.1 Section "Mới phát hành"`).
- Song ngữ: `"Mới phát hành" (新着)`.
- Tên param / code: `.mono` hoặc `<code>`.
- URL: `.dd-url` (tô đỏ).

## 7. Checklist thêm slide

1. Copy `<section>` cùng loại.
2. Đổi `data-label="NN Tên slide"`.
3. Đổi `.dd-pageno`.
4. Cập nhật TOC (slide 3) nếu liên quan.
5. Giữ parallelism.

## 8. Tweaks

Block `/*EDITMODE-BEGIN*/ {…} /*EDITMODE-END*/` → `docTitle`, `phase`, `docDate`, `author`, `headerMark`. Bind: `data-bind="key"`. Ngay sau block **phải có** `window.DD_META = DD_META;` để panel Tweaks đọc được.

Thêm key mới:
1. Thêm vào block EDITMODE.
2. `<TweakText>` trong `tweaks-app.jsx`.
3. `data-bind="newKey"` trong HTML.
4. Cập nhật `data-initial` của `<script src="tweaks-app.jsx">`.

## 9. Export PPTX

Skill **Export as PPTX (editable)**, `resetTransformSelector: "deck-stage"`, 1920×1080.

## 10. KHÔNG làm

- ❌ Logo / branding bên thứ ba.
- ❌ Gradient, shadow, border-radius > 2px.
- ❌ SVG tay, emoji.
- ❌ Slide trống — detail design phải dày thông tin.
- ❌ Đổi padding slide.
