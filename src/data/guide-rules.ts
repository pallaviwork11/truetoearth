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
 {k:'units',t:'Items you sell in France per year',showIf:'FR',single:true,o:[['lt','Under 10,000'],['ge','10,000 or more']]},
 {k:'flags',t:'How you sell',s:'Pick all that apply',o:[['online','I sell online'],['ship','I ship parcels from outside the EU to EU shoppers']]},
 {k:'flags',t:'In France, does any of this apply?',s:'Pick any that apply, or leave empty.',showIf:'FR',o:[['score','I show an environmental score on my products'],['uff','My brand may count as ultra fast fashion']],notes:['Environmental score: for example France\'s official "coût environnemental", or any other eco score you show to shoppers.','Ultra fast fashion: launching very many new styles with little or no repair offer. The official definition is not published yet.']}
];

export const GROUPS=[
 ['now','Required now','You must already comply.','#C86542','REQUIRED NOW'],
 ['voluntary','Voluntary','You can choose to do these.','#869176','VOLUNTARY'],
 ['coming','Coming: confirmed','Adopted in law, with a set date.','#DB9B43','CONFIRMED'],
 ['expected','Expected: not confirmed','Planned or proposed. No legal obligation yet.','#B9AFA5','PLANNED'],
 ['notlaw','Not adopted','Proposed but not adopted. Nothing to do.','#8C8A86','NOT ADOPTED']
];
export const THEMES={
 claims:['Claims & labels','speech'],products:['Products & chemicals','drop'],waste:['Waste, packaging & EPR','recycle'],supply:['Supply chain & reporting','chain']};
export const THEME_OF={empco:'claims',crd:'claims',tlr:'claims',fr_claims:'claims',fr_sheet:'claims',fr_origin:'claims',fr_score:'claims',fr_uff:'claims',gcd:'claims',ecolabel:'claims',tlr_rev:'claims',
 gpsr:'products',reach:'products',pfas:'products',dpp:'products',
 ppwr:'waste',espr:'waste',fr_rep:'waste',fr_malus:'waste',fr_destroy:'waste',fr_triman:'waste',nl_upv:'waste',es_destroy:'waste',eu_epr:'waste',nat_epr:'waste',
 customs:'supply',nat_pack:'waste',eudr:'supply',flr:'supply',csrd:'supply',csddd:'supply',fr_vig:'supply',fr_beges:'supply',de_lksg:'supply'};


