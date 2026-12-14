# WardLink — 院内薬剤の引取支援（v0.5）

Digital Health授業用。期限までに余りそうな薬を見つけ、使い切れそうな院内の保管場所と数量を根拠付きで提案し、相談・受領・使用を追跡します。
実際の移送や投与の可否を承認するシステムではありません。病院での検証は通常の管理と並行した比較から始める想定です。

## 技術構成

プログラミング言語：JavaScript。HTMLは画面の構造、CSSはピンクの配色・配置を担当します。
Python・R・AI・機械学習は使っていません。サーバー側バックエンドやデータベースはなく、ブラウザで計算します。外部API・CDN・フォント読込みなし。
歩数練習や以前のPython練習とは独立したプロジェクトです。

## 実装済み

- ロット別の余剰予測・院内引取候補・数量・判断根拠。
- 引取依頼 → 受入確認・数量確保 → 移動 → 受領 → 模擬患者使用。入荷元・単価を保持。
- 引取先を見つける目標月数、院内使用を終える月数の変更。
- 目標日超過の警告、使用終了後の新規移動停止、廃棄確認対象の別表示。廃棄で在庫を自動減算しません。
- UTF-8 CSVの在庫残高と月次使用実績の読込み、検証、先頭8行のプレビュー、明示的な反映。
- 任意の製品・規格・保管場所。CSVにより救急外来・内視鏡・手術室・放射線室・各診療科・ケモ室・7東／西・8東／西・9東／西・10西などを登録可能。
- 履歴と表示中のデータのJSON書き出し。JSONの再読込みは未実装。

## 使い方

開発リポジトリでは `dist/index.html` をSafariで開きます。配布ZIPでは直下の `index.html`。
公開サイトで模擬データを使う場合もサーバーに在庫データは送りません。

1. ダッシュボードで、全量・一部・候補なしの3ケースを確認。
2. 「期限設定」で、目標3か月前・使用終了1か月前を変更して再計算。
3. 相談・使用履歴がある場合は、JSON書き出し後に「操作を初期化」してから設定を変更。
4. 「データ読込み」で2つの記入例をダウンロード。
5. 記入例の在庫基準日は2026-11-01。基準日を揃えてCSVを選び、「読込み内容を確認」。
6. 件数・保管場所・薬・未評価・単価欠落・期限切れとプレビューを確認し、「確認したデータを反映」。
7. CSVデータはこのタブのメモリのみ。再読み込みすると消え、模擬データに戻ります。

患者氏名・患者IDなどは不要。未知の列は拒否しますが、自由記載欄に個人情報を入れないことまでは自動判定できません。最初は架空・施設が利用を承認した患者情報なしの集計データで検証してください。施設データをChatGPTに添付する必要はありません。

## 期限設定

`findMonths`：引取先を見つけたい目標（1〜12か月前）。
`stopMonths`：院内使用の終了（0以上、目標より小さい整数）。0ならメーカー期限当日。
これは施設の模擬運用ルールで、全医薬品共通の法的な期限ではありません。

月末は月末を維持。2027-09-30期限、目標3・終了1なら、目標2027-06-30、使用最終日2027-08-31。翌9月1日から移動対象外。
月末以外は同日とし、存在しない日はその月の最終日に丸めます。
目標日超過でも使用終了まで引取候補を探せます。廃棄確認対象は棚在庫として残り、廃棄済みとは数えません。この版では廃棄入力画面は未実装です。
予測の画面対象は基準日からmax(180日, (目標月数+3)×31日)以内の期限のロット。使用終了後の在庫は別にすべて表示。

## 需要計算

直前6か月の患者使用量 ÷ 6 ÷ 30 × 基準日〜院内使用終了日の日数（両端を含む）。
総需要はmax(予測, 確定予定)から模擬使用済分を引く。予測と予定を二重加算しません。
場所・製品の使用実績がなければ未評価とし、ゼロ需要や余剰と断定しません。ゼロ使用の月はCSVに0を明記。
使用終了の早いロットから日単位に均等消費（FEFO）。相手の現在庫・入荷予定・受入済数量を考慮し、複数の移動元から同じ需要へ重複割当しません。
提案本数は整数に切り捨て、見込み量は小数2桁表示です。
移動日数0日、日別需要は均等という仮定。安全在庫・供給不安・治療変更・季節性・予測誤差・実際の運搬条件は未考慮。実際の欠品防止を保証しません。

