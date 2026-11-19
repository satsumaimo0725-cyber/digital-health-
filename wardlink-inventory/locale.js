/* A reversible presentation dictionary. IDs, source names and stored ledger values are never rewritten. */
(function(root){
const pairs=`院内薬剤の引取支援	Hospital medication redistribution
＋　架空・みどり総合病院	Fictional Midori General Hospital
架空・みどり総合病院	Fictional Midori General Hospital
外来部門 / 授業用デモ	Outpatient departments / Teaching demo
引取ダッシュボード	Redistribution dashboard
相談・移動の追跡	Requests & transfers
在庫・記録	Inventory & records
データと計算の前提	Data & assumptions
期限設定	Deadline settings
データ読込み	Import data
採用品目	Formulary
薬名・薬価は実情報、在庫は架空です。	Japanese product names and reference prices; fictional stock.
実際の院内運用には使用しません。	Teaching prototype only.
仕様・学習ガイド	Specification & learning guide
● ブラウザ内で保存	Saved in this browser
模擬操作：ブラウザ保存	Demo actions: saved in this browser
取込データ：このタブ内のみ	Imported data: this tab only
CSV取込・保管場所別の在庫	Imported stock by location
CSVの入力内容を分析中。実際の移送・投与を承認するものではありません。	Analyzing imported values. This does not authorize transfer or administration.
余りそうな薬を、使える部署へ。	Find a destination for surplus medicines.
10種類の薬と、外来・検査室・病棟の模擬在庫で動作を確認できます。	Explore fictional stock across outpatient departments, procedure rooms and wards.
CSV取込データを、設定した院内使用終了日までの需要で分析します。	Analyze imported stock against estimated demand up to the internal use deadline.
シミュレーション基準日	Simulation date
対象薬をすべて見る	View all products
計算の前提を見る	View assumptions
受入確認後に数量を確保します。提案は自動発注・自動移動を行いません。	Stock is reserved after acceptance. Suggestions do not place orders or transfer medicines automatically.
余剰見込み	Estimated surplus
新たに引取相談できる数量	Available for new requests
候補に割り当てられない残余	Unallocated surplus
余剰の入力仕入原価	Surplus at entered acquisition cost
登録単価 × 余剰数量（模擬データの単価は架空）	Entered unit cost × surplus (fictional acquisition costs in the demo)
優先して確認する薬剤	Medicines to review first
設定期間内 · 評価可能な余剰1本以上	Within the review horizon · At least one assessable surplus unit
すべて	All
全量	Full
一部	Partial
候補なし	No candidate
全ての部署	All departments
移動元の部署	Source department
薬名・ロットを検索	Search product or lot
全量引取可能	Full allocation possible
一部引取可能	Partial allocation possible
引取候補なし	No recipient identified
引取依頼	Requested
受入確認	Accepted
移動中	In transit
受領済	Received
取消済	Cancelled
目標日を超過・調整優先	Target overdue — review first
相談中を見る	View pending request
引取を相談	Request transfer
登録データで追加需要を確認できません。実績未登録の場所は未評価です。	No additional demand is identified in the registered data. Locations without usage history are unassessed.
判断根拠・ロット内訳を見る	View rationale & receipt breakdown
依頼中は未確保	Pending requests do not reserve stock
使用実績による簡易予測	Simple forecast from recorded usage
数量の行き先	Where the quantities stand
基準日時点の予測とデモ操作の記録	Forecast at the reference date and simulated actions
新規提案	New suggestions
まだ数量を確保していません	Not yet reserved
受入確認・確保済	Accepted & reserved
移動開始済	Dispatched
受領済を含みます	Includes received quantities
受領後の模擬使用	Simulated use after receipt
廃棄回避効果とは区別	Separate from demonstrated waste avoidance
目標日と院内使用終了日は「期限設定」で変更できます。	Change target and internal use dates in Deadline settings.
受領後の使用は別記録です。	Post-receipt use is recorded separately.
部署別の余剰見込み	Estimated surplus by department
未確保分 / 本	Unreserved / units
実績未登録	No usage history
未評価	Unassessed
未登録	Not entered
この画面の使い方	How to use this dashboard
余剰と引取可能数を確認	Review surplus and available allocations
「根拠を見る」で計算を確認	Open the rationale to inspect the calculation
引取依頼を作り、受入を確認	Create a request and confirm acceptance
受領後の使用を記録	Record use after receipt
移動 ≠ 廃棄回避	Transfer ≠ waste avoided
実際に使用された数量を別に追跡します。	Track actual use separately.
提案対象の余剰はありません	No surplus is eligible for suggestions
使用実績未登録や院内使用終了後の在庫は上の確認対象をご覧ください。	See the review lists above for unknown demand or stock past the internal use deadline.
閉じる	Close
現在のロット在庫	Current lot stock
同薬の期間予測	Product demand forecast
確定予定（予測の内数）	Confirmed plans (included in forecast)
ロット余剰・未確保	Unreserved lot surplus
引取候補の比較	Compare recipient candidates
部署	Department
予測 / 確定予定	Forecast / Confirmed plans
現在庫	Current stock
入荷予定	Expected receipts
追加必要数	Additional need
提案	Suggested
追加必要数 ＝ max(0, 使用見込み − 現在庫 − 入荷予定)	Additional need = max(0, estimated use − current stock − incoming stock)
提案数 ＝ min(余剰見込み, 追加必要数)を整数に切り捨て	Suggested quantity = floor(min(surplus, additional need))
見込み量は小数2桁まで表示し、内部では丸めず計算	Estimates are displayed to two decimals; calculations use unrounded values.
実際の計算では日ごとのFEFO配分と入荷日を確認します。期限切れ在庫・期限後の入荷を供給に含めません。受入済の数量も見込み供給に反映し、他の提案との需要の重複を防ぎます。	The calculation allocates stock daily by FEFO and arrival date. Expired stock and late receipts are excluded. Accepted quantities count as supply to prevent duplicate demand allocation.
同ロットの入荷記録を分けて保持	Separate receipt records for the same lot
入荷記録ID	Receipt ID
仕入先	Supplier
残数	Remaining
仕入単価	Acquisition cost
数量は需要が一定とする推計です。実際の引取可否・保管条件・使用予定は、人による確認が必要です。	Estimates assume constant demand. Staff must verify acceptance, storage conditions and planned use.
引取相談を作成	Create a transfer request
相談する数量（本）	Requested quantity (units)
この操作はデモ上の依頼記録です。相手への通知や実際の移送は行いません。受入確認時に改めて在庫・需要を検証します。	This creates a simulated request, with no notification or physical transfer. Stock and demand are rechecked at acceptance.
引取依頼を記録する	Record request
相談から、使われるところまで。	Follow requests through to use.
受入確認で確保し、移動・受領・患者使用を別々に記録します。	Reserve on acceptance; record dispatch, receipt and patient use separately.
受領後の未使用	Unused after receipt
使用を確認するまで効果に数えません	Not counted as an outcome until use is confirmed
同じブラウザに操作履歴を保存 · 更新しても続けられます	Demo history is saved in this browser. Imported data and actions last only in this tab.
操作履歴をJSONで保存	Export action history as JSON
操作を初期化	Reset actions
まだ引取相談はありません	No transfer requests yet
ダッシュボードの「引取を相談」から始めてください。	Start with Request transfer on the dashboard.
引取候補を見る	View recipient suggestions
操作の履歴	Action history
取消済・確保解除	Cancelled — reservation released
候補	Candidate
移動	Dispatch
受領	Receipt
数量を確保済み（棚の在庫は移動開始時に減算）	Reserved; source stock decreases at dispatch.
移動中：送付元から減算済み。受取先には未計上。	In transit: deducted from source, not yet added to destination.
依頼中：まだ数量は確保されていません。	Requested: stock is not reserved yet.
取消済み	Cancelled
受入を確認・確保	Accept & reserve
移動開始を記録	Record dispatch
受領を確認	Confirm receipt
取消	Cancel
模擬患者使用を記録	Record simulated patient use
相談ID	Request ID
出来事	Event
数量	Quantity
操作日時（実時刻）	Action timestamp (actual time)
現在庫・ロット	Stock & lots
入荷・外来出庫	Receipts & departmental issues
患者使用	Patient use
確定使用予定	Confirmed use plans
棚卸し	Stocktakes
廃棄・返品・調整	Disposal, returns & adjustments
薬の基本情報・薬価	Products & reference prices
薬ID	Product ID
製品名	Product name (source label)
規格	Strength / presentation
薬価 / 正式単位	Reference price / pack unit
仕入単価 / 本	Entered cost / stock unit
薬価適用日	Reference price date
追加製品の公式情報	Official product references
薬名・規格の確認用です。保管場所と月次使用量は模擬設定で、添付文書から実際の配備先を断定していません。	Product identity references only. Stock locations and usage are fictional and are not inferred as actual placements from product labeling.
参考：藤田医科大学病院の採用薬一覧	Reference: Fujita Health University Hospital formulary
（製剤の完全一致を全品で示すものではありません）	(Not an exact product match for every item.)
薬ID / 薬名	Product ID / Source product name
ロット	Lot
使用期限	Manufacturer expiry
棚の計算在庫	Calculated shelf stock
確保済	Reserved
入力仕入原価	Entered acquisition cost
記録ID	Record ID
日付	Date
出庫元 → 外来	Origin → Department
期限	Expiry
使用日	Use date
患者使用量	Patient use quantity
移動記録	Transfer reference
通常在庫	Routine stock
予定日	Planned date
予定ID	Plan ID
確定数量	Confirmed quantity
確認日	Checked on
計算在庫	Calculated stock
現物数量	Physical count
差	Difference
確認者	Checked by
理由	Reason
判断を支える、在庫と記録。	Inventory and records behind each decision.
入荷記録・基準日在庫・過去の使用集計を区別します。	Receipts, reference-date balances and historical usage are separate records.
入荷元が異なる同ロットも、入荷記録IDで区別します。	Different suppliers for the same lot retain separate receipt IDs.
表示中のデータを保存	Export current dataset
CSV取込では棚卸し記録を生成しません。棚在庫は基準日CSVの残高として扱います。模擬データの棚卸し履歴は元の時点の記録です。「現在庫」はその後の模擬移動・使用を反映します。移動中は両部署の棚在庫に含めません。	CSV import does not create stocktake records. CSV quantities are reference-date balances. Current stock reflects subsequent simulated transfers and use; in-transit stock belongs to neither shelf balance.
該当する記録はありません。	No matching records.
期限のルールと確認対象	Deadline policy & review lists
期限設定を変更する	Change deadline settings
廃棄確認対象・新規移動の対象外	Review for disposal — excluded from new transfers
場所	Location
薬	Medicine
院内使用終了日	Internal use deadline
棚の数量	Shelf quantity
確認対象の表示だけで廃棄済みにはしません。在庫は自動で減りません。この版では廃棄登録画面は未実装です。	A review flag does not record disposal or reduce stock. Disposal entry is not implemented in this version.
仕入単価のない在庫があります。金額合計は単価が登録された分のみです。	Some acquisition costs are missing. Totals include only stock with entered costs.
薬価未登録（自動取得は行いません）	No reference price entered (no automatic lookup)
いつまでに、引取先を探す？	When should a recipient be found?
目標日と院内使用終了日を分けて設定します。	Set the recipient target separately from the internal use deadline.
引取先を見つけたい目標：使用期限の何か月前？	Recipient target: months before expiry
院内で使用を終える目安：使用期限の何か月前？	Internal use deadline: months before expiry
0はメーカー期限当日までを意味します。目標月数は使用終了の月数より大きく設定します。医薬品共通の法的な廃棄期限ではなく、この試作品の施設設定です。	Zero means the manufacturer expiry date. The target must precede the internal use deadline. These are prototype facility settings, not universal legal disposal rules.
設定を保存して再計算	Save settings & recalculate
現在の設定例：使用期限2027-09-30	Example with current settings: expiry 2027-09-30
引取先を見つける目標：	Recipient target:
院内使用の最終日：	Last internal use date:
月末の日付は月末を維持します。目標日を過ぎたら警告しますが、使用終了日までは候補を探せます。使用終了日の翌日から新規移動を止めます。余剰も使用終了日までの需要で計算します。	Month-end dates remain month-end. Overdue targets trigger a warning; suggestions remain available until the internal use deadline. New transfers stop the next day. Surplus uses demand only up to that deadline.
進行中の模擬相談・使用履歴がある場合は、履歴を保存し「操作を初期化」してから変更してください。	Export and reset existing simulated actions before changing this policy.
在庫データを、読み込む。	Import your inventory data.
UTF-8のCSVを選び、プレビューで確認してから反映します。	Select UTF-8 CSV files, preview, then apply.
この版でできること	What this version supports
在庫基準日時点の棚在庫を読み込みます。入荷履歴とは区別し、過去の使用実績を現在庫から再度引きません。任意の薬・規格・保管場所を追加できます。	Import shelf balances at a reference date. Historical usage is not deducted again. Register your own products, strengths and locations.
まずは架空データや施設が利用を承認した患者情報なしの集計データで試してください。CSVはこのタブのメモリ内で処理し、サーバー送信・ブラウザへの永続保存はしません。再読み込みで模擬データに戻ります。実運用の在庫・発注システムとは接続していません。	Use fictional or facility-approved aggregate data without patient information. Files are processed in this tab only, without upload or persistent storage. Reload restores the demo. No live hospital systems are connected.
在庫CSVの記入例	Example stock CSV
使用実績CSVの記入例	Example usage CSV
模擬データに戻す	Restore demo data
在庫基準日	Inventory reference date
在庫CSV（必須）	Stock CSV (required)
直前6か月の月次使用実績CSV（任意）	Previous six complete months of usage CSV (optional)
使用実績は場所・薬ごとに直前の完了6か月分を登録します。使用しなかった月は0を明記してください。薬剤部からの出庫量ではなく、患者使用量の集計を使います。	Enter all six previous complete months for each location and product, including explicit zeros. Use aggregate patient use, not issues from the pharmacy.
ExcelではCSV UTF-8で保存してください。1ファイル2MBまで。在庫1,000行・保管場所50か所・使用実績20,000行まで。標準テンプレートの列に合わせる方式で、任意列の自動対応やExcelファイルの直接読込みは未対応です。	Save as CSV UTF-8 in Excel. Limits: 2 MB per file, 1,000 stock rows, 50 locations and 20,000 usage rows. Use the template columns; direct Excel import and automatic column mapping are not supported.
読込み内容を確認	Preview import
登録できる保管場所	Supported storage locations
救急外来・内視鏡室・手術室・放射線室・耳鼻科・脳外科・整形外科・心臓血管・心カテ室・婦人科・ケモ室・内科・眼科・泌尿器・皮膚科・乳腺・消化器、7東／7西・8東／8西・9東／9西・10西など。CSVのlocation_idとlocation_nameで登録できます。登録がない場所の在庫をゼロとは扱いません。	Register outpatient departments, emergency, procedure rooms, theatres and wards using location_id and location_name. Missing locations are not assumed to have zero stock.
列の意味	Column definitions
在庫CSVの列	Stock CSV column
意味	Meaning
行ごとの一意なID。同ロットでも入荷元が違えば別行	Unique row ID; different suppliers require separate rows even for the same lot.
保管場所のID・名称。病棟や検査室も登録可能	Storage location ID and name; wards and procedure rooms are supported.
製品と規格を特定するID・薬名・規格	Product ID, source name and strength / presentation.
瓶・管・筒・袋・キット・本。各包装1個を表示上1本として扱う	Pack units: vial, ampoule, syringe, bag, kit or unit. Each pack counts as one stock unit.
ロット・期限（YYYY-MM-DDまたはYYYY-MM）・整数数量	Lot, expiry (YYYY-MM-DD or YYYY-MM) and integer quantity.
任意：包装1個あたり仕入単価・入荷元	Optional: acquisition cost per pack and supplier.
任意：包装1個あたり薬価・適用日。入力値は未検証扱い	Optional: reference price per pack and effective date; entered values are unverified.
同じ薬IDでは名称・規格・単位・薬価を揃えます。後発品や別規格は別IDにしてください。仕入単価は入荷記録ごとに変えられます。将来の入荷予定・確定使用予定は、このCSV形式では取り込みません。そのため提案は暫定です。	A product ID must have consistent name, strength, pack unit and reference price. Use separate IDs for other products or strengths. Acquisition costs may differ by receipt. This format excludes future receipts and confirmed use plans, so suggestions are provisional.
まだ反映していません	Preview only — not applied
先頭8行を表示。取込後のデータはこのタブ内だけで保持します。再読込みで消えます。	First eight rows shown. Imported data lasts only in this tab and is lost on reload.
現在の操作履歴は取込データに引き継ぎません。必要なら先に「現在のデータと履歴を保存」を押してください。	Existing actions are not carried into imported data. Export your current dataset and history first if needed.
現在のデータと履歴を保存	Export current data & history
確認したデータを反映	Apply previewed data
データと、計算の前提。	Data and calculation assumptions.
授業用の判断支援プロトタイプです。	A decision-support prototype for coursework.
期限のルール	Deadline policy
需要と引取提案	Demand & redistribution suggestions
直前6か月の患者使用量 ÷ 6 ÷ 30 × 院内使用終了日までの日数。確定予定は予測に加算せず大きい方を使います。使用実績未登録は需要ゼロとせず未評価。AI・機械学習は使っていません。	Forecast = previous six months of patient use / 6 / 30 × days until internal use ends. Use the larger of forecast and confirmed plans, not their sum. Missing history is unassessed, not zero. No AI or machine learning is used.
ロットの使用終了が早い順に消費するFEFO。相手の在庫と入荷予定、受入済数量を考慮します。移動日数0日・日別需要は均等という簡略モデルです。	FEFO consumes lots with the earliest use deadline first. Destination stock, incoming stock and accepted transfers are included. The simplified model assumes zero transit days and uniform daily demand.
CSVと在庫の意味	CSV and stock balances
在庫CSVは基準日時点の残高。過去の患者使用集計を残高から引きません。同ロットでも行ID・仕入先・単価を保持します。月次使用実績がない場所・薬は提案を出しません。	Stock CSV quantities are reference-date balances. Historical use is not deducted again. Row IDs, suppliers and costs remain separate. Locations/products without monthly history receive no suggestions.
CSVには入荷予定・確定使用予定の項目がありません。実際の受入可否、保管条件、欠品リスク、治療予定を確認する機能を備えた実運用版ではありません。	CSV does not include future arrivals or confirmed use plans. This is not a production system that verifies acceptance, storage, shortage risk or treatment plans.
価格と効果	Prices and outcomes
模擬データの薬価は2026-11-13適用の厚労省資料、仕入単価は架空。CSVの価格は入力値として扱い、自動検証しません。単価未登録分は金額合計から除外します。移動額・使用額・廃棄削減額は別です。	Demo Japanese reference prices use MHLW data effective 2026-11-13; acquisition costs are fictional. Imported prices are unverified. Missing costs are excluded from totals. Transferred, used and waste-avoided values are different outcomes.
模擬データの薬価出典	Source of Japanese demo reference prices
保存とデータ切替	Storage & dataset switching
模擬データの操作と期限設定は同じブラウザに保存。CSV取込後の在庫と操作はこのタブのメモリのみで、更新すると消えます。別端末との共有・アクセス権限・監査承認はありません。	Demo actions and deadline settings are saved in this browser. Imported stock and actions last only in this tab. No cross-device sharing, user permissions or audit approval workflow is provided.
10種類の製品と今後の拡張	Products and future extensions
組込み模擬データは10種類に拡充済み。参考薬価は2026-11-13適用の厚労省リストで確認し、選定には公開採用薬リストを参考にしました。製剤・規格を別々の薬IDで管理しています。CSVでは任意製品を登録できますが、入力した薬名や薬価の自動検証は行いません。	The built-in demo contains ten products with Japanese reference prices checked against the MHLW list effective 2026-11-13. A public hospital formulary informed selection. Presentations and strengths have separate IDs. Custom CSV product names and prices are not automatically verified.
グループ病院の候補共有は今後の機能です。院内と院外の候補を区別し、移送日数・保管輸送条件・受入可否を確認する設計とします。現在のCSVは単一病院内の保管場所を想定しています。	Sharing candidates across hospitals is future work. It needs separate internal/external candidates and checks for transit, storage and acceptance. The current CSV assumes locations within one hospital.
評価したいこと	Planned evaluation
期限切れ廃棄額、期限前に相談できた割合、移動後の使用、期限確認・引取先探索・棚卸しの作業時間。人件費削減や廃棄回避の実測効果は未検証です。現物照合の頻度は変更しません。	Evaluate expiry waste, timely requests, use after transfer and staff time for expiry checks, recipient searches and stocktakes. Actual labor savings and waste avoidance are unverified. Physical-check frequency is unchanged.
国・地域	Country / region
日本	Japan
ドイツ	Germany
イギリス	United Kingdom
アメリカ	United States
その他	Other
選択国とデータの国が異なります。現在の薬名・規格・価格を他国の情報として使用しないでください。	Selected country differs from the dataset country. Do not treat these product names, presentations or prices as local information.
国はデータの利用背景です。現地の採用・承認・移送条件を保証するものではありません。	Country describes the dataset context; it does not verify local adoption, approval or transfer rules.
国を選んでも薬や価格は自動で切り替わりません。	Selecting a country does not automatically replace products or prices.
データの国	Dataset country
価格の通貨	Price currency
国と通貨は入力データの宣言です。価格の換算・現地製品への置換・承認情報の取得は行いません。	Country and currency describe your input data. There is no currency conversion, local product substitution or approval lookup.
採用品目を、更新する。	Keep your formulary up to date.
製品・規格ごとに登録し、採用終了後も残存在庫と履歴を保持します。	Register each product and presentation. Retiring a product preserves remaining stock and history.
採用終了は管理用の印です。在庫・余剰の分析からは除外しません。部署ごとの受入可否は相談時に確認します。	Retired is an administrative flag. Existing stock remains in surplus analysis. Confirm each department’s acceptance during consultation.
既存製品の薬名・規格・過去の仕入単価はここでは変更しません。別規格・別製品は新しいIDで追加してください。在庫・使用実績は「データ読込み」で登録できます。	Existing product identity and historical acquisition costs are retained. Add a new ID for a different product or strength. Import stock and usage through Import data.
模擬データへの採用状態・追加品目はこのブラウザに保存します。	Demo adoption status and added products are saved in this browser.
取込データと採用品目の変更はこのタブ内のみです。	Imported data and formulary edits last only in this tab.
JSONで保存した採用品目の再読込みは未対応です。	Re-importing the exported formulary JSON is not supported yet.
採用品目をJSONで保存	Export formulary as JSON
在庫・使用実績を読み込む	Import stock & usage
状態	Status
変更	Change
採用終了	Retired
採用中	Active
採用に戻す	Reactivate
採用終了にする	Retire product
新しい製品を追加	Add a new product
登録だけでは在庫や使用実績は生成しません。薬名・価格は入力値として扱い、自動検証しません。	Registration does not create stock or usage history. Product names and prices are unverified user input.
包装単位	Pack unit
参考公定価格（任意）	Reference price (optional)
仕入単価（任意）	Acquisition cost (optional)
採用品目に追加	Add to formulary
本	units
瓶	vial
管	ampoule
筒	syringe
袋	bag
キット	kit
保存済みデータの読込み、またはブラウザ保存に問題があります。現在の内容は初期状態から開始しています。	Saved data could not be read or browser storage is unavailable. This view has started from the initial state.
このブラウザの模擬操作履歴を消し、初期状態に戻します。続けますか？	Reset simulated actions in this browser? Export the history first if needed.
取込データとこのタブの操作を閉じ、模擬データへ戻ります。必要なら先に履歴を保存してください。	Discard imported data and actions in this tab and restore the demo? Export your history first if needed.
採用状態を更新しました。在庫と履歴は保持しています。	Adoption status updated. Stock and history are preserved.
製品を追加しました。在庫・使用実績は別途登録してください。	Product added. Register stock and usage separately.
ID・名称・規格・単位・価格を確認してください。	Check the ID, name, presentation, unit and prices.
この薬IDは登録済みです。別のIDにしてください。	This product ID already exists. Choose a different ID.
採用品目を保存できません。このタブ内だけで保持します。	Could not save the formulary. Changes last only in this tab.
製品が見つかりません。	Product not found.
引取依頼を記録しました。次は受入を確認してください。	Request recorded. Confirm acceptance next.
状態と数量を更新しました。	Status and quantities updated.
取消し、確保済み数量を解除しました。	Cancelled and released reserved stock.
受領後の模擬患者使用を記録しました。	Simulated patient use recorded.
現在のデータの模擬操作を初期化しました。	Simulated actions have been reset.
期限設定を更新し、再計算しました。	Deadline settings updated and recalculated.
目標は1〜12か月前、使用終了は0以上・目標より小さい整数にしてください。	Set a target of 1–12 months and an internal use cutoff of zero or more months, lower than the target.
先に操作履歴を保存し、相談・移動画面で操作を初期化してください。	Export your history, then reset actions on Requests & transfers first.
確認中…	Checking…
在庫CSVを選択してください。	Select a stock CSV.
CSVは2MB以内にしてください。	CSV files must be no larger than 2 MB.
UTF-8のCSVとして保存し直してください。	Save the file as UTF-8 CSV and try again.
先にCSVを確認してください。	Preview the CSV first.
CSVを反映しました。このタブ内だけで保持します。	CSV applied. Data lasts only in this tab.
模擬データに戻しました。	Demo data restored.
ファイルまたは基準日が変わりました。再度確認してください。	The file, date or source settings changed. Preview again.
在庫が不足しています。台帳を確認してください。	Insufficient stock. Check the ledger.
受領数量を超える使用です。	Use exceeds the received quantity.
最新の提案可能数量を確認してください。	Check the latest available suggested quantity.
この組合せには進行中の相談があります。	An active request already exists for this source and destination.
相談が見つかりません。	Request not found.
院内使用終了日を過ぎているため移動を進められません。	The internal use deadline has passed; this transfer cannot proceed.
他の受入で在庫または需要が変わりました。取消して再相談してください。	Stock or demand changed after another acceptance. Cancel and create a new request.
確保できる在庫が不足しています。	Insufficient available stock to reserve.
これ以上進められません。	This request cannot advance further.
取消できるのは移動前だけです。	Cancellation is only possible before dispatch.
受領後の未使用数量以内で入力してください。	Enter a quantity no greater than the unused received stock.
受入・確保	Accepted & reserved
移動開始	Dispatched
取消・確保解除	Cancelled & released
模擬患者使用	Simulated patient use`;
const dictionary=Object.fromEntries(pairs.split('\n').map(x=>x.split('\t')));
Object.assign(dictionary,{'メイン':'Main navigation','呼吸器内科外来':'Respiratory outpatient','消化器内科外来':'Gastroenterology outpatient','乳腺外来':'Breast outpatient','救急外来':'Emergency department','内視鏡室':'Endoscopy','手術室':'Operating theatre','放射線室':'Radiology','耳鼻科外来':'ENT outpatient','脳外科外来':'Neurosurgery outpatient','整形外科外来':'Orthopaedics outpatient','心臓血管外来':'Cardiovascular outpatient','心カテ室':'Cardiac catheterization','婦人科外来':'Gynaecology outpatient','ケモ室':'Chemotherapy unit','内科外来':'Internal medicine outpatient','眼科外来':'Ophthalmology outpatient','泌尿器科外来':'Urology outpatient','皮膚科外来':'Dermatology outpatient','7東病棟':'Ward 7 East','7西病棟':'Ward 7 West','8東病棟':'Ward 8 East','8西病棟':'Ward 8 West','9東病棟':'Ward 9 East','9西病棟':'Ward 9 West','10西病棟':'Ward 10 West','薬剤部':'Pharmacy','模擬卸・東':'Fictional supplier East','模擬卸・西':'Fictional supplier West'});
Object.assign(dictionary,{'CSVの引用符が不正です。':'Invalid CSV quotation marks.','引用符の後のCSV形式が不正です。':'Invalid CSV content after a closing quote.','CSVの引用符が閉じていません。':'An opening CSV quote is not closed.','ヘッダーとデータ行が必要です。':'A header and at least one data row are required.','CSVは20,000行以内にしてください。':'Limit CSV files to 20,000 rows.','列名が重複しています。':'Duplicate column names.','この試作品の在庫CSVは1,000行以内にしてください。':'Limit stock CSV files to 1,000 rows.','この試作品の保管場所は50か所以内にしてください。':'Limit the dataset to 50 locations.','列数が一致しません。':'The column count does not match.','IDは英数字・ハイフン・アンダースコアで64文字以内にしてください。':'IDs must contain 1–64 letters, numbers, hyphens or underscores.','1〜150文字で入力してください。':'Enter 1–150 characters.','0以上の数値で入力してください。':'Enter a non-negative number.','数量は整数にしてください。':'Quantity must be an integer.','月が不正です。':'Invalid month.','YYYY-MM-DD形式の実在する日付が必要です。':'Enter a valid date in YYYY-MM-DD format.','record_idが重複しています。':'Duplicate record_id.','ロットに使用できない記号があります。':'Unsupported character in lot.','unitは本・瓶・管・筒・袋・キットのいずれかです。':'Use one of the supported pack units in the CSV template.','薬価の適用日price_dateが必要です。':'Reference prices require a price_date.','同じ薬IDの名称・規格・単位・薬価が一致しません。':'Name, strength, unit or reference price differs for the same product ID.','同じ保管場所IDの名前が一致しません。':'Names differ for the same location ID.','在庫CSVにない場所ID・薬IDです。0在庫の行を在庫CSVに追加できます。':'Location/product ID not present in stock CSV. Add a zero-stock row if needed.','同じ場所・薬・月の実績が重複しています。':'Duplicate usage for the same location, product and month.','6か月全ての行が必要です。使用ゼロの月は0を明記してください。':'All six monthly rows are required, including explicit zeros.'});
Object.assign(dictionary,{"英語名と包装写真": "English names & packaging photos", "英語名は同じ製品の表示名です。他国の製品への置換ではありません。写真は外観確認の補助で、薬ID・規格・ロット・期限と合わせて確認します。": "English names describe the same product, not a foreign replacement. Photos support visual checks alongside product ID, presentation, lot and expiry.", "編集する製品": "Product to edit", "英語の商品名・一般名": "English product / generic name", "英語表示名を保存": "Save English display name", "追加・取込品目で英語名が未登録の場合は、元の名称と「English name not entered」を表示します。入力した英語名の正確性は自動検証しません。": "Products without an English name keep their source label with “English name not entered”. User-entered names are not automatically verified.", "この製品の英語名・成分の出典": "Source for this product’s English name / ingredient", "包装写真を添付": "Attach packaging photo", "JPEG・PNG・WebP、2MB以内、縦横4096px以内。写真はこのタブ内だけで保持し、サーバー送信・永続保存はしません。再読込みで消え、JSON保存にも含みません。メーカー写真は利用条件を確認したものを使ってください。": "JPEG, PNG or WebP, up to 2 MB and 4096 pixels per side. Photos last only in this tab, without upload or persistent storage. Reload removes them; JSON exports exclude photos. Check reuse terms for manufacturer images.", "写真未登録": "No photo attached", "添付写真を外す": "Remove attached photo", "利用者が添付した包装写真": "User-attached packaging photo", "包装写真・利用者提供": "Packaging photo · User supplied", "英語名を1〜220文字で入力してください。": "Enter an English name of 1–220 characters.", "英語表示名を保存しました。元の薬名と在庫は変更していません。": "English display name saved. Source product identity and stock are unchanged.", "英語表示名を保存できませんでした。": "Could not save the English display name.", "添付写真を外しました。": "Attached photo removed.", "写真は2MB以内にしてください。": "Use a photo of no more than 2 MB.", "JPEG・PNG・WebPの写真を選択してください。": "Choose a JPEG, PNG or WebP photo.", "写真は縦横4096px以内にしてください。": "Use an image no larger than 4096 pixels per side.", "このタブで添付できる写真は20製品までです。": "Photos can be attached to up to 20 products per tab.", "包装写真を添付しました。このタブ内だけで保持します。": "Packaging photo attached for this tab only."});
const sentenceKeys=Object.keys(dictionary).filter(k=>k.length>8).sort((a,b)=>b.length-a.length);
let language='ja';try{if(localStorage.getItem('wardlink-language')==='en')language='en';}catch{}
const patterns=[
[/^対象薬 (\d+)種類$/,(_,n)=>`${n} registered products`],
[/^登録場所 (\d+)か所。登録だけの場所には在庫や使用量を仮定しません。模擬データの配置・使用量は実際の病院の実績ではありません。$/,(_,n)=>`${n} registered locations. Registration alone does not imply stock or usage. Demo placements and usage are fictional.`],
[/^まずは、引取可能な(\d+)ロットを確認しましょう。$/,(_,n)=>`Start with ${n} lots that have recipient suggestions.`],
[/^採用中 (\d+)製品 \/ 登録 (\d+)製品$/,(_,a,b)=>`${a} active / ${b} registered products`],
[/^選択国：(.+)$/,(_,c)=>`Selected country: ${dictionary[c]||c}`],
[/^データの国：(.+) \/ (.+)$/,(_,c,v)=>`Dataset country: ${dictionary[c]||c} / ${v}`],
[/^金額の通貨：(.+)。価格未確認の場合は空欄にしてください。$/,(_,c)=>`Prices in ${c}. Leave blank if unknown.`],
[/^引取先の目標：使用期限の(\d+)か月前 ／ 院内使用終了：(\d+)か月前。いずれも施設用に設定する目安です。$/,(_,a,b)=>`Recipient target: ${a} months before expiry / Internal use cutoff: ${b} months before expiry. These are facility settings.`],
[/^目標は期限の(\d+)か月前、使用終了は(\d+)か月前。月末は月末を維持します。目標日超過は警告、使用終了後は新規移動を止め、廃棄確認対象として表示します。自動廃棄はしません。$/,(_,a,b)=>`Target: ${a} months before expiry; use cutoff: ${b} months before expiry. Month-end stays month-end. Overdue targets trigger a warning. Past-cutoff stock is excluded from new transfers and flagged for review, not automatically disposed.`],
[/^使用実績未登録：(\d+)ロット。需要ゼロや余剰と決めつけず、引取提案の計算対象から除外しています。$/,(_,n)=>`Missing usage history: ${n} lots. These are unassessed and excluded from suggestions, not assumed to have zero demand.`],
[/^院内使用終了 (\S+) まで(\d+)日。引取先の目標は (\S+)。直前6か月の患者使用量 ÷ 6 ÷ 30 × 院内使用終了までの日数で予測します。確定予定との大きい方を総使用見込みとして、期限の早い在庫から割り当てます。$/,(_,a,n,b)=>`${n} days until internal use ends on ${a}. Recipient target: ${b}. Forecast = six-month patient use / 6 / 30 × remaining days. Use the larger of forecast and confirmed plans and allocate stock by earliest deadline.`],
[/^WardLink · 学習用プロトタイプ v(.+)$/,(_,v)=>`WardLink · Teaching prototype v${v}`],
[/^(\d+)場所 \/ (\d+)製品 \/ (.+)$/,(_,a,b,c)=>`${a} locations / ${b} products / ${c==='模擬データ'?'Demo data':'Imported CSV'}`],
[/^提案上限 (\d+)本 \/ 現在の余剰 (\d+)本$/,(_,a,b)=>`Suggested maximum: ${a} units / Current surplus: ${b} units`],
[/^国 (\S+) \/ 通貨 (\S+)$/,(_,a,b)=>`Country ${a} / Currency ${b}`],
[/^在庫 (\d+)行 \/ (\d+)場所 \/ (\d+)薬$/,(_,a,b,c)=>`Stock: ${a} rows / ${b} locations / ${c} products`],
[/^使用実績 (\d+)組 \/ 未評価 (\d+)組 \/ 単価未登録 (\d+)行 \/ 期限切れ (\d+)行$/,(_,a,b,c,d)=>`Usage: ${a} pairs / Unassessed: ${b} / Missing costs: ${c} rows / Expired: ${d} rows`]
];
// Short variable phrases used by cards. Dataset names are left in their source language.
const fragments=[['必須列がありません：','Missing required column: '],['未対応の列です：','Unsupported column: '],['。患者情報を除き、テンプレートの列だけにしてください。','. Remove patient information and use only template columns.'],['在庫CSV ','Stock CSV '],['使用実績CSV ','Usage CSV '],['行目：',' — row: '],['引取先の目標：','Recipient target: '],['院内使用終了：','Internal use deadline: '],['残り','Remaining '],['目標まで','Until target: '],['移動元：','Source: '],['計算在庫 ','Calculated stock '],[' / 確保 ',' / Reserved '],['余剰見込み ','Estimated surplus '],['● 引取提案 ','● Suggested '],['残余 ','Remaining '],['使用見込み ','Estimated use '],[' − 在庫 ',' − Stock '],[' − 入荷 ',' − Incoming '],[' / 使用記録を反映',' / Recorded use included'],['ロット / 未確保分','lots / unreserved'],[' / 入力仕入原価相当額',' / Entered cost equivalent'],[' / 入力仕入原価',' / Entered acquisition cost'],[' / 受領済を含む',' / Includes received'],['模擬使用 ','Simulated use '],[' / 未使用 ',' / Unused '],['入荷記録を引継ぎ：','Receipt provenance: '],['使用期限 ','Expiry '],['期限 ','Expiry '],[' · 判断根拠',' · Decision rationale'],['：PMDA公式情報',': PMDA product information'],['薬価 ','Reference price '],[' · 余剰の薬価換算 ',' · Surplus at reference price '],['適用・CSV入力／未検証',' effective; unverified CSV input'],['適用',' effective'],['（',' ('],['）',')'],[' / 管',' / ampoule'],[' / 瓶',' / vial'],[' / 筒',' / syringe'],[' / 袋',' / bag'],[' / キット',' / kit']];
function translate(s){if(language!=='en')return s;const trimmed=s.trim();if(dictionary[trimmed]!==undefined)return s.replace(trimmed,dictionary[trimmed]);for(const [re,fn] of patterns)if(re.test(trimmed))return s.replace(trimmed,trimmed.replace(re,fn));if(!/[ぁ-龥]/.test(s))return s;let out=s;for(const key of sentenceKeys)out=out.split(key).join(dictionary[key]);for(const [a,b] of fragments)out=out.split(a).join(b);out=out.replace(/(\d+)\s*本/g,'$1 units').replace(/(\d+)日/g,'$1 days').replace(/(\d+)lots/g,'$1 lots').replace(/：/g,': ');return out;}
root.WardLinkLocale={get language(){return language;},translate,setLanguage(value){language=value==='en'?'en':'ja';try{localStorage.setItem('wardlink-language',language);}catch{}if(typeof document!=='undefined')document.documentElement.lang=language;}};
if(typeof module!=='undefined')module.exports=root.WardLinkLocale;
if(typeof document==='undefined')return;
const originals=new WeakMap(),attributes=new WeakMap();
root.localizeUI=function(){document.documentElement.lang=language;if(typeof localizeProductLabels==='function')localizeProductLabels();const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);while(walker.nextNode()){const n=walker.currentNode;if(n.parentElement.closest('script,style,[data-language],[data-source-value]'))continue;let item=originals.get(n);if(!item||n.nodeValue!==item.last)item={original:n.nodeValue};const v=translate(item.original);if(n.nodeValue!==v)n.nodeValue=v;item.last=v;originals.set(n,item);}document.querySelectorAll('[placeholder],[aria-label]').forEach(el=>{let saved=attributes.get(el)||{};for(const key of ['placeholder','aria-label']){if(!el.hasAttribute(key))continue;const old=saved[key];if(!old||el.getAttribute(key)!==old.last)saved[key]={original:el.getAttribute(key)};const v=translate(saved[key].original);if(el.getAttribute(key)!==v)el.setAttribute(key,v);saved[key].last=v;}attributes.set(el,saved);});};
let pending=false;new MutationObserver(()=>{if(pending)return;pending=true;queueMicrotask(()=>{pending=false;root.localizeUI();});}).observe(document.body,{childList:true,subtree:true,characterData:true});
})(typeof window!=='undefined'?window:globalThis);