export const CHECKED_ON = '25 November 2026';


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
 why:()=>`You sell to consumers in the EU. There is no size exemption. It applies through each country's national law.`,
 what:'Bans vague green claims and unreliable sustainability labels in anything you show consumers.',
 todo:['No generic claims such as "eco-friendly", "green" or "biodegradable" unless you can prove recognised excellent environmental performance.','No "climate neutral" or "carbon positive" claims based on offsetting.','Sustainability labels only if based on a certification scheme or set up by a public authority.','No claim about the whole product or business when it is only true for one part.','Do not present legal requirements as a special feature (for example "free of banned chemicals").','Claims about future performance need a public, detailed plan checked by an independent expert.'],
 dates:[['Applies from','27 Sep 2026'],['Covers stock already on shelves','yes']],
 extra:()=>{const s={FR:'France: not yet transposed. The bill was adopted by the Senate and is pending at the Assemblée (ministry, 27 Oct 2026). French AGEC claim rules apply meanwhile.',DE:'Germany: transposed (Third UWG amendment, BGBl. 2026 I Nr. 43).',NL:'Netherlands: transposed (Stb. 2026, 152), applies from 27 Sep 2026.',IT:'Italy: transposed (D.Lgs. 30/2026).',DK:'Denmark: transposed (Lov nr. 558 of 27 May 2025).',BE:'Belgium: transposed (Law of 22 July 2026, Moniteur belge 4 Aug 2026).',ES:'Spain: not yet transposed (draft Sustainable Consumption Law).',SE:'Sweden: not yet transposed (bill proposes 1 May 2027).'};const l=[...F.markets].filter(c=>s[c]).map(c=>s[c]);return l.length?'National status: '+l.join(' · ')+' Where it is not transposed yet, expect enforcement once it is.':''},
 src:[['EUR-Lex text','https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32024L0825'],['Commission Q&A (Sept 2026)','https://commission.europa.eu/document/download/3c257883-bb2a-4dd9-a6dc-501d587bb34f_en?filename=Q%26A%20ECGT_Directive_Sept%202026.pdf']]},
{id:'crd',ic:'tag',name:'Legal guarantee notice',ref:'Consumer Rights Directive 2011/83, as amended by 2024/825',status:'now',
 when:()=>b2c()&&sellsEU(),why:()=>'You sell to consumers in the EU. It applies through each country\'s national law.',
 what:'Shoppers must see a standard EU notice about the 2-year legal guarantee.',
 todo:['Show the harmonised legal guarantee notice prominently, in shops and online.','If the producer offers a free durability guarantee of more than 2 years, show the harmonised label.','Pass on repair information when the producer provides it.'],
 dates:[['Applies from','27 Sep 2026']],
 src:[['EUR-Lex (consolidated)','https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:02011L0083-20260927'],['Implementing Reg. 2025/1960','https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32025R1960']]},
{id:'gpsr',ic:'shield',name:'General product safety (GPSR)',ref:'Regulation (EU) 2023/988',status:'now',
 when:()=>sellsEU(),why:()=>'Clothing and other consumer products placed on the EU market are covered.',
 what:'Every consumer product sold in the EU must be safe and traceable.',
 todo:()=>F.role==='retailer'||F.role==='marketplace'?['Check that products carry the type or batch number and the manufacturer\'s details.','Online listings must show manufacturer (and EU responsible person) details and warnings.','Act on safety alerts and recalls.']:['Do a risk analysis and keep technical documentation for 10 years.','Mark products with type or batch number and the manufacturer\'s name, postal and electronic address.','Online listings must show manufacturer (and EU responsible person) details and warnings.','Non-EU brands: make sure an economic operator established in the EU (importer, authorised representative or fulfilment service provider) is responsible for your products.'],
 dates:[['Applies since','13 Dec 2024']],
 src:[['EUR-Lex text','https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32023R0988'],['Commission page','https://commission.europa.eu/business-economy-euro/product-safety-and-requirements/product-safety/general-product-safety-regulation_en']]},
{id:'tlr',ic:'tag',name:'Textile fibre labelling',ref:'Regulation (EU) 1007/2011',status:'now',
 when:()=>sellsEU()&&P('clothing','home','accessories'),why:()=>'You sell textile products in the EU. Applies to products that are at least 80% textile fibre. Leather goods, footwear and some textile accessories are exempt.',
 what:'Every textile product must show its fibre composition.',
 todo:['Label fibre composition with the official fibre names, durably and legibly.','Use the official language(s) of each country where you sell, unless that country allows otherwise.','Add "Contains non-textile parts of animal origin" where relevant (leather, fur trims).'],
 dates:[['Applies since','8 May 2012']],
 src:[['EUR-Lex text','https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32011R1007']]},
{id:'reach',ic:'drop',name:'Chemicals in textiles (REACH)',ref:'Regulation (EC) 1907/2006, Annex XVII entries 46a, 72 and 79 · Candidate List duties',status:'now',
 when:()=>sellsEU(),why:()=>'Clothing, footwear and textiles placed on the EU market.',
 what:'Limits on harmful chemicals, including PFHxA (a PFAS used for water repellency).',
 todo:()=>['Clothing, accessories, footwear and skin-contact textiles must meet entry 72 limits on CMR substances (since 1 Nov 2020).',...(P('home')?['Home textiles that touch the skin like clothing already fall under entry 72.']:[]),'Washable textiles: no nonylphenol ethoxylates at 0.01% or more (entry 46a, since 3 Feb 2021).','Clothing, accessories and footwear placed on the market from 10 Oct 2026 must not contain PFHxA above 25 ppb (sum of PFHxA and its salts).',...(P('home')?['From 10 Oct 2027: the same PFHxA limits extend to home and other consumer textiles.']:[]),'If an item contains a Candidate List substance above 0.1%: tell your business customers, answer consumers within 45 days, and notify ECHA\'s SCIP database.','Ask suppliers for restricted-substance declarations and test reports.'],
 dates:()=>[['Entry 72 since','1 Nov 2020'],['PFHxA, clothing and footwear','10 Oct 2026'],...(P('home')?[['PFHxA, other textiles','10 Oct 2027']]:[])],
 src:[['Entry 72 (Reg. 2018/1513)','https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32018R1513'],['PFHxA (Reg. 2024/2462)','https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32024R2462'],['Entry 46a (Reg. 2016/26)','https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32016R0026'],['ECHA Candidate List duties','https://echa.europa.eu/candidate-list-obligations']]},
{id:'ppwr',ic:'hanger',name:'Packaging rules (PPWR)',ref:'Regulation (EU) 2025/40',status:'now',
 when:()=>sellsEU(),why:()=>'You place packaged products on the EU market, including hangers sold with clothes and parcels.',
 what:'EU-wide rules for all packaging, phasing in from 2026 to 2040.',
 todo:['Hangers sold with a garment count as packaging (already the case before PPWR).','If you sell directly to consumers in another EU country, you are the packaging producer there: register in that country and appoint an authorised representative.','Harmonised sorting labels from 12 Aug 2028 (or 24 months after the implementing acts, if later).','From 1 Jan 2030 (or later, if the implementing acts come late): e-commerce, transport and grouped packaging no more than 50% empty space. Packaging must also be minimised.'],
 dates:[['Applies since','12 Aug 2026'],['Labels','12 Aug 2028'],['Empty-space limit','1 Jan 2030']],
 src:[['EUR-Lex text','https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32025R0040'],['Naturvårdsverket on selling across borders','https://www.naturvardsverket.se/vagledning-och-stod/producentansvar/eu-forordningen-om-forpackningar-ppwr/mikroforetag/']]},
{id:'espr',ic:'box',name:'Ban on destroying unsold clothes and shoes',ref:'ESPR, Regulation (EU) 2024/1781, Art. 25 · Delegated Reg. (EU) 2026/296',status:()=>large()?'now':'coming',
 when:()=>sellsEU()&&P('clothing','footwear','accessories')&&!(F.emp<=1&&F.turn<=1),
 why:()=>large()?(F.emp<3?'Large company if turnover is over €50M AND balance sheet over €43M (you have fewer than 250 staff).':'Large company: 250 or more staff.'):'Medium-sized company: the ban reaches you in 2030.',
 what:'Unsold clothing, clothing accessories (including hats and leather belts, not bags) and footwear may not be destroyed.',
 todo:['Do not destroy unsold clothes, accessories or shoes unless one of the 10 listed derogations applies.','Before destroying for "no takers", offer goods to at least 3 social economy organisations, or publicly on your own website, for 8 weeks.','Keep evidence for any derogation for 5 years.','Large companies: publish yearly how many unsold products you discard, and why (official format applies from 2 Mar 2027).'],
 dates:()=>large()?[['Large companies','19 Jul 2026'],['Disclosure format applies','2 Mar 2027']]:[['Medium companies','19 Jul 2030']],
 extra:()=>'Micro and small companies are exempt. Under 50 staff with a balance sheet of €10M or less: you are small and exempt.',
 src:[['EUR-Lex text','https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32024R1781'],['Derogations (Reg. 2026/296)','https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32026R0296'],['Disclosure format (Reg. 2026/2)','https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32026R0002']]},
{id:'customs',ic:'parcel',name:'Duty and fee on low-value parcels',ref:'Council Reg. (EU) 2026/382 · Delegated Reg. (EU) 2026/2152',status:'now',
 when:()=>F.ship,why:()=>'You ship parcels from outside the EU to EU shoppers. This applies wherever your company is based.',
 what:'The €150 customs duty exemption has ended for low-value parcels.',
 todo:['Parcels worth €150 or less sent via IOSS or by post: flat €3 customs duty per item (until 1 Jul 2028). Other parcels: normal customs duty.','EU handling fee of €2 per item on distance sales imported into the EU, from 1 Nov 2026.'],
 dates:[['€3 duty','1 Jul 2026'],['€2 handling fee','1 Nov 2026']],
 src:[['Reg. 2026/382','https://eur-lex.europa.eu/eli/reg/2026/382/oj/eng'],['Handling fee 2026/2152','https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32026R2152']]},

