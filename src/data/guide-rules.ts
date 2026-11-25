// True to Earth · Sustainability guide rules
// Facts checked on official sources (EUR-Lex, European Commission, Légifrance, French ministry,
// national official journals) on 25 November 2026. Do not edit facts without a new source check.
/* eslint-disable */
// @ts-nocheck

export type Answers = {
  role: 'brand_b2c' | 'brand_b2b' | 'retailer' | 'marketplace';
  base: 'FR' | 'EU' | 'NONEU';
  markets: Set<string>;   // 'FR','DE','NL','ES','IT','BE','SE','DK','OTHER'
  products: Set<string>;  // 'clothing','footwear','home','accessories'
  emp: number;            // index into employee bands (0..6)
  turn: number;           // index into turnover bands (0..5)
  units: 'lt' | 'ge';     // items sold in France per year
  online: boolean; ship: boolean; score: boolean; uff: boolean;
};

export const DEFAULT_ANSWERS: Answers = {role:'brand_b2c',base:'FR',markets:new Set(['FR']),products:new Set(['clothing']),emp:2,turn:2,units:'ge',online:true,ship:false,score:false,uff:false};

// Questions for step 1. 'single' = one choice. Key 'flags' toggles the booleans online/ship/score/uff.
export const QUESTIONS=[
 {k:'role',t:'What kind of company are you?',single:true,o:[['brand_b2c','Brand selling to consumers'],['brand_b2b','Brand selling to businesses only'],['retailer','Retailer of other brands'],['marketplace','Online marketplace']]},
 {k:'base',t:'Where is your company established?',single:true,o:[['FR','France'],['EU','Other EU country'],['NONEU','Outside the EU']]},
 {k:'markets',t:'Where do you sell?',s:'Pick all that apply',o:[['FR','France'],['DE','Germany'],['NL','Netherlands'],['ES','Spain'],['IT','Italy'],['BE','Belgium'],['SE','Sweden'],['DK','Denmark'],['OTHER','Other EU countries']]},
 {k:'products',t:'What do you sell?',s:'Pick all that apply',o:[['clothing','Clothing'],['footwear','Footwear'],['home','Home textiles'],['accessories','Accessories (bags, belts, hats)']]},
 {k:'emp',t:'Employees (whole group)',single:true,o:[[0,'Under 10'],[1,'10 to 49'],[2,'50 to 249'],[3,'250 to 499'],[4,'500 to 1,000'],[5,'1,001 to 5,000'],[6,'Over 5,000']]},
 {k:'turn',t:'Annual net turnover',single:true,o:[[0,'Up to €2M'],[1,'€2M to €10M'],[2,'€10M to €50M'],[3,'€50M to €450M'],[4,'€450M to €1.5bn'],[5,'Over €1.5bn']]},
 {k:'units',t:'Items sold in France per year',s:'Only matters if you sell in France',single:true,o:[['lt','Under 10,000'],['ge','10,000 or more']]},
 {k:'flags',t:'How you work',s:'Pick all that apply',o:[['online','I sell online'],['ship','I ship parcels from outside the EU to EU shoppers'],['score','I display an environmental score'],['uff','Many new styles a year, little repair offer']]}
];

export const GROUPS=[
 ['now','Required now','You must already comply.','#C86542','REQUIRED NOW'],
 ['voluntary','Voluntary','You can choose to do these.','#869176','VOLUNTARY'],
 ['coming','Coming: confirmed','Adopted in law, with a set date.','#DB9B43','CONFIRMED'],
 ['expected','Expected: not confirmed','Planned or proposed. No legal obligation yet.','#B9AFA5','PLANNED'],
 ['notlaw','Not law','Often mentioned, but no obligation.','#8C8A86','NOT LAW']
];
export const THEMES={
 claims:['Claims & labels','speech'],products:['Products & chemicals','drop'],waste:['Waste, packaging & EPR','recycle'],supply:['Supply chain & reporting','chain']};
export const THEME_OF={empco:'claims',crd:'claims',tlr:'claims',fr_claims:'claims',fr_sheet:'claims',fr_origin:'claims',fr_score:'claims',fr_uff:'claims',gcd:'claims',ecolabel:'claims',tlr_rev:'claims',
 gpsr:'products',reach:'products',pfas:'products',dpp:'products',
 ppwr:'waste',espr:'waste',fr_rep:'waste',fr_malus:'waste',fr_destroy:'waste',fr_triman:'waste',nl_upv:'waste',es_destroy:'waste',eu_epr:'waste',nat_epr:'waste',
 customs:'supply',eudr:'supply',flr:'supply',csrd:'supply',csddd:'supply',fr_vig:'supply',fr_beges:'supply',de_lksg:'supply'};


export const CHECKED_ON = '25 November 2026';