## 模擬データ

基準日2026-11-01。直前6か月（5〜10月）の一定使用実績。
`data.js` / `demo-data.json` はv0.2の元台帳を保持し、`workspace.js`の `makePolicyDemo()` が期限設定に合う将来期限と在庫へ変換します。
v0.4では3対象ロットの期限2027-02-28、使用終了2027-01-31、引取先目標2026-11-30。

| 製品 | 場所 | 在庫 | 余剰 | 提案 | 残余 |
|---|---|---:|---:|---:|---:|
| ポララミン注5mg | 呼吸器内科外来 | 214本 | 30本 | 25本 | 5本 |
| ソル・コーテフ注射用100mg | 呼吸器内科外来 | 92本 | 30本 | 30本 | 0本 |
| ジーラスタ皮下注3.6mg | 乳腺外来 | 61本 | 30本 | 0本 | 30本 |

別途、期限2026-11-30のポララミン3本を廃棄確認例として登録。新規提案の余剰90本とは別です。これらの薬が実際に余りやすい、各科でこの量を使う、という実証データではありません。

製品名・規格・薬価は実情報。在庫、使用、期限、仕入単価は架空。模擬単価はポララミン60円、ソル・コーテフ300円、ジーラスタ70,000円。
[厚労省 注射薬リスト（2026-11-13適用）](https://www.mhlw.go.jp/topics/2026/04/dl/tp20261113-01_02.pdf)に基づく参考薬価は、それぞれ69円/管、343円/瓶、77,753円/筒。
薬価の時点は在庫基準日と別の参考値です。移動・使用は仕入単価で評価し、薬価換算額とは区別。単価未登録は合計から除外。移動金額を節約額や廃棄回避額とは数えません。

## CSVの仕様

在庫CSVは基準日時点の残高です。入荷履歴ではなく `type=opening_balance`。過去使用の集計を現在庫から再度引きません。
同じ薬・ロットでも異なる仕入先は別のrecord_idで保持し、移動・使用へ引き継ぎます。

必須列：

`record_id,location_id,location_name,drug_id,drug_name,strength,unit,lot,expiry,quantity`

任意列：

`purchase_unit_price,supplier,official_price,price_date`

- IDは英数字・ハイフン・アンダースコア、64文字以内。
- drug_idは製品・規格・単位を一意に特定。同名で別規格・後発品は別ID。
- unitは本・瓶・管・筒・袋・キット。表示上は包装1個を1本と数えます。投与量・効果の比較単位ではありません。
- expiryはYYYY-MM-DD、またはYYYY-MM（月末へ変換）。日付・数量の負値や小数・ID重複・規格や単位の不一致・未知列は拒否。
- 仕入単価は包装1個あたり。空欄は未知であり0円と解釈しません。薬価も空欄可、入力時はprice_date必須。
- CSVの薬価・薬名は利用者入力として未検証表示。公式データの自動取得や薬の照合は未実装。

使用実績CSV：

`month,location_id,drug_id,quantity`

在庫基準日の直前の完了6か月を、場所・製品ごとに6行。欠けた月をゼロ補完せず拒否。月重複も拒否。
患者使用量の集計であり、薬剤部→外来出庫量とは別。在庫0の場所でも、在庫CSVに数量0の行を作れば使用実績と対応できます。

1ファイル2MB、在庫1,000行・保管場所50か所・使用実績20,000行まで。大規模な病院全件での性能は未検証です。
CSVには入荷予定・確定使用予定の列がありません。取込後は未登録として暫定提案し、実際に予定がないことを保証しません。
記入例CSVでは未取込の入荷予定5本を現在庫に含め、同じ3ケースを再現しています。

## 保存

模擬データの操作はlocalStorage `wardlink-policy-demo-v5`、期限設定は `wardlink-policy-v4` に保存。
旧版の記録を異なる期限・数量に読み替えないよう別キーにし、旧版の履歴は削除しません。
CSVデータ・CSV上の操作履歴はサーバーにもlocalStorageにも保存しません。タブを閉じたり再読み込みすると消えます。設定月数のみ同じブラウザに保存されます。
JSON書き出しは可能ですが再取込は未実装。多人数共有・権限管理・確定承認・データ復元・監査証跡の保護はありません。

## 未実装・次の段階

- 組込み模擬薬10種類への拡充はv0.5で実装済み。全製品に模擬在庫・使用実績と参考薬価を登録。
- [藤田医科大学病院 注射採用薬一覧](https://hospital.fujita-hu.ac.jp/for-medical/medicine/medicine03.html)などを候補選定に使う。採用ありと保管部署・実使用を混同しない。
- 診療科・投与場所・保管場所を区別し、添付文書で実際の配備先までは確認できないことを明示。
- グループ病院間の候補共有：病院IDを追加し、院内と院外を分ける。移送日数・保管輸送条件・受入可否の確認が必要。現在は単一病院内の保管場所を対象とする。
- CSV列の対応付け、Excel直接読込み、入荷予定・確定予定の取込、返品条件、バーコード、自動連携、棚卸差異、廃棄入力。
- 現物照合の頻度変更は運用精度の検証後。棚卸しをなくせると主張しない。

## 公衆衛生・経済面での評価計画

薬剤廃棄・医療資源の無駄・在庫確認と引取先探索の負担を減らせるかを検証します。医療へのアクセス維持や環境負荷軽減は仮説であり、この試作品では未実証です。

Ueki et al. (2022), *Medication Wastage in a University Hospital in Japan*, DOI [10.1248/bpb.b21-00761](https://doi.org/10.1248/bpb.b21-00761)：1施設の2年調査で総廃棄額22,782,027円、期限切れ11,513,366円（50.5%）、1件5万円以上の廃棄は件数1.3%で金額70.7%。全国推計ではありません。調製後中止・破損など、在庫移動だけでは減らせない原因も含まれます。

測定する項目：期限切れ廃棄額（仕入原価）、使用終了前に相談できた割合、移動後使用数、現物を数える時間、期限確認時間、引取先探索・相談時間、運搬・追加入力時間、見逃しと誤警告。
経済評価では回避できた追加購入費・処理費と、開発運用・輸送・追加作業費を比較します。時間短縮はそのまま現金支出や人件費の削減とは数えず、患者対応へ振り替えた時間も別に評価します。
試験施設での試用は、まず施設側で利用可能な集計データの範囲を決め、既存の管理表と並べて出力を照合する形を想定。現行の在庫判断・発注・現物確認を置き換えません。

## ファイルと学習順

1. `dist/index.html`：画面の構造。
2. `dist/styles.css`：ピンクの外観。
3. `dist/workspace.js`：期限設定、CSV画面、模擬データ生成。
4. `dist/importer.js`：CSV解析・入力検証・残高と使用集計の区別。
5. `dist/engine.js`：日付、FEFO、余剰、重複割当防止、状態更新。
6. `dist/app.js`：表示、クリック処理、保存。

## テスト

`npm test`（外部依存なし・Node.jsのみ）。既存計算15項目と、月末・閏年・3ケース・使用終了・CSV整合性・欠測・重複・誤入力・BOM等9項目の計24項目。
ブラウザでも目標月数3→4→3の反映、CSVプレビュー、取込後3ケース、再読込みによる取込データの消去を確認。

## GitHub Pages

提出用ZIPではリポジトリ直下にindex.htmlとCSS/JSを置きます。Settings → Pages → Deploy from a branch → main / (root)。この作業では本人のGitHubへのアップロードはしていません。
授業の正式な締切・レポート要件は未確認です。

## English summary

WardLink is an educational browser-based prototype built with HTML, CSS and JavaScript. It identifies potential surplus, suggests internal redistribution, and tracks receipt and simulated use. Calendar-month deadlines are configurable. UTF-8 CSV import validates stock snapshots and six complete months of aggregate usage, previews the data, and treats missing usage as unassessed. Imported data stays in tab memory and is not uploaded or persistently stored. Ten real product identities and dated official reference prices are used in the built-in fictional scenario. No machine learning, clinical deployment validation, verified financial savings, or multi-hospital sharing is claimed.

## v0.5：対象薬10種類と保管場所

ダッシュボード上部の「対象薬10種類」から全製品一覧を開けます。在庫・記録 → 薬の基本情報・薬価でも確認可能。10種類とも提案判定用の模擬在庫を持ち、名称だけの登録ではありません。CSV記入例も10種類に更新しました。

| 追加製品 | 固定した規格 | 2026-11-13適用薬価 | 架空仕入単価 |
|---|---|---:|---:|
| プリンペラン注射液10mg | 10mg/2mL・1管 | 68円 | 60円 |
| ブスコパン注20mg | 20mg/1mL・1管 | 63円 | 55円 |
| アセリオ静注液1000mgバッグ | 1000mg/100mL・1袋 | 292円 | 250円 |
| ラシックス注20mg | 20mg/1管 | 104円 | 90円 |
| トランサミン注5% | 250mg/5mL・1管 | 130円 | 110円 |
| メチコバール注射液500μg | 500μg/1mL・1管 | 92円 | 80円 |
| デュピクセント皮下注300mgペン | 300mg/2mL・1キット | 51,675円 | 46,000円 |

価格出典は上記厚労省リスト。追加7製品はcatalog.jsにPMDA公式情報リンクを記録。藤田医科大学病院2026-11-04公開リストを選定の参考としましたが、全製品が同病院採用の製剤と完全一致するという主張ではありません（例えば同病院リストのトラネキサム酸は日新製薬の別製品）。同成分でも別の製品・規格を在庫上で自動的に置き換えません。デュピクセントはペンで、シリンジ製剤とは別IDにする前提です。

保管場所マスターは25か所。救急、内視鏡、手術、放射線、耳鼻科、脳外科、整形、心臓血管、心カテ、婦人科、ケモ室、内科、眼科、泌尿器、皮膚科、7東/西・8東/西・9東/西・10西を既存3部署へ追加。実績・在庫のない場所は登録のみで、ゼロ在庫・ゼロ需要とは断定しません。

薬の配置先・使用量は添付文書や実際の病院データを表すものではなく、授業用の仮定です。新しいcatalog.jsが7種類の模擬台帳を生成し、元の3ケースを維持します。旧版の操作は消さず、v0.5の保存領域を分けています。


## v0.6 — Languages, countries and formulary / 言語・国・採用品目

- 日本語 / English buttons translate navigation, explanations, statuses, settings and forms. Source product names and presentations are retained; the dictionary does not change ledger IDs or quantities. Language preference is saved in this browser.
- 国・地域を選択できます（日本・ドイツ・イギリス・アメリカ・その他）。これは選択した利用背景であり、現地採用品目・承認・価格への自動対応ではありません。組込みデータは日本 / JPY のままです。国が異なる場合は不一致を明示します。CSVプレビュー前にデータの国と通貨を宣言できます。通貨の変更は入力値の意味の指定であり、為替換算ではありません。輸入データの価格は自動検証しません。
- Formulary: register a new product ID, source name, strength, pack unit and optional prices. Missing prices stay unknown. Registration creates neither stock nor usage history. Stock and usage are provided separately through CSV, which replaces the current dataset rather than merging it.
- 採用終了 / Reactivate は管理用の印です。既存在庫・期限切迫分析・相談履歴は保持され、採用終了を理由に分析から消しません。部署別の受入可否を自動判定するものではありません。既存製品の名称・規格や過去の仕入単価を上書きする機能はありません。製品・規格が違う場合は別IDを使用します。
- Demo adoption changes and added products are saved locally. Imported data and its formulary edits remain in tab memory only. Export formulary as JSON is available; JSON re-import is not implemented. No cross-device synchronization.
- Verification: 28 automated checks (15 engine + 9 workspace + 4 preferences), plus browser checks for language switching in both directions, registration with unknown prices, retirement/reactivation, persistence and country/data mismatch.


## v0.7 — English product names and local packaging photos

- English mode now shows the Japanese product’s English trade-name display and generic ingredient for all ten built-in products, including tables, cards, requests and detail dialogs. Product identity, stock and prices are unchanged. Strength and device labels are also shown in English. English names are searchable. Primary references are recorded per product in `product-display.js` and linked from the editor. This is a display translation of a Japanese product, not a claim of foreign approval or interchangeability.
- Aliases match original name, exact presentation and dataset country; IDs alone never assign an alias. Foreign/imported/custom products with no alias explicitly show “English name not entered”. The Formulary editor lets users enter an English display name. These user aliases are unverified; demo aliases are saved in this browser, imported aliases last only in this tab.
- Formulary → English names & packaging photos accepts JPEG, PNG or WebP, at most 2 MB and 4096 pixels per side, up to 20 products per tab. Raster signatures and successful image decode are checked; SVG/HTML is excluded. Photos use local blob URLs, never remote uploads, and are not persisted or included in JSON exports. They disappear on reload and do not carry into a replacement dataset. Replacing/removing an image revokes the old URL. No manufacturer photos are bundled or fabricated. Photos support checking identity; they do not prove lot, expiry or transfer suitability.
- Country selection remains a context preference. Regional product catalogs and prices are not fetched or converted automatically. To analyze a different country, replace the CSV dataset and declare its country/currency. Do not relabel Japanese acquisition costs as foreign prices. A future regional catalog should retain local product ID, presentation, price type (reference vs purchase), pack size, currency, effective date and source.
- Validation: 32 automated checks; browser checks covered English product labels, generic-name search, Japanese/English reversal, attachment of a synthetic PHOTO TEST ONLY image, dashboard display, and removal after reload. The test image is not bundled.

## v0.8 — 部署別棚卸し・統合検索・模擬納品

- 新しい左メニュー「薬の統合検索」「部署別の棚卸し」「卸の納品取込」。既存の引取ダッシュボードは維持。
- 検索では薬ID・製品名・規格・登録された英語一般名を検索し、部署／ロット別数量・期限・確保数・移動中数量・薬価（適用日付き）・入荷別仕入単価を確認。組込み日本製品は名称と規格を照合しPMDA製品情報へリンク。利用者追加製品は未登録扱いで検索画面へ案内。製品情報ページが複数規格をまとめる場合があるため、PMDA側でも規格等を確認。
- 棚卸しは部署別の一次数量・理由・自己申告確認者を記録。一次確認では在庫変更なし。差異・仕入単価50,000以上（設定可）・単価不明は別確認者と模擬責任者役割が必要。通常一致品は同担当者で確定できる。履歴を残して再確認可能。
- 月末確定は同じ基準日D.asOfの台帳と再確認数量を比較。別日の月末データはその日の在庫CSVを読み込んでから確認する制限。台帳が途中で変わったら一次確認をやり直す。自動的に日付を進める機能はない。
- 差異確定時にだけ数量調整。複数入荷分が混在するロットの差異は、この版では確定を止めて原因調査を促す。確保済みロットも解除するまで確定不可。未完了の棚卸しがある薬／部署は引取提案と移動進行から除外。
- メディセオ・スズケン・東邦薬品を選択できるが、各社の公式CSV形式・APIではない。3つのサンプルは同一のWardLink練習用スキーマ。実卸との接続・認証・発注は未実装。
- 納品CSV列: delivery_id,line_id,date,location_id,drug_id,lot,expiry,quantity,unit,purchase_unit_price。正式単位1個で入力し箱換算なし。薬・部署は登録済みID。未来日、納品時点期限切れ、単位違い、同一卸＋伝票＋明細の重複を拒否。ロット・期限が無い実データは追加確認が必要。単価空欄は不明として保持。
- プレビューでは在庫を変えず、担当者名と実物確認チェック後に受領を確定して在庫へ加算。納品予定を受領済みとは扱わない。サンプルは2026-11-01の模擬基準日用。
- デモの追加記録は同じブラウザのlocalStorageに保存。CSVからの在庫と追加操作はタブ内のみ。JSONエクスポートあり、再インポートなし。別端末共有・本当のログイン／権限・改ざん防止・バックアップではない。写真は従来どおりタブ内のみ。
- 英語が初期表示。英語／日本語切替を維持。薬名・規格・メニュー・棚卸し・納品説明と主要エラーメッセージを英訳。入力された日本語のメモや施設データは自動翻訳しない。
- 自動チェックは計41件。純粋計算、CSVエラー・重複、例外確認、台帳変化、入荷記録別調整、棚卸し中の候補除外を検証。ブラウザでも検索、差異記録・確定、納品CSV受領を確認。