/* ===== France ===== */
{id:'fr_rep',ic:'recycle',name:'France: textile EPR (Refashion)',ref:'Code de l\'environnement L.541-10-1 11°',status:'now',
 when:()=>m('FR')&&P('clothing','footwear','home'),why:()=>'You place clothing, shoes or home linen on the French market. Retailers selling their own brand and importers count as producers.',
 what:'Producers pay for the collection and recycling of the textiles they sell.',
 todo:()=>['Join Refashion and pay eco-contributions, or run a state-approved individual system.','Get your unique identifier (IDU) and show it in your terms of sale and on your website.','Declare last year\'s quantities every year, before the date Refashion sets.',...(F.role==='marketplace'?['Marketplaces: keep a register of each seller\'s IDU and quantities, or pay the eco-contribution yourself.']:[])],
 dates:[['Refashion approval runs to','31 Dec 2028']],
 extra:()=>F.base!=='FR'?'Since loi 2026-602, producers not established in France must appoint an authorised representative in France by written mandate (L.541-10-9-1).':'',
 src:[['Service-public: REP duties','https://entreprendre.service-public.gouv.fr/vosdroits/F37937'],['Ministry page','https://www.ecologie.gouv.fr/politiques-publiques/produits-textiles-tlc'],['Refashion approval (arrêté 23 Dec 2022)','https://aida.ineris.fr/reglementation/arrete-231222-portant-agrement-dun-eco-organisme-filiere-a-responsabilite-elargie']]},
{id:'fr_malus',ic:'coin',name:'France: durability penalty on eco-contributions',ref:'Arrêté du 24 août 2026 (REP TLC specifications)',status:'now',
 when:()=>m('FR')&&P('clothing'),why:()=>'It applies to every clothing producer through Refashion, not only ultra fast fashion.',
 what:'Garments with a low durability score pay a penalty per item.',
 todo:['Each garment gets a durability score (D), based on range width and repair incentive.','If D is 0.8 or lower, a penalty is added per item: in 2026 to 2027 from €0.50 (socks) to €12 (coat or jacket).','On your request, the penalty can be capped at 50% of the pre-tax price.','A penalised product cannot also get a bonus.'],
 dates:[['Applies since','1 Sep 2026'],['Rising each year to','2030']],
 src:[['Arrêté (aida.ineris.fr)','https://aida.ineris.fr/reglementation/arrete-240826-modifiant-larrete-23-novembre-2022-portant-cahiers-charges-eco'],['Ministry press release','https://www.ecologie.gouv.fr/presse/publication-journal-officiel-larrete-definissant-malus-ciblant-mode-ultra-ephemere-entree']]},
{id:'fr_sheet',ic:'tag',name:'France: environmental product sheet (AGEC art. 13)',ref:'L.541-9-1 · décret 2022-748',status:'now',
 when:()=>m('FR')&&F.turn>=2&&F.units==='ge'&&P('clothing','footwear','home')&&F.role!=='retailer'&&F.role!=='marketplace',why:()=>'Turnover over €10M and 10,000+ items a year placed on the French market. Applies to brands and importers, not to resellers.',
 what:'A free online sheet per model with key environmental information.',
 todo:()=>['Publish a "Fiche produit relative aux qualités et caractéristiques environnementales" per model, in a machine-readable format.',...(P('clothing','home')?['Textiles: state the countries of weaving or knitting, dyeing or printing, and making.']:[]),...(P('footwear')?['Shoes: state the countries of stitching, assembly and finishing.']:[]),'Over 50% synthetic fibres: warn that the product releases plastic microfibres when washed.','Give recycled content and hazardous substances above 0.1% by mass.'],
 dates:[['Current threshold since','1 Jan 2025']],
 src:[['Décret 2022-748 (aida.ineris.fr)','https://aida.ineris.fr/reglementation/decret-ndeg-2022-748-290422-relatif-a-linformation-consommateur-qualites'],['Ministry FAQ (Nov 2025)','https://www.ecologie.gouv.fr/sites/default/files/documents/FAQ_article_13-I_AGEC_version-novembre_2025_vF_FR.pdf']]},
{id:'fr_claims',ic:'speech',name:'France: banned green words and carbon-neutral ads',ref:'R.541-223 · L.229-68',status:'now',
 when:()=>m('FR')&&b2c(),why:()=>'You sell to consumers in France.',
 what:'Some words are banned outright on products and packaging.',
 todo:['Do not use "biodégradable" or "respectueux de l\'environnement" on products or packaging.','Avoid equivalents listed by the ministry, such as écoresponsable, écologique or vert.','"Carbon neutral" claims need a public emissions report for the product, yearly reduction targets, and details of how leftover emissions are offset.'],
 dates:[['Applies since','1 May 2022']],
 src:[['Ministry page','https://www.ecologie.gouv.fr/politiques-publiques/lutte-contre-leco-blanchiment-publicites'],['Décret 2022-748 (aida.ineris.fr)','https://aida.ineris.fr/reglementation/decret-ndeg-2022-748-290422-relatif-a-linformation-consommateur-qualites']]},
{id:'fr_destroy',ic:'box',name:'France: ban on destroying unsold goods',ref:'L.541-15-8',status:'now',
 when:()=>m('FR')&&F.role!=='marketplace',why:()=>'Applies to producers, importers and distributors of non-food products in France.',
 what:'Unsold clothing, linen and footwear must be reused, donated or recycled.',
 todo:['Reuse, donate or recycle unsold products; do not landfill or burn them.','Keep written refusals of donations.','After 3 refused donations, you may hand these products free of charge to Refashion.','Disposal only when there is no market and no recycling possible (R.541-323).'],
 dates:[['Textiles since','1 Jan 2022']],
 src:[['Décret 2020-1724 (aida.ineris.fr)','https://aida.ineris.fr/reglementation/decret-ndeg-2020-1724-281220-relatif-a-linterdiction-delimination-invendus-non'],['Economy ministry','https://www.economie.gouv.fr/economie-circulaire-interdiction-destruction-invendus-non-alimentaires']]},
{id:'fr_triman',ic:'recycle',name:'France: Triman and Info-tri sorting logo',ref:'L.541-9-3 · décret 2021-835',status:'now',
 when:()=>m('FR')&&P('clothing','footwear','home')&&F.role!=='marketplace',why:()=>'You place clothing, shoes or home linen on the French market.',
 what:'Products must tell shoppers how to sort them at end of life.',
 todo:['Show Triman and Refashion\'s Info-tri on the product, packaging or accompanying documents.','Use the Info-tri design approved by Refashion.','Digital-only marking is allowed only for very small surfaces.'],
 dates:[['Rule','within 12 months of Refashion\'s Info-tri, plus 6 months to sell stock']],
 flag:'No official text gives a textile-specific start date. Refashion gives 1 Feb 2023.',
 src:[['Décret 2021-835 (aida.ineris.fr)','https://aida.ineris.fr/reglementation/decret-ndeg-2021-835-290621-relatif-a-linformation-consommateurs-regle-tri-dechets'],['Ministry Info-tri guide','https://www.ecologie.gouv.fr/sites/default/files/documents/17.10.2023-INFO_TRI.pdf']]},
{id:'fr_origin',ic:'flag',name:'France: show where items are made (online)',ref:'Loi 2026-602, L.541-9-1-2',status:'now',
 when:()=>m('FR')&&F.online&&b2c()&&P('clothing','footwear','home'),why:()=>'You sell clothing, shoes or home linen online to French shoppers.',
 what:'Places of manufacture must be shown next to the price.',
 todo:['Show where each clothing, shoe or home linen item is made, next to the price and in the same font size.'],
 dates:[['Law published','9 Jul 2026']],
 flag:'The law text covers all products of this type sold online and names no decree. Service-public reads it as applying to online platforms selling ultra fast fashion. Who exactly must display it is not settled.',
 src:[['Loi 2026-602 (aida.ineris.fr)','https://aida.ineris.fr/reglementation/loi-ndeg-2026-602-080726-visant-a-reduire-limpact-environnemental-lindustrie-textile'],['Service-public','https://entreprendre.service-public.gouv.fr/actualites/A18986']]},
{id:'fr_score',ic:'badge',name:'France: environmental cost score (coût environnemental)',ref:'Décret 2025-957',status:()=>F.score?'now':'voluntary',
 when:()=>m('FR')&&P('clothing'),why:()=>F.score?'You said you show an environmental score on your products, so the official rules apply.':'Voluntary for clothing. You may choose to display it.',
 what:'An official score for a garment\'s environmental impact, calculated with Ecobalyse.',
 todo:['Displaying it is optional; if you do, use the official method (Ecobalyse).','Put the data on the official portal before any communication about the score.','The label must be at least as large as the price digits, and at least as large as any other environmental score shown.','If you show any other environmental score, you must also show this one.'],
 dates:[['Decree applies since','1 Oct 2025'],['Third parties may publish your score','1 Oct 2026']],
 src:[['Décret 2025-957 (aida.ineris.fr)','https://aida.ineris.fr/reglementation/decret-ndeg-2025-957-060925-relatif-modalites-calcul-communication-cout'],['Ministry page','https://www.ecologie.gouv.fr/politiques-publiques/laffichage-environnemental-produits-services-hors-alimentaire'],['Official portal','https://affichage-environnemental.ecobalyse.beta.gouv.fr']]},
{id:'fr_uff',ic:'megaphone',name:'France: ultra fast fashion rules',ref:'Loi 2026-602 du 8 juillet 2026',status:'coming',
 when:()=>m('FR')&&F.uff,why:()=>'You said your brand may count as ultra fast fashion. The official definition is not published yet, so this is not certain. Sellers established elsewhere in the EU may be exempt.',
 what:'Advertising and influencer bans for brands classed as ultra fast fashion.',
 todo:['From 1 Jan 2027: no advertising and no influencer promotion for ultra fast fashion products or brands.','No use of the word "gratuit" (free) to promote these products.','Online platforms must show messages encouraging reuse and repair (content set by a future decree).','Donations no longer qualify for the corporate giving tax reduction.'],
 dates:[['Ad and influencer ban','1 Jan 2027']],
 flag:'The decree setting who counts as "ultra fast fashion" (thresholds) is not published yet.',
 src:[['Loi 2026-602 (aida.ineris.fr)','https://aida.ineris.fr/reglementation/loi-ndeg-2026-602-080726-visant-a-reduire-limpact-environnemental-lindustrie-textile'],['Ministry page','https://www.ecologie.gouv.fr/politiques-publiques/reduire-limpact-environnemental-lindustrie-textile-loi-du-8-juillet-2026']]},
{id:'fr_vig',ic:'chain',name:'France: duty of vigilance',ref:'Code de commerce L.225-102-4',status:'now',
 when:()=>F.base==='FR'&&F.emp>=5,why:()=>'May apply: French joint-stock company with 5,000+ staff in France, or 10,000+ worldwide, including subsidiaries. Check your headcount.',
 what:'A public plan to prevent human rights and environmental harm in your supply chain.',
 todo:['Draw up, implement and publish a vigilance plan covering subsidiaries, subcontractors and suppliers.','Include risk mapping, assessments, mitigation, an alert mechanism and monitoring.','Report on its implementation in the annual management report.'],
 dates:[['In force since','2017']],
 src:[['Treasury page','https://www.tresor.economie.gouv.fr/Articles/2017/05/09/devoir-de-vigilance-des-societes-meres-et-des-entreprises-donneuses-d-ordre']]},
{id:'fr_beges',ic:'doc',name:'France: greenhouse gas report (BEGES)',ref:'Code de l\'environnement L.229-25',status:'now',
 when:()=>F.base==='FR'&&F.emp>=4,why:()=>'Companies with 500+ employees in mainland France (250+ overseas).',
 what:'A carbon footprint and transition plan every 4 years.',
 todo:['Measure direct and indirect emissions every four years.','Adopt a transition plan with reduction targets and actions.','Publish it on ADEME\'s platform bilans-ges.ademe.fr.'],
 dates:[['Frequency','every 4 years']],
 extra:()=>'You may be exempt if your CSRD report already covers BEGES requirements, including French activities.',
 src:[['Ministry page','https://www.ecologie.gouv.fr/politiques-publiques/actions-entreprises-collectivites-climat'],['ADEME platform','https://bilans-ges.ademe.fr']]},