/** Plain-language sentence for each deadline, keyed by `${lawId}|${dateLabel}`. Show it bold; show the law name muted below. */
export const DEADLINE_TEXT: Record<string,string> ={
 'reach|PFHxA, other textiles':'PFHxA limits extend to home and other consumer textiles, leather and furs.',
 'flr|Applies from':'Selling or exporting products made with forced labour becomes illegal in the EU.',
 'eu_epr|Schemes running':'Textile EPR schemes must run in every EU country: register and pay fees where you sell.',
 'eu_epr|Micro-enterprises':'EU textile EPR reaches micro-enterprises: register and pay fees where you sell.',
 'espr|Yearly disclosure format':'The official format for publishing how many unsold products you discard starts applying.',
 'espr|Medium companies':'The ban on destroying unsold clothes and shoes reaches medium-sized companies.',
 'ppwr|Labels':'Harmonised sorting labels on packaging (or 24 months after the implementing acts, if later).',
 'ppwr|Empty-space limit':'E-commerce parcels: no more than 50% empty space, and packaging must be minimised.',
 'csddd|Applies from':'Supply chain due diligence duties start.',
 'fr_uff|Ad and influencer ban':'No advertising or influencer promotion for brands classed as ultra fast fashion.',
 'eudr|Large and medium operators':'Deforestation due diligence starts for in-scope products (natural-rubber apparel).',
 'eudr|Micro and small':'Deforestation due diligence starts for micro and small operators.'
};

export type ResolvedLaw = { id:string; name:string; ref:string; status:'now'|'voluntary'|'coming'|'expected'|'notlaw'; theme:string; icon:string; narrow:boolean;
  why:string; what:string; todo:string[]; dates:[string,string][]; extra:string; flag:string; src:[string,string][]; applies:boolean };

