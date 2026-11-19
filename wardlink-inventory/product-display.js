/* Presentation aliases for the SAME Japanese product, never a foreign substitution. */
(function(root){
const entries=[
['ポララミン注5mg','5 mg / 1 mL','Polaramine injection 5 mg','d-Chlorpheniramine maleate','https://www.info.pmda.go.jp/go/interview/2/400186_4419400A1023_2_012_1F.pdf'],
['ソル・コーテフ注射用100mg','100 mg / 瓶（溶解液付）','Solu-Cortef injection 100 mg','Hydrocortisone sodium succinate','https://www.info.pmda.go.jp/downfiles/guide/ph/672212_2452400D1084_3_00G.pdf'],
['ジーラスタ皮下注3.6mg','3.6 mg / 0.36 mL・シリンジ','G-LASTA subcutaneous injection 3.6 mg','Pegfilgrastim','https://www.info.pmda.go.jp/downfiles/ph/GUI/230124_3399410G1020_1_00G.pdf'],
['プリンペラン注射液10mg','10 mg / 2 mL','Primperan injection 10 mg','Metoclopramide hydrochloride','https://www.info.pmda.go.jp/go/interview/4/530169_2399401A1083_4_016_1F.pdf'],
['ブスコパン注20mg','20 mg / 1 mL','Buscopan injection 20 mg','Scopolamine butylbromide','https://www.info.pmda.go.jp/go/interview/2/780069_1242401A1315_2_004_1F.pdf'],
['アセリオ静注液1000mgバッグ','1000 mg / 100 mL','acelio IV bag 1000 mg','Acetaminophen / paracetamol','https://www.info.pmda.go.jp/go/interview/1/470034_1141400A2020_1_003_1F.pdf'],
['ラシックス注20mg','20 mg / 管','Lasix injection 20 mg','Furosemide','https://www.info.pmda.go.jp/go/interview/1/780069_2139401A2137_1_013_1F.pdf'],
['トランサミン注5%','250 mg / 5 mL','Transamin injection 5%','Tranexamic acid','https://www.info.pmda.go.jp/go/interview/2/430574_3327401A1127_2_T11_1F.pdf'],
['メチコバール注射液500μg','500 μg / 1 mL','Methycobal injection 500 micrograms','Mecobalamin','https://www.pmda.go.jp/PmdaSearch/rdDetail/iyaku/3136403A1140_1?user=1'],
['デュピクセント皮下注300mgペン','300 mg / 2 mL・ペン','Dupixent subcutaneous pen 300 mg','Dupilumab','https://www.pmda.go.jp/PmdaSearch/rdDetail/iyaku/4490405G1024_1?user=1']
];
function reference(p,country='JP'){if(country!=='JP')return null;const e=entries.find(e=>e[0]===p.name&&e[1]===p.strength);return e?{brand:e[2],generic:e[3],source:e[4]}:null;}
function english(p,country='JP',custom=''){const r=reference(p,country);return custom||p.englishName||(r?`${r.brand} — ${r.generic}`:'');}
function strength(p,language){return language==='en'?p.strength.replace('瓶（溶解液付）','vial (with diluent)').replace('・シリンジ','; prefilled syringe').replace('・ペン','; pen').replace('管','ampoule'):p.strength;}
function imageMime(b){if(b[0]===0xff&&b[1]===0xd8&&b[2]===0xff)return 'image/jpeg';if(b[0]===137&&b[1]===80&&b[2]===78&&b[3]===71&&b[4]===13&&b[5]===10&&b[6]===26&&b[7]===10)return 'image/png';if(String.fromCharCode(...b.slice(0,4))==='RIFF'&&String.fromCharCode(...b.slice(8,12))==='WEBP')return 'image/webp';return null;}
const api={reference,english,strength,imageMime};root.ProductDisplay=api;if(typeof module!=='undefined')module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