/* ===== other countries ===== */
{id:'nl_upv',ic:'recycle',name:'Netherlands: textile EPR (UPV Textiel)',ref:'Stb. 2023, 132',status:'now',
 when:()=>m('NL')&&P('clothing','home'),why:()=>'You place clothing or household linen (bed, table, toilet, kitchen) on the Dutch market. Shoes, bags and headwear are not covered.',
 what:'Producers are responsible for collection, reuse and recycling of textiles.',
 todo:['Take part in the Dutch textile EPR scheme, alone or through a producer organisation.','Producers not established in the Netherlands must appoint a Dutch authorised representative.','Report yearly before 1 August.'],
 dates:[['In force since','1 Jul 2023']],
 src:[['Official decree','https://zoek.officielebekendmakingen.nl/stb-2023-132.html'],['English version','https://www.government.nl/binaries/government/documenten/decrees/2023/04/14/decree-rules-extended-producer-responsibility-for-textile-products/degree-EPR-for-Textiles-Decree-EN.pdf'],['Ondernemersplein','https://ondernemersplein.overheid.nl/wetten-en-regels/inzamelen-recyclen-textiel-upv/']]},
{id:'es_destroy',ic:'box',name:'Spain: ban on destroying unsold textiles',ref:'Ley 7/2022, art. 18.2',status:'now',
 when:()=>m('ES'),why:()=>'You sell in Spain. There is no size limit.',
 what:'Unsold non-perishable products like textiles may not be destroyed or landfilled.',
 todo:['Send unsold textiles to reuse channels first, including donation.','If reuse is not possible, send them to preparing for reuse or recycling.'],
 dates:[['In force since','10 Apr 2022']],
 src:[['BOE consolidated text','https://www.boe.es/buscar/act.php?id=BOE-A-2022-5809']]},
{id:'de_lksg',ic:'chain',name:'Germany: supply chain act (LkSG)',ref:'Lieferkettensorgfaltspflichtengesetz',status:'now',
 when:()=>m('DE')&&F.emp>=5,why:()=>'Only if your company has its seat or a branch in Germany and employs 1,000 or more people in Germany. Selling into Germany alone does not trigger it.',
 what:'Due diligence on human rights and environment in your supply chain.',
 todo:['Run risk analysis and preventive measures in your own operations and direct suppliers.','Set up a complaints procedure.'],
 dates:[['Threshold 1,000 employees since','1 Jan 2024']],
 flag:'A bill (21/2474) would delete the reporting duty back to 2023. First reading 16 Jan 2026; not adopted as far as official pages show. BAFA stopped reviewing reports from 1 Oct 2025. The report is still legally due until the bill passes.',
 src:[['BAFA page','https://www.bafa.de/DE/Lieferketten/Ueberblick/ueberblick_node.html'],['BAFA FAQ','https://www.bafa.de/DE/Lieferketten/FAQ/haeufig_gestellte_fragen_node.html'],['Bundestag bill','https://dserver.bundestag.de/btd/21/024/2102474.pdf']]},
{id:'nat_pack',ic:'parcel',name:'National packaging rules in your countries',ref:'National packaging laws',status:'now',
 when:()=>['FR','DE','NL','ES','IT','BE','SE','DK'].some(m)&&F.role!=='brand_b2b',why:()=>'You sell packaged products to consumers in these countries. Each country has its own packaging duties on top of PPWR.',
 what:'Register, report or label packaging in each country where you sell.',
 todo:()=>{const s={FR:'France: household packaging has its own EPR scheme with a separate IDU. Join an approved packaging éco-organisme (Adelphe, Citeo or Léko).',DE:'Germany: register in LUCID before selling packaged goods and join a take-back system for consumer packaging. No German branch: appoint an authorised representative.',NL:'Netherlands: over 50,000 kg of packaging a year: register with Verpact, declare yearly and pay the waste management fee. This also covers foreign online sellers.',ES:'Spain: register in the packaging section of the Product Producers Register and declare yearly before 31 March. Sellers based outside Spain: appoint an authorised representative. Do not mark packaging "respetuoso con el medio ambiente".',IT:'Italy: packaging must carry environmental labelling with sorting information (can be digital, e.g. QR code), since 1 Jan 2023.',BE:'Belgium: over 300 kg of packaging a year on the Belgian market: take-back and reporting duties via Fost Plus (household) or Valipac (commercial), or report to the IVC.',SE:'Sweden: register with Naturvårdsverket, use an approved producer responsibility organisation, and report by 31 March each year.',DK:'Denmark: register and report packaging through a collective scheme (membership is mandatory). This covers foreign sellers selling directly to Danish consumers.'};return [...F.markets].filter(c=>s[c]).map(c=>s[c])},
 dates:[['PPWR-aligned rules since','12 Aug 2026']],
 flag:()=>F.markets.has('BE')?'Belgium: how sellers based abroad count toward the 300 kg threshold is not confirmed.':'',
 src:[['France (service-public)','https://entreprendre.service-public.gouv.fr/vosdroits/F37937'],['Germany (VerpackDG)','https://www.gesetze-im-internet.de/verpackdg/BJNR0CF0B0026.html'],['Netherlands','https://ondernemersplein.overheid.nl/wetten-en-regels/afvalbeheersbijdrage-verpakkingen-betalen/'],['Spain (RD 1055/2022)','https://www.boe.es/buscar/act.php?id=BOE-A-2022-22690'],['Italy (TRIS 2022/0196/I)','https://technical-regulation-information-system.ec.europa.eu/en/notification/18096/message/19582/IT'],['Belgium (IVC)','https://www.ivcie.be/en/obligations/take-back-obligation/'],['Sweden','https://www.naturvardsverket.se/vagledning-och-stod/producentansvar/eu-forordningen-om-forpackningar-ppwr/nya-nationella-bestammelser-till-foljd-av-eu-forordningen-om-forpackningar'],['Denmark','https://producentansvar.dk/en/products-and-responsibility/organising-your-producer-responsibility/']]},