export function evaluate(F: Answers): ResolvedLaw[] {

const b2c=()=>F.role!=='brand_b2b';
const sellsEU=()=>F.markets.size>0;
const m=(c)=>F.markets.has(c);
const P=(...a)=>a.some(x=>F.products.has(x));
const large=()=>F.emp>=3||F.turn>=3;           // ESPR: 250+ employees, or turnover over €50M (and balance sheet over €43M)
const medium=()=>!large()&&(F.emp===2||F.turn===2);
const micro=()=>F.emp===0&&F.turn===0;
const EMP=['under 10','10 to 49','50 to 249','250 to 499','500 to 1,000','1,001 to 5,000','over 5,000'];
const TURN=['up to €2M','€2M to €10M','€10M to €50M','€50M to €450M','€450M to €1.5bn','over €1.5bn'];


const ICONS_PLACEHOLDER = null;
const LAWS=[
/* ===== EU · required now ===== */
{id:'empco',ic:'speech',name:'Green claims rules (EmpCo)',ref:'Directive (EU) 2024/825',status:'now',
 when:()=>b2c()&&sellsEU(),
 why:()=>`You sell to consumers in the EU. There is no size exemption.`,
 what:'Bans vague green claims and unreliable sustainability labels in anything you show consumers.',
 todo:['No generic claims such as "eco-friendly", "green" or "biodegradable" unless you can prove recognised excellent environmental performance.','No "climate neutral" or "carbon positive" claims based on offsetting.','Sustainability labels only if based on a certification scheme or set up by a public authority.','Claims about future performance need a public, detailed plan checked by an independent expert.'],
 dates:[['Applies from','27 Sep 2026'],['Covers stock already on shelves','yes']],
 extra:()=>{const s={FR:'France: not yet transposed (bill passed the Senate, not the Assemblée). French AGEC claim rules apply meanwhile.',DE:'Germany: transposed (UWG amendment, BGBl. 2026 I Nr. 43).',NL:'Netherlands: transposed (Stb. 2026, 152).',IT:'Italy: transposed (D.Lgs. 30/2026).',DK:'Denmark: transposed (Lov nr. 558 of 2025).',BE:'Belgium: bill sets 27 Sep 2026; final publication not yet confirmed.',ES:'Spain: not yet transposed (draft law).',SE:'Sweden: not yet transposed (proposed start 1 May 2027).'};const l=[...F.markets].filter(c=>s[c]).map(c=>s[c]);return l.length?'National status: '+l.join(' · '):''},
 src:[['EUR-Lex text','https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32024L0825'],['Commission Q&A (Sept 2026)','https://commission.europa.eu/document/download/3c257883-bb2a-4dd9-a6dc-501d587bb34f_en?filename=Q%26A%20ECGT_Directive_Sept%202026.pdf']]},
{id:'crd',ic:'tag',name:'Legal guarantee notice',ref:'Consumer Rights Directive 2011/83, as amended by 2024/825',status:'now',
 when:()=>b2c()&&sellsEU(),why:()=>'You sell to consumers in the EU.',
 what:'Shoppers must see a standard EU notice about the 2-year legal guarantee.',
 todo:['Show the harmonised legal guarantee notice in shops and online.','If you offer a free durability guarantee over 2 years, use the harmonised label.','Pass on repair information when the producer provides it.'],
 dates:[['Applies from','27 Sep 2026']],
 src:[['EUR-Lex (consolidated)','https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:02011L0083-20260927'],['Commission notice and label','https://commission.europa.eu/publications/harmonised-notice-legal-guarantee-conformity-and-harmonised-label-commercial-guarantee-durability_en']]},
{id:'gpsr',ic:'shield',name:'General product safety (GPSR)',ref:'Regulation (EU) 2023/988',status:'now',
 when:()=>sellsEU(),why:()=>'Clothing and other consumer products placed on the EU market are covered.',
 what:'Every consumer product sold in the EU must be safe and traceable.',
 todo:['Do a risk analysis and keep technical documentation for 10 years.','Mark products with type or batch number and the manufacturer\'s name and addresses.','Online listings must show manufacturer (and EU responsible person) details and warnings.','Non-EU brands: appoint an economic operator established in the EU.'],
 dates:[['Applies since','13 Dec 2024']],
 src:[['EUR-Lex text','https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32023R0988'],['Commission page','https://commission.europa.eu/business-economy-euro/product-safety-and-requirements/product-safety/general-product-safety-regulation_en']]},
{id:'tlr',ic:'tag',name:'Textile fibre labelling',ref:'Regulation (EU) 1007/2011',status:'now',
 when:()=>sellsEU()&&P('clothing','home','accessories'),why:()=>'You sell textile products in the EU.',
 what:'Every textile product must show its fibre composition.',
 todo:['Label fibre composition with the official fibre names, durably and legibly.','Use the official language(s) of each country where you sell to consumers.','Add "Contains non-textile parts of animal origin" where relevant (leather, fur trims).'],
 dates:[['Applies since','8 May 2012']],
 src:[['EUR-Lex text','https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32011R1007'],['Commission page','https://single-market-economy.ec.europa.eu/sectors/textiles-ecosystem/review-regulation-eu-10072011_en']]},
{id:'reach',ic:'drop',name:'Chemicals in textiles (REACH)',ref:'Regulation (EC) 1907/2006, Annex XVII entries 72 and 79',status:'now',
 when:()=>sellsEU(),why:()=>'Clothing, footwear and textiles placed on the EU market.',
 what:'Limits on harmful chemicals, including PFHxA (a PFAS used for water repellency).',
 todo:['Clothing, footwear and skin-contact textiles must meet entry 72 limits on CMR substances.','From 10 Oct 2026: no PFHxA above the limits in consumer clothing, accessories and footwear.','From 10 Oct 2027: the same PFHxA limits extend to other consumer textiles, leather and furs.','Ask suppliers for restricted-substance declarations and test reports.'],
 dates:[['Entry 72 since','1 Nov 2020'],['PFHxA, clothing and footwear','10 Oct 2026'],['PFHxA, other textiles','10 Oct 2027']],
 src:[['REACH consolidated text','https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:02006R1907-20260101'],['PFHxA regulation 2024/2462','https://eur-lex.europa.eu/eli/reg/2024/2462/oj'],['ECHA restricted list','https://echa.europa.eu/substances-restricted-under-reach']]},
{id:'ppwr',ic:'hanger',name:'Packaging rules (PPWR)',ref:'Regulation (EU) 2025/40',status:'now',
 when:()=>sellsEU(),why:()=>'You place packaged products on the EU market, including hangers sold with clothes and parcels.',
 what:'EU-wide rules for all packaging, phasing in from 2026 to 2040.',
 todo:['Hangers sold with a garment now count as packaging.','Harmonised sorting labels from 12 Aug 2028 (or 24 months after the implementing acts, if later).','From 1 Jan 2030: minimise packaging; e-commerce parcels no more than 50% empty space.'],
 dates:[['Applies since','12 Aug 2026'],['Labels','12 Aug 2028'],['Empty-space limit','1 Jan 2030']],
 src:[['EUR-Lex text','https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32025R0040'],['Commission page','https://environment.ec.europa.eu/topics/waste-and-recycling/packaging-waste_en']]},
{id:'espr',ic:'box',name:'Ban on destroying unsold clothes and shoes',ref:'ESPR, Regulation (EU) 2024/1781, Art. 25',status:()=>large()?'now':'coming',
 when:()=>sellsEU()&&P('clothing','footwear','accessories')&&!(F.emp<=1&&F.turn<=1),
 why:()=>large()?`Large company: ${EMP[F.emp]} employees, turnover ${TURN[F.turn]}.`:'Medium-sized company: the ban reaches you in 2030.',
 what:'Unsold apparel, clothing accessories and footwear may not be destroyed.',
 todo:['Do not destroy unsold clothes, accessories or shoes unless one of the 10 listed derogations applies.','Before destroying for "no takers", offer goods to 3 social economy organisations or publicly online for 8 weeks.','Keep evidence for any derogation for 5 years.','Large companies: publish yearly how many unsold products you discard, and why (format applies from 2 Mar 2027).'],
 dates:()=>large()?[['Large companies','19 Jul 2026'],['Yearly disclosure format','2 Mar 2027']]:[['Medium companies','19 Jul 2030']],
 extra:()=>F.emp<3&&F.turn>=3?'"Large" also means turnover over €50M AND balance sheet over €43M. Check your balance sheet.':'Micro and small companies are exempt.',
 src:[['EUR-Lex text','https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32024R1781'],['Commission news','https://environment.ec.europa.eu/news/new-eu-rules-stop-destruction-unsold-clothes-and-shoes-2026-02-09_en']]},
{id:'customs',ic:'parcel',name:'Duty and fee on low-value parcels',ref:'Council Reg. (EU) 2026/382 · Delegated Reg. (EU) 2026/2152',status:'now',
 when:()=>F.ship&&F.base==='NONEU',why:()=>'You ship parcels from outside the EU to EU shoppers.',
 what:'The €150 customs duty exemption has ended for low-value parcels.',
 todo:['A flat €3 customs duty per item applies (temporary, until 1 Jul 2028).','An EU handling fee of €2 per item applies from 1 Nov 2026.'],
 dates:[['€3 duty','1 Jul 2026'],['€2 handling fee','1 Nov 2026']],
 src:[['Reg. 2026/382','https://eur-lex.europa.eu/eli/reg/2026/382/oj/eng'],['Handling fee 2026/2152','https://eur-lex.europa.eu/eli/reg_del/2026/2152/oj/eng'],['Commission customs reform','https://taxation-customs.ec.europa.eu/customs/eu-customs-reform_en']]},

/* ===== France ===== */
{id:'fr_rep',ic:'recycle',name:'France: textile EPR (Refashion)',ref:'Code de l\'environnement L.541-10-1 11°',status:'now',
 when:()=>m('FR'),why:()=>'You sell clothing, shoes or home linen in France. There is no size threshold.',
 what:'Producers pay for the collection and recycling of the textiles they sell.',
 todo:['Join Refashion and pay eco-contributions, or run a state-approved individual system.','Get your unique identifier (IDU) and show it in your terms of sale and on your website.','Declare quantities placed on the market every year by 31 May.'],
 dates:[['Refashion approval runs to','31 Dec 2028']],
 extra:()=>F.base!=='FR'?'Since loi 2026-602, producers not established in France must appoint an authorised representative in France (L.541-10-9-1).':'',
 src:[['Légifrance','https://www.legifrance.gouv.fr/codes/id/LEGISCTA000023268675'],['Ministry page','https://www.ecologie.gouv.fr/politiques-publiques/produits-textiles-tlc']]},
{id:'fr_malus',ic:'coin',name:'France: durability penalty on eco-contributions',ref:'Arrêté du 24 août 2026 (REP TLC specifications)',status:'now',
 when:()=>m('FR')&&P('clothing'),why:()=>'It applies to every clothing producer through Refashion, not only ultra fast fashion.',
 what:'Garments with a low durability score pay a penalty per item.',
 todo:['Each garment gets a durability score (D), based on range width and repair incentive.','If D is 0.8 or lower, a penalty is added per item: in 2026 to 2027 from €0.50 (socks) to €12 (coat or jacket).','The penalty can be capped at 50% of the pre-tax price, on a reasoned request.'],
 dates:[['Applies since','1 Sep 2026'],['Rising each year to','2030']],
 src:[['Légifrance (arrêté)','https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000054754528'],['Ministry press release','https://www.ecologie.gouv.fr/presse/publication-journal-officiel-larrete-definissant-malus-ciblant-mode-ultra-ephemere-entree']]},
{id:'fr_sheet',ic:'tag',name:'France: environmental product sheet (AGEC art. 13)',ref:'L.541-9-1 · décret 2022-748',status:'now',
 when:()=>m('FR')&&F.turn>=2&&F.units==='ge',why:()=>'Turnover over €10M and 10,000+ items a year in France (both conditions met).',
 what:'A free online sheet per model with key environmental information.',
 todo:['Publish a "Fiche produit relative aux qualités et caractéristiques environnementales" per model.','State the countries of weaving or knitting, dyeing or printing, and making.','Over 50% synthetic fibres: warn that the product releases plastic microfibres when washed.','Give recycled content and hazardous substances above 0.1% by mass.'],
 dates:[['Current threshold since','1 Jan 2025']],
 src:[['Légifrance (décret)','https://www.legifrance.gouv.fr/jorf/article_jo/JORFARTI000045726119'],['Ministry page','https://www.ecologie.gouv.fr/politiques-publiques/encadrement-allegations-environnementales-information-du-consommateur-produits']]},
{id:'fr_claims',ic:'speech',name:'France: banned green words and carbon-neutral ads',ref:'L.541-9-1 · L.229-68',status:'now',
 when:()=>m('FR')&&b2c(),why:()=>'You sell to consumers in France.',
 what:'Some words are banned outright on products and packaging.',
 todo:['Do not use "biodégradable" or "respectueux de l\'environnement" on products or packaging.','Avoid equivalents listed by the ministry, such as écoresponsable, écologique or vert.','"Carbon neutral" ads need a public greenhouse gas report and a reduction plan.'],
 dates:[['Applies since','1 May 2022']],
 src:[['Légifrance','https://www.legifrance.gouv.fr/jorf/article_jo/JORFARTI000045726119'],['Ministry page','https://www.ecologie.gouv.fr/politiques-publiques/lutte-contre-leco-blanchiment-publicites']]},
{id:'fr_destroy',ic:'box',name:'France: ban on destroying unsold goods',ref:'L.541-15-8',status:'now',
 when:()=>m('FR'),why:()=>'Applies to every company selling non-food products in France.',
 what:'Unsold clothing, linen and footwear must be reused, donated or recycled.',
 todo:['Reuse, donate or recycle unsold products; do not landfill or burn them.','Document donations and keep written refusals.','Destruction only under the strict conditions of R.541-323.'],
 dates:[['Textiles since','1 Jan 2022']],
 src:[['Légifrance','https://www.legifrance.gouv.fr/jorf/article_jo/JORFARTI000042753977'],['Economy ministry','https://www.economie.gouv.fr/economie-circulaire-interdiction-destruction-invendus-non-alimentaires']]},
{id:'fr_triman',ic:'recycle',name:'France: Triman and Info-tri sorting logo',ref:'Code de l\'environnement (REP)',status:'now',
 when:()=>m('FR'),why:()=>'You sell clothing, shoes or home linen in France.',
 what:'Products must tell shoppers how to sort them at end of life.',
 todo:['Show Triman and Refashion\'s Info-tri on the product, packaging or accompanying documents.','Use the Info-tri design approved by Refashion.'],
 dates:[['Textiles, per Refashion','1 Feb 2023']],
 flag:'Start date for textiles is confirmed by Refashion only; ministry confirmation pending.',
 src:[['Ministry Info-tri guide','https://www.ecologie.gouv.fr/sites/default/files/documents/17.10.2023-INFO_TRI.pdf']]},
{id:'fr_origin',ic:'flag',name:'France: show where items are made (online)',ref:'Loi 2026-602, L.541-9-1-2',status:'now',
 when:()=>m('FR')&&F.online&&b2c(),why:()=>'You sell textiles online to French shoppers.',
 what:'Places of manufacture must be shown next to the price.',
 todo:['Show each textile product\'s places of manufacture next to the price, in the same font size.'],
 dates:[['Law published','9 Jul 2026']],
 flag:'Exactly who must display it and what "lieux de fabrication" covers are not yet detailed on official pages.',
 src:[['Légifrance (loi 2026-602)','https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000054399113'],['Ministry page','https://www.ecologie.gouv.fr/politiques-publiques/reduire-limpact-environnemental-lindustrie-textile-loi-du-8-juillet-2026']]},
{id:'fr_score',ic:'badge',name:'France: environmental cost score (coût environnemental)',ref:'Décret 2025-957',status:()=>F.score?'now':'voluntary',
 when:()=>m('FR')&&P('clothing'),why:()=>F.score?'You display an environmental score, so the official rules apply.':'Voluntary for clothing. You may choose to display it.',
 what:'An official score for a garment\'s environmental impact, calculated with Ecobalyse.',
 todo:['Displaying it is optional; if you do, use the official method (Ecobalyse).','File the score on the official portal before communicating it.','The label must be at least as large as the price digits.','If you show any other environmental score, you must also show this one.'],
 dates:[['Voluntary since','1 Oct 2025'],['Third parties may publish your score','1 Oct 2026']],
 src:[['Légifrance','https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000052217944'],['Ministry page','https://www.ecologie.gouv.fr/politiques-publiques/laffichage-environnemental-produits-services-hors-alimentaire'],['Official portal','https://affichage-environnemental.ecobalyse.beta.gouv.fr']]},
{id:'fr_uff',ic:'megaphone',name:'France: ultra fast fashion rules',ref:'Loi 2026-602 du 8 juillet 2026',status:'coming',
 when:()=>m('FR')&&F.uff,why:()=>'You said you launch many new styles with little repair offer. You may be classed as ultra fast fashion.',
 what:'Advertising and influencer bans for brands classed as ultra fast fashion.',
 todo:['From 1 Jan 2027: no advertising and no influencer promotion for ultra fast fashion products or brands.','Show messages encouraging reuse and repair on your site (once the decree is published).','Donations no longer qualify for the corporate giving tax reduction.'],
 dates:[['Ad and influencer ban','1 Jan 2027']],
 flag:'The decree setting who counts as "ultra fast fashion" (thresholds) was not found published as of 25 Nov 2026.',
 src:[['Légifrance (loi 2026-602)','https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000054399113'],['Ministry page','https://www.ecologie.gouv.fr/politiques-publiques/reduire-limpact-environnemental-lindustrie-textile-loi-du-8-juillet-2026']]},
{id:'fr_vig',ic:'chain',name:'France: duty of vigilance',ref:'Code de commerce L.225-102-4',status:'now',
 when:()=>F.base==='FR'&&F.emp===6,why:()=>'Applies with at least 5,000 employees in France, or 10,000 worldwide (including subsidiaries).',
 what:'A public plan to prevent human rights and environmental harm in your supply chain.',
 todo:['Draw up, implement and publish a vigilance plan covering subsidiaries, subcontractors and suppliers.','Include risk mapping, assessments, mitigation, an alert mechanism and monitoring.','Report on its implementation in the annual management report.'],
 dates:[['In force since','2017']],
 src:[['Légifrance','https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000043976907'],['Treasury page','https://www.tresor.economie.gouv.fr/Articles/2017/05/09/devoir-de-vigilance-des-societes-meres-et-des-entreprises-donneuses-d-ordre']]},
{id:'fr_beges',ic:'doc',name:'France: greenhouse gas report (BEGES)',ref:'Code de l\'environnement L.229-25',status:'now',
 when:()=>F.base==='FR'&&F.emp>=4,why:()=>'Companies with 500+ employees in mainland France.',
 what:'A carbon footprint and transition plan every 4 years.',
 todo:['Measure direct and indirect emissions every four years.','Adopt a transition plan with reduction targets and actions.','Publish it on ADEME\'s platform bilans-ges.ademe.fr.'],
 dates:[['Frequency','every 4 years']],
 extra:()=>'Companies already reporting under CSRD with France-specific data are exempt (loi 2025-391).',
 src:[['Ministry page','https://www.ecologie.gouv.fr/politiques-publiques/actions-entreprises-collectivites-climat'],['ADEME platform','https://bilans-ges.ademe.fr']]},

/* ===== other countries ===== */
{id:'nl_upv',ic:'recycle',name:'Netherlands: textile EPR (UPV Textiel)',ref:'Stb. 2023, 132',status:'now',
 when:()=>m('NL')&&P('clothing','home'),why:()=>'You place clothing or household linen on the Dutch market.',
 what:'Producers are responsible for collection, reuse and recycling of textiles.',
 todo:['Take part in the Dutch textile EPR scheme for clothing and household linen.','Producers outside the Netherlands must appoint a Dutch representative.','Report yearly before 1 August.'],
 dates:[['In force since','1 Jul 2023']],
 src:[['Official decree','https://zoek.officielebekendmakingen.nl/stb-2023-132.html'],['English version','https://www.government.nl/binaries/government/documenten/decrees/2023/04/14/decree-rules-extended-producer-responsibility-for-textile-products/degree-EPR-for-Textiles-Decree-EN.pdf']]},
{id:'es_destroy',ic:'box',name:'Spain: ban on destroying unsold textiles',ref:'Ley 7/2022, art. 18.2',status:'now',
 when:()=>m('ES'),why:()=>'You sell in Spain.',
 what:'Unsold non-perishable products like textiles may not be destroyed or landfilled.',
 todo:['Send unsold textiles to reuse or donation first; do not destroy or landfill them.'],
 dates:[['In force since','10 Apr 2022']],
 src:[['BOE consolidated text','https://www.boe.es/buscar/act.php?id=BOE-A-2022-5809']]},
{id:'de_lksg',ic:'chain',name:'Germany: supply chain act (LkSG)',ref:'Lieferkettensorgfaltspflichtengesetz',status:'now',
 when:()=>m('DE')&&F.emp>=5,why:()=>'Applies to companies with 1,000+ employees in Germany.',
 what:'Due diligence on human rights and environment in your supply chain.',
 todo:['Run risk analysis and preventive measures in your own operations and direct suppliers.','Set up a complaints procedure.'],
 dates:[['Threshold 1,000 employees since','1 Jan 2024']],
 flag:'A bill to drop the reporting duty had its first reading on 16 Jan 2026; not yet adopted. BAFA stopped reviewing reports from 1 Oct 2025.',
 src:[['BAFA page','https://www.bafa.de/DE/Lieferketten/Ueberblick/ueberblick_node.html'],['Bundestag bill','https://dserver.bundestag.de/btd/21/024/2102474.pdf']]},

/* ===== coming · confirmed ===== */
{id:'eudr',narrow:true,ic:'tree',name:'Deforestation-free products (EUDR)',ref:'Regulation (EU) 2023/1115',status:'coming',
 when:()=>sellsEU()&&P('clothing','accessories'),why:()=>'Only if you sell natural-rubber clothing or gloves (CN ex 4015).',
 what:'Products made from listed commodities must be deforestation-free.',
 todo:['Cattle leather and hides are no longer in scope (removed in Sept 2026).','Natural-rubber apparel (CN ex 4015) remains in scope: due diligence needed.'],
 dates:[['Large and medium operators','30 Dec 2026'],['Micro and small','30 Jun 2027']],
 src:[['EUR-Lex text','https://eur-lex.europa.eu/eli/reg/2023/1115/oj/eng'],['Scope change 2026/2102','https://eur-lex.europa.eu/eli/reg_del/2026/2102/oj/eng'],['Commission page','https://environment.ec.europa.eu/topics/forests/deforestation/regulation-deforestation-free-products_en']]},
{id:'flr',ic:'hands',name:'Ban on products made with forced labour',ref:'Regulation (EU) 2024/3015',status:'coming',
 when:()=>sellsEU(),why:()=>'Applies to every company, of any size, that sells in or exports from the EU.',
 what:'Products made with forced labour may not be sold in or exported from the EU.',
 todo:['Map your supply chain and forced labour risks now.','Use the Commission guidelines (published Sept 2026).','Be ready to show evidence if authorities investigate.'],
 dates:[['Applies from','14 Dec 2027']],
 src:[['EUR-Lex text','https://eur-lex.europa.eu/eli/reg/2024/3015/oj/eng'],['Commission page','https://single-market-economy.ec.europa.eu/single-market/goods/building-blocks/forced-labour-regulation_en']]},
{id:'eu_epr',ic:'recycle',name:'EU-wide textile EPR',ref:'Directive (EU) 2025/1892',status:'coming',
 when:()=>sellsEU(),why:()=>micro()?'You are a micro-enterprise: you get one extra year.':'Every producer selling textiles or footwear in an EU country, including online and non-EU sellers.',
 what:'Every EU country must run a textile producer responsibility scheme.',
 todo:['Register in each EU country where you sell clothing, accessories, home textiles, leather goods or footwear.','Pay fees per item; fees will vary with durability and recyclability.','Sellers established in another country must appoint an authorised representative.'],
 dates:()=>micro()?[['Micro-enterprises','17 Apr 2029']]:[['National laws','17 Jun 2027'],['Schemes running','17 Apr 2028']],
 extra:()=>'Countries may charge more for fast and ultra fast fashion practices (Art. 22c(6)). There is no EU legal definition of fast fashion.',
 src:[['EUR-Lex text','https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32025L1892'],['Commission news','https://environment.ec.europa.eu/news/revised-waste-framework-directive-enters-force-2025-10-16_en']]},
{id:'csrd',ic:'doc',name:'Sustainability reporting (CSRD)',ref:'Directive 2022/2464 as amended by Omnibus I (2026/470)',status:'coming',
 when:()=>(F.base!=='NONEU'&&F.emp>=5&&F.turn>=4)||(F.base==='NONEU'&&F.turn>=4&&sellsEU()),
 why:()=>F.base==='NONEU'?'Non-EU group with over €450M turnover in the EU (and an EU subsidiary or branch over €200M).':'Over 1,000 employees and over €450M turnover.',
 what:'A yearly sustainability report using the European standards (ESRS), with limited assurance.',
 todo:['Report on climate, environment, social and governance topics using the revised ESRS.','Get limited assurance on the report.','EU Taxonomy reporting applies to companies in CSRD scope.'],
 dates:()=>F.base==='NONEU'?[['Non-EU groups from','FY2028']]:[['New scope from','FY2027 (report in 2028)']],
 extra:()=>F.base==='FR'?'France has not yet transposed the new thresholds (deadline 19 Mar 2027). Companies already reporting (wave 1) continue for FY2024 to 2026.':'',
 src:[['EUR-Lex (consolidated)','https://eur-lex.europa.eu/eli/dir/2022/2464/2026-03-18/eng'],['Commission page','https://finance.ec.europa.eu/capital-markets-union-and-financial-markets/company-reporting-and-auditing/company-reporting/corporate-sustainability-reporting_en']]},
{id:'csddd',ic:'chain',name:'Supply chain due diligence (CSDDD)',ref:'Directive 2024/1760 as amended by Omnibus I',status:'coming',
 when:()=>(F.base!=='NONEU'&&F.emp===6&&F.turn===5)||(F.base==='NONEU'&&F.turn===5&&sellsEU()),
 why:()=>F.base==='NONEU'?'Non-EU company with over €1.5bn turnover in the EU.':'Over 5,000 employees and over €1.5bn turnover.',
 what:'Find, prevent and address human rights and environmental harm in your value chain.',
 todo:['Set up risk-based due diligence across your operations and business partners.','Climate transition plan duty was removed by Omnibus I.','Fines are capped at 3% of turnover.'],
 dates:[['National laws','26 Jul 2028'],['Applies from','26 Jul 2029']],
 src:[['EUR-Lex (consolidated)','https://eur-lex.europa.eu/eli/dir/2024/1760/2026-03-18/eng'],['Commission page','https://commission.europa.eu/business-economy-euro/doing-business-eu/sustainability-due-diligence-responsible-business/corporate-sustainability-due-diligence_en']]},

/* ===== expected · not confirmed ===== */
{id:'dpp',ic:'qr',name:'Digital Product Passport for textiles',ref:'ESPR, Regulation (EU) 2024/1781 · textile delegated act not yet adopted',status:'expected',
 when:()=>sellsEU()&&P('clothing','home','accessories'),why:()=>'You sell textiles in the EU. Footwear is not in the first plan.',
 what:'A digital record per product with materials, repair and recycling data.',
 todo:['Confirmed in principle: ESPR (in force since 18 Jul 2024) creates the Digital Product Passport.','Not yet required for textiles: it applies only once the Commission adopts the textile delegated act, which sets the data and the date.','Start collecting fibre composition, origin, repair and recycling data.'],
 dates:[['ESPR in force','18 Jul 2024'],['Textile act planned (Commission)','Q4 2027'],['Obligations, estimate only','around 2029']],
 src:[['ESPR on EUR-Lex','https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32024R1781'],['Working plan COM(2025)187','https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:52025DC0187'],['Commission DPP page','https://single-market-economy.ec.europa.eu/single-market/digital-product-passport/textile-apparel_en']]},
{id:'pfas',ic:'drop',name:'Universal PFAS restriction',ref:'REACH restriction proposal',status:'expected',
 when:()=>sellsEU(),why:()=>'Would cover water-, oil- and stain-repellent finishes.',
 what:'A proposed EU-wide restriction on PFAS "forever chemicals".',
 todo:['Not law yet: the proposal is still being assessed by ECHA\'s scientific committees.','After that, the Commission would draft a restriction and member states would vote on it.'],
 dates:[['Date','not set']],
 flag:'ECHA\'s own PFAS page is out of date; current committee stage is reported by law firms only.',
 src:[['ECHA PFAS page','https://echa.europa.eu/hot-topics/perfluoroalkyl-chemicals-pfas']]},
{id:'tlr_rev',ic:'tag',name:'New textile labelling rules',ref:'Revision of Regulation 1007/2011',status:'expected',
 when:()=>sellsEU()&&P('clothing','home','accessories'),why:()=>'Would change textile labels.',
 what:'A planned revision (digital labels and more). No proposal has been published.',
 todo:['Nothing to do yet; current fibre labelling rules still apply.'],
 dates:[['Status','blocked (Parliament tracker)']],
 src:[['Commission page','https://single-market-economy.ec.europa.eu/sectors/textiles-ecosystem/review-regulation-eu-10072011_en']]},
{id:'nat_epr',ic:'recycle',name:'National textile EPR schemes (in preparation)',ref:'Drafts and plans',status:'expected',
 when:()=>['DE','ES','IT','BE','SE'].some(m),why:()=>'Countries you sell in are preparing their own textile EPR schemes.',
 what:'National schemes that will apply the EU textile EPR rules.',
 todo:()=>{const s={DE:'Germany: ministry key-points paper only (Mar 2026).',ES:'Spain: draft royal decree, not adopted.',IT:'Italy: draft decree, not published.',BE:'Belgium (Flanders): draft framework only.',SE:'Sweden: consultation until 30 Dec 2026.'};return [...F.markets].filter(c=>s[c]).map(c=>s[c])},
 dates:[['EU deadline for all schemes','17 Apr 2028']],
 src:[['Germany key points','https://www.bundesumweltministerium.de/download/eckpunktepapier-zur-einfuehrung-einer-erweiterten-herstellerverantwortung-fuer-textilien'],['Spain consultation','https://www.miteco.gob.es/es/calidad-y-evaluacion-ambiental/participacion-publica/ip-textil-y-calzado.html'],['Sweden','https://www.naturvardsverket.se/vagledning-och-stod/producentansvar/producentansvar-for-textil--kommande-regler/']]},

/* ===== voluntary ===== */
{id:'ecolabel',ic:'leaf',name:'EU Ecolabel for textiles and footwear',ref:'Decisions 2014/350/EU and 2016/1349',status:'voluntary',
 when:()=>sellsEU(),why:()=>'Open to any brand that meets the criteria.',
 what:'The EU\'s official environmental label. It is one of the few ways to make credible general green claims.',
 todo:['Check the criteria for textiles or footwear.','Apply through your national competent body.'],
 dates:[['Criteria valid until','31 Dec 2028']],
 src:[['Extension decision 2026/66','https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32026D0066'],['Commission page','https://environment.ec.europa.eu/topics/circular-economy/eu-ecolabel_en']]},

/* ===== not law ===== */
{id:'gcd',ic:'speech',name:'Green Claims Directive',ref:'Proposal COM(2023) 166',status:'notlaw',
 when:()=>true,why:()=>'Often mentioned, but it creates no obligations.',
 what:'A proposal to require pre-checked proof for green claims.',
 todo:['The Commission listed it for withdrawal (Work Programme 2027, 4 Nov 2026).','Not formally withdrawn in the Official Journal yet. It is not law.','The rules that apply are EmpCo (see above).'],
 dates:[['Listed for withdrawal','4 Nov 2026']],
 src:[['EUR-Lex procedure','https://eur-lex.europa.eu/procedure/EN/2023_85'],['Work Programme 2027','https://commission.europa.eu/publications/2027-commission-work-programme-and-annexes_en']]}
];


  const val=(x)=>typeof x==='function'?x():x;
  return LAWS.map(l=>({ id:l.id, name:l.name, ref:l.ref, status:val(l.status), theme:THEME_OF[l.id], icon:l.ic, narrow:!!l.narrow,
    why:l.why(), what:l.what, todo:val(l.todo), dates:val(l.dates), extra:l.extra?l.extra():'', flag:l.flag||'', src:l.src, applies:!!l.when() }));
}

export const EMPLOYEE_BANDS=['Under 10','10 to 49','50 to 249','250 to 499','500 to 1,000','1,001 to 5,000','Over 5,000'];
export const TURNOVER_BANDS=['Up to €2M','€2M to €10M','€10M to €50M','€50M to €450M','€450M to €1.5bn','Over €1.5bn'];