/* ===== coming · confirmed ===== */
{id:'eudr',narrow:true,ic:'tree',name:'Deforestation-free products (EUDR)',ref:'Regulation (EU) 2023/1115',status:'coming',
 when:()=>sellsEU()&&P('clothing','accessories'),why:()=>'Only if you sell new natural-rubber clothing or gloves (CN ex 4015). Used and second-hand items are excluded.',
 what:'Products made from listed commodities must be deforestation-free.',
 todo:['Cattle hides, skins and leather are out of scope (Delegated Reg. 2026/2102, in force 18 Sep 2026).','New natural-rubber apparel and gloves (CN ex 4015) remain in scope: submit a due diligence statement before selling.'],
 dates:[['Large and medium operators','30 Dec 2026'],['Micro and small','30 Jun 2027']],
 src:[['EUR-Lex text','https://eur-lex.europa.eu/eli/reg/2023/1115/oj/eng'],['Scope change 2026/2102','https://eur-lex.europa.eu/eli/reg_del/2026/2102/oj/eng'],['Commission page','https://environment.ec.europa.eu/topics/forests/deforestation/regulation-deforestation-free-products_en']]},
{id:'flr',ic:'hands',name:'Ban on products made with forced labour',ref:'Regulation (EU) 2024/3015',status:'coming',
 when:()=>sellsEU(),why:()=>'Applies to every company, of any size, that sells in or exports from the EU.',
 what:'Products made with forced labour may not be sold in or exported from the EU.',
 todo:['It creates no filing duty. Authorities investigate case by case.','If asked during an investigation, answer within 30 working days.','Commission guidelines: notice C/2026/4637.'],
 dates:[['Applies from','14 Dec 2027']],
 src:[['EUR-Lex text','https://eur-lex.europa.eu/eli/reg/2024/3015/oj/eng'],['Guidelines C/2026/4637','https://eur-lex.europa.eu/eli/C/2026/4637/oj'],['Commission page','https://single-market-economy.ec.europa.eu/single-market/goods/building-blocks/forced-labour-regulation_en']]},
{id:'eu_epr',ic:'recycle',name:'EU-wide textile EPR',ref:'Directive (EU) 2025/1892',status:'coming',
 when:()=>sellsEU()&&P('clothing','footwear','home','accessories'),why:()=>micro()?'You are a micro-enterprise: you get one extra year.':'Every producer selling textiles or footwear in an EU country, including online and non-EU sellers.',
 what:'Every EU country must run a textile producer responsibility scheme.',
 todo:['Register in each EU country where you sell clothing, hats, home linen, leather apparel and accessories (CN 4203) or footwear. Handbags are not listed.','Pay fees per item; fees will vary with durability and recyclability.','Producers established in another EU country must appoint an authorised representative.'],
 dates:()=>micro()?[['Micro-enterprises','17 Apr 2029']]:[['National laws','17 Jun 2027'],['Schemes running','17 Apr 2028']],
 extra:()=>'Countries may charge more for fast and ultra fast fashion practices (Art. 22c(6)). There is no EU legal definition of fast fashion.',
 src:[['EUR-Lex text','https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32025L1892'],['Commission news','https://environment.ec.europa.eu/news/revised-waste-framework-directive-enters-force-2025-10-16_en']]},
{id:'csrd',ic:'doc',name:'Sustainability reporting (CSRD)',ref:'Directive 2022/2464 as amended by Directive (EU) 2026/470',status:'coming',
 when:()=>(F.base!=='NONEU'&&F.emp>=5&&F.turn>=4)||(F.base==='NONEU'&&F.turn>=4&&sellsEU()),
 why:()=>F.base==='NONEU'?'Non-EU group with over €450M turnover in the EU for two years, and an EU subsidiary or branch over €200M.':'Over 1,000 employees and over €450M turnover.',
 what:'A yearly sustainability report in the management report, using the European standards (ESRS), with limited assurance.',
 todo:['Report on climate, environment, social and governance topics using the ESRS.','Get limited assurance on the report.'],
 dates:()=>F.base==='NONEU'?[['Non-EU groups from','FY2028']]:[['New scope from','FY2027 (report in 2028)'],['National laws by','19 Mar 2027']],
 src:[['Directive 2026/470','https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32026L0470'],['Commission page','https://finance.ec.europa.eu/capital-markets-union-and-financial-markets/company-reporting-and-auditing/company-reporting/corporate-sustainability-reporting_en']]},
{id:'csddd',ic:'chain',name:'Supply chain due diligence (CSDDD)',ref:'Directive 2024/1760 as amended by Directive (EU) 2026/470',status:'coming',
 when:()=>(F.base!=='NONEU'&&F.emp===6&&F.turn===5)||(F.base==='NONEU'&&F.turn===5&&sellsEU()),
 why:()=>F.base==='NONEU'?'Non-EU company with over €1.5bn turnover in the EU.':'Over 5,000 employees and over €1.5bn worldwide turnover.',
 what:'Find, prevent and address human rights and environmental harm in your value chain.',
 todo:['Set up risk-based due diligence across your operations and business partners.','The climate transition plan duty was removed.','Fines are capped at 3% of net worldwide turnover.'],
 dates:[['National laws','26 Jul 2028'],['Applies from','26 Jul 2029']],
 src:[['Directive 2026/470','https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32026L0470'],['Commission page','https://commission.europa.eu/business-economy-euro/doing-business-eu/sustainability-due-diligence-responsible-business/corporate-sustainability-due-diligence_en']]},

/* ===== expected · not confirmed ===== */
{id:'dpp',ic:'qr',name:'Digital Product Passport for textiles',ref:'ESPR, Regulation (EU) 2024/1781 · textile delegated act not yet adopted',status:'expected',
 when:()=>sellsEU()&&P('clothing'),why:()=>'You sell clothing in the EU. Footwear is not in the first plan.',
 what:'A digital record per product with materials, repair and recycling data.',
 todo:['Confirmed in principle: ESPR (in force since 18 Jul 2024) creates the Digital Product Passport.','Not yet required for textiles: it applies only once the Commission adopts the textile delegated act, which sets the data and the date.','Start collecting fibre composition, origin, repair and recycling data.'],
 dates:[['ESPR in force','18 Jul 2024'],['Textile act planned (Commission DPP page)','Q4 2027'],['Obligations','no earlier than 18 months after the act (ESPR Art. 4(4))']],
 src:[['ESPR on EUR-Lex','https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32024R1781'],['Working plan COM(2025)187','https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:52025DC0187'],['Commission DPP page','https://single-market-economy.ec.europa.eu/single-market/digital-product-passport/textile-apparel_en']]},
{id:'pfas',ic:'drop',name:'Universal PFAS restriction',ref:'REACH restriction proposal',status:'expected',
 when:()=>sellsEU(),why:()=>'Would cover water-, oil- and stain-repellent finishes.',
 what:'A proposed EU-wide restriction on PFAS "forever chemicals".',
 todo:['Not law yet. ECHA\'s risk committee (RAC) adopted its opinion in March 2026; the socio-economic committee (SEAC) final opinion was due by end 2026.','Then the Commission drafts a restriction and the REACH Committee votes.'],
 dates:[['Date','not set']],
 src:[['ECHA PFAS page','https://echa.europa.eu/hot-topics/perfluoroalkyl-chemicals-pfas']]},
{id:'tlr_rev',ic:'tag',name:'New textile labelling rules',ref:'Revision of Regulation 1007/2011',status:'expected',
 when:()=>sellsEU()&&P('clothing','home','accessories'),why:()=>'Would change textile labels.',
 what:'A planned revision (digital labels and more). No proposal has been published.',
 todo:['Nothing to do yet; current fibre labelling rules still apply.'],
 dates:[['Status','no proposal yet (planned Q2 2026); Parliament tracker: blocked']],
 src:[['Commission page','https://single-market-economy.ec.europa.eu/sectors/textiles-ecosystem/review-regulation-eu-10072011_en'],['EP Legislative Train','https://www.europarl.europa.eu/legislative-train/package-circular-economy-package/file-textile-labeling-regulation']]},
{id:'nat_epr',ic:'recycle',name:'National textile EPR schemes (in preparation)',ref:'Drafts and plans',status:'expected',
 when:()=>['DE','ES','BE','SE'].some(m)&&P('clothing','footwear','home','accessories'),why:()=>'Countries you sell in are preparing their own textile EPR schemes.',
 what:'National schemes that will apply the EU textile EPR rules.',
 todo:()=>{const s={DE:'Germany: ministry key-points paper only (27 Mar 2026); no draft bill yet.',ES:'Spain: draft royal decree (consulted 2025, sent to the EU in 2026); not adopted.',BE:'Belgium: the three regions are approving a joint framework that allows textile EPR later; no textile scheme yet.',SE:'Sweden: proposals in government consultation until 30 Dec 2026; planned law by June 2027.'};return [...F.markets].filter(c=>s[c]).map(c=>s[c])},
 dates:[['EU deadline for all schemes','17 Apr 2028']],
 src:[['Germany key points','https://www.bundesumweltministerium.de/download/eckpunktepapier-zur-einfuehrung-einer-erweiterten-herstellerverantwortung-fuer-textilien'],['Spain (EU notification 27983)','https://technical-regulation-information-system.ec.europa.eu/es/notification/27983'],['Belgium (Flemish Government)','https://www.vlaanderen.be/Decision/698DC853F853F326EBE20DF0'],['Sweden (government consultation)','https://www.regeringen.se/remisser/2026/09/remiss-av-naturvardsverkets-delredovisning-forslag-till-lagandringar-med-syfte-att-inratta-ett-system-for-utokat-producentansvar-for-textil-enligt-eus-avfallsdirektiv/']]},

/* ===== voluntary ===== */
{id:'ecolabel',ic:'leaf',name:'EU Ecolabel for textiles and footwear',ref:'Decisions 2014/350/EU and 2016/1349',status:'voluntary',
 when:()=>sellsEU(),why:()=>'Open to any brand that meets the criteria.',
 what:'The EU\'s official environmental label.',
 todo:['Check the criteria for textiles or footwear.','Register the product in the EU Ecolabel catalogue (ECAT) and apply to the competent body of the country where it is made (or, if made outside the EU, any EU country where you will sell it).','Pay the application fee (set nationally, with SME discounts).'],
 dates:[['Criteria valid until','31 Dec 2028']],
 src:[['Extension decision 2026/66','https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32026D0066'],['How to apply','https://green-forum.ec.europa.eu/green-business/eu-ecolabel/how-apply_en']]},

/* ===== not law ===== */
{id:'gcd',ic:'speech',name:'Green Claims Directive',ref:'Proposal COM(2023) 166',status:'notlaw',
 when:()=>true,why:()=>'Often mentioned, but it creates no obligations.',
 what:'A proposal to require pre-checked proof for green claims.',
 todo:['The Commission intends to withdraw it (Work Programme 2027, Annex III, 4 Nov 2026).','It is a proposal, not law.','The rules that apply are EmpCo (see above).'],
 dates:[['Listed for withdrawal','4 Nov 2026']],
 src:[['Work Programme 2027','https://commission.europa.eu/publications/2027-commission-work-programme-and-annexes_en']]}
];


  const val=(x)=>typeof x==='function'?x():x;
  return LAWS.map(l=>({ id:l.id, name:l.name, ref:l.ref, status:val(l.status), theme:THEME_OF[l.id], icon:l.ic, narrow:!!l.narrow,
    why:l.why(), what:l.what, todo:val(l.todo), dates:val(l.dates), extra:l.extra?l.extra():'', flag:(typeof l.flag==='function'?l.flag():l.flag)||'', src:l.src, applies:!!l.when() }));
}

export const EMPLOYEE_BANDS=['Under 10','10 to 49','50 to 249','250 to 499','500 to 1,000','1,001 to 5,000','Over 5,000'];
export const TURNOVER_BANDS=['Up to €2M','€2M to €10M','€10M to €50M','€50M to €450M','€450M to €1.5bn','Over €1.5bn'];
