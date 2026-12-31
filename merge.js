'use strict';
/* One card per test.
   The labs write the same test in many ways ("ASMA", "Anti Smooth muscle Ab (ASMA)", "ASMA ( IF )"), so one test
   was spread over many cards. read(name) reduces a name to what the test measures (sig); cards with the same sig
   become one card. What was put aside - the method, "with titre" - comes back as tag and is printed beside that
   lab's price, so joining hides nothing.

   Never joined, because they measure something else: free and total, IgG / IgM / IgA, type 1 and type 2,
   qualitative and quantitative, antigen and antibody, PCR and serology, activity and antigen, different samples
   (urine, CSF, stool...), stated times (after 2 hours, AM / PM), single tests and panels.
   Only test names are here: no price and no laboratory data. */
const OLMerge = (function(){
  function norm(s){
    return (s || '').normalize('NFKC').replace(/[αΑ]/g, ' alpha ').replace(/[βßΒ]/g, ' beta ').replace(/[γΓ]/g, ' gamma ')
      .replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/ـ/g, '')
      .normalize('NFD').replace(/[\u0300-\u036f\u064B-\u065F]/g, '').toLowerCase()
      .replace(/(\d)[,.](\d)/g, '$1p$2').replace(/[^0-9a-z\u0621-\u064A]+/g, ' ').replace(/\s+/g, ' ').trim();
  }
  const AB = '(?: ab| abs| antibody| antibodies)?';
  /* Thousands of names go through these rules on a phone, so a rule runs only when some word of the name starts
     like one of its spellings. starts() gives those first letters, or null when a spelling begins with something
     optional (then the rule always runs). */
  function starts(src){
    const out = new Set();
    let depth = 0, from = 0;
    for (let i = 0; i <= src.length; i++) {
      const c = src[i];
      if (c === '(') depth++; else if (c === ')') depth--;
      if (i < src.length && !(c === '|' && depth === 0)) continue;
      const m = src.slice(from, i).match(/^([a-z0-9])([a-z0-9])(?![?*{])/);
      if (!m) return null;
      out.add(m[1] + m[2]); from = i + 1;
    }
    return [...out];
  }
  const P = (list) => list.map(([a, to]) => [new RegExp('\\b(?:' + a.replace(/AB/g, AB) + ')\\b', 'g'), ' ' + to + ' ', starts(a)]);
  const heads = s => new Set(s.split(' ').map(w => w.slice(0, 2)));
  /* The rules are tried in their order, but only those whose first letters are in the name: a name looks up its own
     few words in a list made once, instead of asking every rule about them. */
  function index(rules){
    const by = new Map(), any = new Uint8Array(rules.length);
    rules.forEach(([, , first], i) => {
      if (!first) any[i] = 1;
      else first.forEach(f => { if (!by.has(f)) by.set(f, []); by.get(f).push(i); });
    });
    return {by, any};
  }
  function apply(rules, s){
    const {by, any} = rules.index || (rules.index = index(rules));
    const due = any.slice(), seen = new Set();
    const look = () => heads(s).forEach(h => { if (!seen.has(h)) { seen.add(h); (by.get(h) || []).forEach(i => { due[i] = 1; }); } });
    look();
    for (let i = 0; i < rules.length; i++) {
      if (!due[i]) continue;
      const n = s.replace(rules[i][0], rules[i][1]);
      if (n !== s) { s = n.replace(/\s+/g, ' ').trim(); look(); }
    }
    return s;
  }

  /* 1. Things that are put aside and shown as a label beside the price. */
  const ASIDE = P([
    ['elisa|eliza', 'ELISA'], ['i?ifa?t?|by if|indirect immunofluorescence|immunofluorescence|immunoflourescence', 'IFA'],
    ['iha', 'IHA'], ['latex', 'Latex'], ['chemiluminescen(?:t|ce)(?: technology| assay)?|clia|eclia|cmia', 'CLIA'], ['cobas', 'Cobas'],
    ['luminex', 'Luminex'], ['taqman', 'Taqman'], ['real ?time', 'Real-time'], ['nephelometry', 'Nephelometry'],
    ['(?:with |and )?tit(?:re|er)s?', 'Titre'], ['nephelo?metr(?:ic|y)|nephlometr(?:ic|y)', 'Nephelometry'], ['immunoassay', 'Immunoassay'], ['r[ao]ndom|spot(?: sam?ple| smaple)?', 'Random'], ['non fasting', 'Non fasting'], ['fasting', 'Fasting'],
    ['by chromatography|chromatography', 'Chromatography'], ['rast(?! )', 'RAST'],
  ]);
  /* 2. Whole expressions: every way of writing -> one word. Order matters. */
  const PHRASES = P([
    ['(?:in )?(?:24 ?(?:h|hr?s?|hours?))(?: in| collection)? urine|urine(?: in)?(?: collection)? ?24 ?(?:h|hr?s?|hours?)', '24h urine'], ['24 urine', '24h urine'], ['24 ?(?:h|hr?s?|hours?)', '24h'], ['e s r', 'esr'], ['rbcs', 'rbc'], ['avitidy', 'avidity'], ['torth', 'torch'],
    ['(?:free thyroxine? index|free t4 index|f ?t ?i)(?: f ?t ?i| free thyroxine? index)?', 'fti'], ['f psa t psa ratio|(?:free psa|psa free) (?:total psa|psa total|total) ratio|psa ratio', 'psaratio'],
    ['half', 'h0p5'], ['1 1 2 h(?:ours?|rs?)?', 'h1p5'], ['1 2 h(?:ours?|rs?)?', 'h0p5'], ['(\\d+) ?h(?:ours?|rs?)(?! urine)', 'h$1'],
    ['(?:in |total |whole |edta )blood$|(?:in|whole) blood', ' '], ['blood (?=urea|glucose|sugar|ammonia|lactate|alcohol|lead)', ' '],
    ['(psa|t3|t4|bilirubin|testosterone|cortisol|protein s|proteins) (?:total (?:and )?(?:free|direct)|(?:free|direct) (?:and )?total)', '$1 totalplusfree'],
    ['(?:by )?rapid(?: test)?(?! plasma)', 'rapid'], ['valporic', 'valproic'], ['carbamazepine?', 'carbamazepine'], ['anerobic', 'anaerobic'], ['c s', 'culture'], ['lipids', 'lipid'], ['9 (am|pm)', '$1'], ['a m', 'am'], ['p m', 'pm'],
    ['(?:ascitic|asitic|peritoneal)(?: (?:ascitic|peritoneal))?(?: fluid)?|fluid (?:ascitic|peritoneal)', 'ascitic'], ['(pleural|synovial|pericardial|amniotic) fluid|fluid (pleural|synovial|pericardial|amniotic)', '$1$2'], ['cerebro ?spinal(?: fluid)?', 'csf'], ['body fluids?|fluids?', 'fluid'],
    ['blood culture|culture blood', 'bloodculture'], ['salivary', 'saliva'], ['seminal(?: plasma)?', 'semen'], ['treat?ment', 'treatment'], ['atropy', 'atrophy'], ['simplix', 'simplex'],
    // autoimmune
    ['anti ?smooth musclesAB|anti ?smooth muscleAB|smooth muscle (?:ab|abs|antibody|antibodies)|anti ?asma|asma ab', 'asma'],
    ['monoclonal antibody sma actin|monoclonal antibody smooth muscle actin|sma smooth muscle actin', 'monoclonal smoothmuscleactin'],
    ['actin ?ab asma|actinab', 'actinab'],
    ['anti ?mitochondrialAB|anti ?mitochondriaAB|mitochondrialAB|ama ab', 'ama'],
    ['anti ?nuclearAB|anti ?nuclear factor|ana ab|antinuclearAB', 'ana'],
    ['liver kidney microsom(?:e|al|es)AB|anti ?liver kidney microsom(?:e|al)AB|anti ?lkmAB|lkmAB', 'lkm'],
    ['dna anti ?dna(?: ds| d s)?|anti ?dna dna|(?:anti ?)?(?:double strand(?:ed)?|ds) ?dna(?: ds| d s)?AB|anti ?dna (?:ds|d s|double strand(?:ed)?)AB|anti ?dna', 'antidsdna'],
    ['anti ?neutrophil(?:ic)? cytoplasmicAB', 'anca'],
    ['anca (?:p c|c p|p and c)', 'ancapc'], ['anca p|p anca|anca p perinuclear|panca', 'panca'], ['anca c|c anca|canca', 'canca'],
    ['(panca|canca|ancapc)(?: anca| perinuclear| cytoplasmic)+', '$1'], ['anca perinuclear', 'panca'], ['anca cytoplasmic', 'canca'], ['anti ?parietal(?: cells?)?AB|parietal cells?AB|apca|apa', 'parietalcellab'],
    ['anti ?thyroid peroxidaseAB|thyroid peroxidaseAB|anti ?microsomalAB|microsomalAB|anti ?tpoAB|tpoAB|a tpo|tpo ab', 'antitpo'],
    ['anti ?thyroglobulinAB|nti thyroglobulin|thyroglobulin (?:ab|abs|antibody|antibodies)|anti ?tg|a tg|atg', 'antitg'],
    ['(?:(?:anti ?)?tsh receptors?AB|trab)(?: test)?(?: (?:anti ?)?(?:tsh receptors?AB|trab)(?: test)?)*(?: thyroid stimulating ab)?(?: long acting thyroid stimulating ab)?|(?:anti ?)?tsh receptorsAB|thyroid receptorAB|anti ?tsh receptorsAB|thyrotropin receptorAB|trab|thyroid stimulating (?:antibody|antibodies|immunoglobulins?)', 'trab'],
    ['anti ?cardiolipinAB|cardiolipinAB|acla?(?= |$)', 'cardiolipin'],
    ['anti ?phospholipidsAB|anti ?phospholipidAB|phospholipidsAB|phospholipidAB', 'phospholipid'],
    ['(?:anti ?)?beta ?2 ?glyco ?proteins?(?: 1| i)?AB|(?:anti ?)?b2 ?glyco ?proteins?(?: 1| i)?AB|(?:anti ?)?b2gp1?', 'b2gp1'],
    ['(?:anti ?)?(?:cyclic )?citrullinated (?:protein|peptide)AB|(?:anti ?)?ccpAB|acpa', 'ccp'],
    ['(?:anti ?)?(?:human )?tissue trans ?glutaminaseAB|antihuman tissue trans ?glutaminaseAB|(?:anti ?)?ttgAB', 'ttg'],
    ['(?:anti ?)?endomysi(?:al|um)AB', 'endomysial'], ['(?:anti ?)?gliadinAB', 'gliadin'], ['(?:anti ?)?reticulinAB', 'reticulin'],
    ['(?:anti ?)?(?:saccharomyces|sacromyces|sacharomyces)(?: cerevisiae)?AB|asca', 'asca'],
    ['anti ?smithAB|anti ?smAB|smith ab', 'antism'], ['anti ?ss ?a(?: ro)?AB|anti ?roAB|ss ?a ro|ssa ro|anti ?ro ss ?a', 'ssaro'],
    ['anti ?ss ?b(?: la)?AB|anti ?laAB|ss ?b la|ssb la|anti ?la ss ?b', 'ssbla'],
    ['anti ?jo ?1?AB|jo ?1 ab', 'antijo1'], ['anti ?scl ?70AB', 'antiscl70'], ['anti ?centromereAB|centromereAB', 'centromere'],
    ['anti ?histonesAB|anti ?histoneAB', 'antihistone'], ['anti ?u1 ?rnpAB|u1 ?rnpAB', 'antiu1rnp'], ['anti ?rnpAB', 'antirnp'],
    ['anti ?islets? cellsAB|anti ?islets? cellAB|islets? cellsAB|islets? cellAB|ica', 'islet'],
    ['anti ?insulinAB|insulin (?:ab|abs|antibody|antibodies)|iaa', 'antiinsulin'],
    ['(?:anti ?)?(?:glutamic acid decarboxylase|glutamate decarboxylase|gad ?65|gad)AB', 'antigad'],
    ['(?:anti ?)?acetyl ?choline receptorsAB|(?:anti ?)?acetyl ?choline receptorAB|(?:anti ?)?ach ?rAB', 'achrab'],
    ['(?:anti ?)?aquaporin ?4AB|(?:anti ?)?aqp ?4AB|neuromyelitis optica|nmo', 'aqp4'],
    ['(?:anti ?)?glomerular basement membraneAB|(?:anti ?)?gbmAB', 'gbm'], ['(?:anti ?)?myeloperoxidase (?:ab|abs)|anti ?myeloperoxidase|anti ?mpo', 'antimpo'],
    ['anti ?proteinase ?3AB|anti ?pr ?3AB', 'antipr3'],
    ['(?:anti ?)?sperms? ?(?:ab|abs|antibody|antibodies)|anti ?sperms?', 'antisperm'], ['(?:anti ?)?ovar(?:y|ian)AB(?<=ab|abs|antibody|antibodies)|anti ?ovar(?:y|ian)', 'antiovarian'],
    ['anti ?adrenal(?: cortex)?AB', 'antiadrenal'], ['anti ?plateletsAB|anti ?plateletAB|platelets? (?:ab|abs|antibody|antibodies)', 'plateletab'],
    ['anti ?thrombin ?(?:iii|3)|at ?iii|antithrombin', 'antithrombin3'],
    ['rheumatoid factors?|ra factor', 'rf'], ['rose waaler|rw(?= |$)', 'rosewaaler'],
    ['anti ?streptolysin ?o|asot?|aslo', 'aso'], ['anti ?streptococcal dnase b|adnase b|anti ?dnase b', 'antidnaseb'],
    ['c ?reactive protein|crp', 'crp'], ['high(?:ly)? sensitiv(?:e|ity)|hs(?= )', 'highsens'], ['(?:hs|hi)crp', 'highsens crp'],
    ['(?:anti )?thyroid (?:abs?|antibody|antibodies) (antitpo|antitg)|(?:anti )?thyroid (antitpo|antitg)', '$1$2'], ['antitpo antitpo|antitpo peroxidase(?: ab)?|(?:thyroid )?anti peroxidase ab', 'antitpo'],
    // chemistry
    ['sgpt alt|alt sgpt|alt gpt|gpt alt|sgpt|gpt|alt|alanine (?:amino ?transferase|transaminase)', 'alt'],
    ['sgot ast|ast sgot|ast got|got ast|sgot|got|ast|aspartate (?:amino ?transferase|transaminase)', 'ast'],
    ['gamma ?(?:g ?t|glutamyl transferase|glutamyl transpeptidase)|ggtp?|g ?gt', 'ggt'],
    ['alk(?:aline)? ?phosphatase|alk ?phos|alp', 'alp'], ['lactate dehydrogenase|ldh', 'ldh'], ['glutamate dehydrogenase|gldh|gdh', 'gldh'],
    ['creat(?:ine|inine) (?:phospho ?)?kinase|cpk|ck(?= (?:total|mb|$))', 'cpk'], ['cpk mb|ck ?mb|ckmb', 'ckmb'],
    ['blood urea nitrogen|urea nitrogen|bun', 'bun'], ['uric acid|urate', 'uricacid'],
    ['haemoglobin|hemoglobin|hgb', 'hb'], ['(?:glyc(?:os?y)?lated|glycated) ?(?:hb|haemoglobin|hemoglobin)|hb ?a1 ?c|hba1c|a1c', 'hba1c'],
    ['haematocrit|hematocrit|packed cell volume?|pcv|hct', 'hct'],
    ['(?:complete )?blood picture(?: cbc)? including differential count and platelets? count(?: cbc)?', 'cbc'], ['complete blood (?:picture|count)|blood picture including differential count and platelets? count|cbc', 'cbc'],
    ['cbc(?: cbc)*(?: with)? differential(?: count)?', 'cbc'], ['erythrocytes? sedimentation rate|esr', 'esr'], ['retic(?:ulocytic|ulocytes?|s)? ?count|retics|reticulocytes?|rtc', 'retics'],
    ['total cholesterol|cholesterol total|cholest(?:e)?rol', 'cholesterol'], ['triglycerides?|tg(?= |$)', 'tg'],
    ['hdl ?(?:c|cholesterol)|hdl', 'hdl'], ['ldl ?(?:c|cholesterol)|ldl', 'ldl'], ['vldl ?(?:c|cholesterol)|vldl', 'vldl'], ['cholesterol (hdl|ldl)', '$1'],
    ['apo ?lipoprotein|apo(?= [abe]\\d?)', 'apo'], ['lipoprotein (?:a|little a)|lp ?a', 'lpa'],
    ['total protein|protein total|proteins total', 'totalprotein'],
    ['total iron binding capacity|iron binding capacity total|tibc', 'tibc'], ['unsaturated iron binding capacity|uibc', 'uibc'],
    // a salt written by its symbol alone ("K+", "MG")
    ['^k$', 'potassium'], ['^mg$', 'magnesium'], ['^ca$', 'calcium'], ['^cl$', 'chloride'],
    ['iron|fe(?= |$)', 'iron'], ['na ?(?:sodium)|sodium na|sodium|na(?= |$)', 'sodium'], ['potassium k|k potassium|potassium|k(?= (?:in|$))', 'potassium'],
    ['chlorides? cl|chlorides?|cl(?= (?:in|$))', 'chloride'], ['calcium ca|calcium|ca(?= (?:in|total|ionized|$))', 'calcium'],
    ['magnesium mg|mg magnesium|magnesium|mg(?= (?:in|$))', 'magnesium'], ['phosph(?:orus|orous|ates?)|po4', 'phosphorus'],
    ['bi ?carbonate|hco3', 'bicarbonate'], ['ammonia nh3|ammonia', 'ammonia'],
    ['zinc zn|zinc|zn(?= |$)', 'zinc'], ['copper cu|copper|cu(?= |$)', 'copper'], ['lead pb|lead', 'lead'], ['seleni(?:um|un)|selinium|se(?= |$)', 'selenium'],
    ['lithium li|lithium', 'lithium'], ['mercury hg|mercury', 'mercury'], ['cadmium cd|cadmium', 'cadmium'],
    ['ceru ?lo ?plasmin|caeruloplasmin', 'ceruloplasmin'], ['alpha ?1 ?anti ?trypsin|a1 ?anti ?trypsin|a1at|aat', 'a1antitrypsin'],
    ['alpha ?2 ?macro ?globulin', 'a2macroglobulin'], ['beta ?2 ?micro ?globulin|b2 ?micro ?globulin|b2m', 'b2microglobulin'],
    ['micro ?albumin ?uri?ea|micro ?albumin', 'microalbumin'],
    ['adenosine deaminase|ada', 'ada'], ['angiotensin converting enzyme|ace', 'ace'],
    ['glucose 6 phosphate dehydrogenase(?: deficiency)?|g ?6 ?pd', 'g6pd'], ['homocyst(?:e)?ine?', 'homocysteine'],
    ['lactic acid|lactate', 'lactate'], ['pro ?calcitonin|pct', 'procalcitonin'],
    ['n terminal pro ?bnp|nt pro ?bnp|pro ?bnp', 'ntprobnp'], ['brain natriuretic peptide|bnp', 'bnp'],
    ['troponin ?(?:one|1|i)', 'troponini'], ['d ?dimers?', 'ddimer'],
    // hormones
    ['thyroid stimulating hormone|tsh', 'tsh'], ['tri ?iodo ?thyronine|t3', 't3'], ['thyroxine|t4', 't4'],
    ['ft3|f t3|free t3|t3 free', 'freet3'], ['ft4|f t4|free t4|t4 free', 'freet4'], ['total t3|t3 total', 't3'], ['total t4|t4 total', 't4'],
    ['follicle stimulating hormone|follicular stimulating hormone|fsh', 'fsh'], ['luteinizing hormone|leutinizing hormone|lh', 'lh'],
    ['prolactin prl|prl prolactin|prolactin|prl', 'prolactin'], ['progesterone p4|p4|progest(?:e)?rone', 'progesterone'],
    ['(?:estradiol|oestradiol|estrogen) e2|e2 (?:estradiol|oestradiol)|estradiol|oestradiol|e2', 'estradiol'],
    ['(?:estriol|oestriol) unconj(?:ugated)?|(?:unconj(?:ugated)?|free) (?:estriol|oestriol)|ue3|free e3', 'freeestriol'], ['estriol e3|e3 estriol|estriol|oestriol', 'estriol'],
    ['anti ?mullerian hormone|amh', 'amh'], ['sex hormones? binding globulin|shbg', 'shbg'],
    ['di ?hydro ?testosterone|dht', 'dht'], ['dehydro ?epi ?androsterone sul(?:ph|f)ate|dhea ?(?:s|so4|sul(?:ph|f)ate)', 'dheas'], ['dehydro ?epi ?androsterone', 'dhea'],
    ['catecholamines?', 'catecholamines'], ['17 ?(?:oh|hydroxy) ?progesterone|17 ?ohp|17 alpha (?:oh|hydroxy) ?progesterone', '17ohp'],
    ['delta ?4 ?androstenedione|androstenedione|androstendione', 'androstenedione'],
    ['adreno ?cortico ?trop(?:h)?ic hormone|acth', 'acth'], ['anti ?diuretic hormone|adh|vasopressin', 'adh'],
    ['(?:human )?growth hormone|h ?gh|g h(?= |$)|gh', 'gh'], ['(?:insulin(?: like)? growth fact?or ?(?:1|i)|igf ?1|igf i|somatomedin c?)', 'igf1'],
    ['(?:intact )?para ?thyroid hormone|(?:intact )?para ?thormone|i ?pth|intact pth|pth intact|pth', 'pth'],
    ['c ?peptide', 'cpeptide'], ['post ?prandial|p p(?= |$)|pp(?= |$)', 'postprandial'],
    ['(?:total |quantitative )?beta ?h ?cg(?: total| quantitative)?|b ?hcg|hcg beta(?: subunit)?', 'bhcg'], ['free bhcg|bhcg free', 'freebhcg'], ['beta subunit h ?cg|hcg beta subunit', 'bhcg'],
    ['erythro ?poie?tin|epo', 'epo'], ['thyro ?globulin(?! ab)', 'thyroglobulin'],
    // vitamins
    ['vit(?:amin)?', 'vit'], ['1p25 ?(?:oh|di ?hydroxy)?(?: 2)?(?: vit d ?3?)+|vit d ?3? 1p25(?: ?oh)?(?: 2)?', 'vitd125'], ['25 ?(?:oh|hydroxy)(?:l)?(?: ?vit)?(?: d ?3?)?(?: total)?(?: vit d ?3?)?|vit d ?3?(?: total)? 25 ?(?:oh|hydroxy)?(?: d3?)?|vit d ?3?', 'vitd'],
    ['(?:vit b ?12|b12|(?:cyano)?cobalamine?)(?: vit b| (?:cyano)?cobalamine?)*', 'vitb12'], ['vit b ?9|vitb9', 'folate'], ['vit b ?1 thiamine?|thiamine? vit b ?1|vit b ?1|thiamine', 'vitb1'], ['vit b ?6', 'vitb6'], ['vit b ?2', 'vitb2'], ['vit b ?3', 'vitb3'],
    ['folic acid|folate', 'folate'],
    // coagulation
    ['prothrombin time(?: and concentration| concentration| inr)?|prothrombin concentration|pt inr|pt(?= |$)', 'pt'],
    ['(?:activated )?partial thrombo ?plastine? time|a ?ptt|ptt', 'aptt'], ['thrombin time', 'thrombintime'],
    ['factor (?:viii|8)', 'factor8'], ['factor (?:vii|7)', 'factor7'], ['factor (?:ix|9)', 'factor9'], ['factor (?:xiii|13)', 'factor13'], ['factor (?:xii|12)', 'factor12'],
    ['factor (?:xi|11)', 'factor11'], ['factor (?:x|10)', 'factor10'], ['factor (?:v|5)', 'factor5'], ['factor (?:ii|2)', 'factor2'],
    ['von ?willebrand factor|vwf', 'vwf'], ['lupus anti ?coagulants?', 'lupusanticoagulant'], ['fibrin(?:ogen)? degradation products?|fdps?', 'fdp'],
    ['activated protein c ?resistance|apc ?r(?:esistance)?', 'apcr'], ['protein c', 'proteinc'], ['protein s', 'proteins'],
    // tumour markers
    ['alph?f?a ?(?:1 )?(?:feto|foeto) ?protein|a ?fp', 'afp'], ['carcino ?embryonic antigen|cea', 'cea'],
    ['ca ?125', 'ca125'], ['ca ?19 ?(?:p ?)?9|ca19p9', 'ca199'], ['ca ?15 ?(?:p ?)?3|ca15p3', 'ca153'], ['ca ?72 ?(?:p ?)?4|ca72p4', 'ca724'], ['ca ?50', 'ca50'],
    ['prostat(?:e|ic) specific (?:antigen|ag)', 'psa'], ['psa total|total psa', 'psa'], ['psa free|free psa', 'freepsa'], ['prostatic acid phosphatase', 'pap acidphosphatase'],
    ['neuron(?:e)? specific enolase|nse', 'nse'], ['cyfra ?21 ?1', 'cyfra211'],
    // immunology / infection
    ['complement ?(?:component )?(?:c ?)?([1-9])|c([3-5])(?= |$)', 'complementc$1$2'],
    ['ig g', 'igg'], ['ig m', 'igm'], ['ig a(?= |$)', 'iga'], ['ig e', 'ige'], ['immuno ?globulin (?=[gmae](?: |$))', 'ig'], ['ig ([gmae])', 'ig$1'], ['total ig([gmae])|ig([gmae]) total', 'ig$1$2'],
    ['specific antibodies', 'specific'],
    ['hepatitis b surface (?:antigen|ag)|hbs ?(?:ag|antigen)|hbv surface (?:ag|antigen)', 'hbsag'], ['hepatitis b surface (?:antibody|antibodies|ab)|(?:anti ?)?hbs (?:ab|abs|antibody|antibodies)|anti ?hbs|hbsab', 'antihbs'],
    ['hepatitis b e (?:antigen|ag)|hbe ?(?:ag|antigen)', 'hbeag'], ['(?:anti ?)?hbe (?:ab|antibody)|anti ?hbe|hbeab', 'antihbe'],
    ['(?:anti ?)?hbc ?(?:ab)?', 'hbcab'], ['hepatitis c virus|hepatitis c|hcv', 'hcv'], ['hepatitis b virus|hbv', 'hbv'], ['hepatitis a virus|hepatitis a|hav', 'hav'], ['hepatitis e virus|hev', 'hev'], ['hepatitis (?:d|delta)(?: virus)?|hdv', 'hdv'],
    ['h ?pylori|helicobacter pylori|helicobacter', 'hpylori'], ['epstein ?barr(?: virus)?(?: ebv)?|ebv', 'ebv'], ['viral capsid (?:antigen|ag)|vca', 'vca'], ['epstein ?barr nuclear antigen|ebna', 'ebna'],
    ['cytomegalo ?virus(?: cmv)?|cmv', 'cmv'], ['toxoplasm(?:a|osis)(?: gondii)?', 'toxoplasma'], ['rubella(?: virus)?', 'rubella'], ['herpes simplex(?: virus)?|hsv', 'hsv'], ['hsv (?:type )?(?:1 ?(?:and )?2|i ii|1 ii|i and ii)', 'hsv12'], ['hsv (?:type )?(?:ii|2)', 'hsv2'], ['hsv (?:type )?(?:i|1)', 'hsv1'],
    ['varicella(?: zoster)?(?: virus)?|vzv|chicken ?pox', 'vzv'], ['parvo ?virus(?: b ?19| ab b 19)?', 'parvovirusb19'], ['human papill?oma ?virus|hpv', 'hpv'],
    ['treponema pallidum(?: for syphilis)?|for syphilis|syphilis', 'syphilis'], ['rapid plasma rea?gi?a?i?n?', 'rpr'], ['rpr rpr', 'rpr'], ['(vdrl|rpr|tpha)(?: test)? syphilis(?: screen(?:ing)?)?', '$1'], ['treponema pallidum hemagglutination assay|tpha', 'tpha'],
    ['tuberculosis|t b(?= |$)|mycobacterium tuberculosis', 'tb'], ['quantiferon(?: tb)?(?: gold)?(?: plus)?|igra', 'quantiferon'], ['ziehl neels[eo]n|z n(?= |$)|zn stain|acid fast bacilli|afb', 'afb'],
    ['bilharzia(?:l|sis)?|schistosom(?:a|iasis)(?:l)?', 'bilharzia'], ['hydatid(?: cyst| disease)?|echinococc(?:us|osis)', 'hydatid'], ['fasciola(?: hepatica)?', 'fasciola'],
    ['mono ?spot|infectious mononucleosis', 'monospot'],
    ['faecal|fecal', 'stool'], ['occult blood(?: in)?(?: stool)?|stool occult blood|occult blood', 'occultblood stool'],
    // drugs
    ['cyclosporine?(?: a)?|ciclosporin|sandimmune?|neoral', 'cyclosporine'], ['tacrolimus|fk ?506|prograf', 'tacrolimus'], ['sirolimus|rapamune|rapamycin', 'sirolimus'], ['everolimus|certican', 'everolimus'],
    ['valproic acid|valproate|depakine?|depakene', 'valproate'], ['carbamazepine|tegretol', 'carbamazepine'], ['phenytoin|epanutine?|dilantin', 'phenytoin'], ['digoxin|lanoxin', 'digoxin'],
    ['lamotrigine|lamotrigene|lamictal', 'lamotrigine'], ['theo ?phyll?ine?', 'theophylline'], ['levetiracetam|keppra', 'levetiracetam'], ['pheno ?barbit(?:al|one)', 'phenobarbital'],
    ['hpylori ag(?: stool)?|hpylori antigen(?:s)?(?: in)?(?: stool)?', 'hpylori ag stool'], ['(?:stool )?calprotectin(?: in)?(?: stool)?', 'calprotectin'], ['(?:stool )?pancreatic elastase(?: 1)?(?: in)?(?: stool)?', 'pancreaticelastase'],
    ['riba(?: test)?(?: for)? hcv(?: ab)?|hcv riba', 'hcvriba'], ['torch(?: screen(?:ing)?)?', 'torch'], ['homa ?ir(?: index)?', 'homair'], ['(?:h2 postprandial|postprandial h2)', 'postprandial'],
    ['abo blood groups?|blood group(?:ing)? abo|abo group(?:ing)?|abo', 'abo'], ['rh group(?:ing)?', 'rh'],
    ['testosterone total|total testosterone', 'testosterone'], ['calcium total|total calcium', 'calcium'], ['cpk(?: cpk)*(?: total)?|total cpk', 'cpk'],
    ['blood film(?: for)? malaria|malaria(?: blood)? film', 'malariafilm'], ['malariafilm malaria(?: screen)?', 'malariafilm'],
    ['total leuco?cyt(?:e|ic) count(?: tlc)?', 'tlccount'], ['familial mediterranean fever|fmf', 'fmf'],
    ['methyl(?:ene)? ?tetra ?hydro ?folate reductase|methyletetrahydeofolate reductase?|mthfr', 'mthfr'],
    ['gene mutations?|mutations?', 'mutation'], ['factor5 leiden(?: mutation)?', 'factorvleiden'], ['factor2(?: ii)? prothrombin(?: gene)? mutation|factor2 mutation|prothrombin(?: gene)?(?: g20210a)? mutation|prothrombin mutation', 'prothrombin mutation'],
    ['1p25 ?(?:oh|di ?hydroxy)?(?: 2)? ?(?:vit d ?3?|vitd)|(?:vit d ?3?|vitd) 1p25(?: ?oh)?(?: 2)?', 'vitd125'],
    // time and sample wording.
    ['24 ?(?:h|hrs?|hours?)', '24h'], ['urine 24h|24h urine|24h in urine|urine in 24h|in 24h urine', '24h urine'], ['in urine|urinary', 'urine'],
    ['a ?/?c ratio|alb(?:umin)? creat(?:inine)?', 'albumin creatinine'],
    ['(factor\\d+) (?:assay )?(?:in )?(?:plasma )?(?:in )?\\d+(?= |$)', '$1'], ['qual(?:i|it|iti|itative)?|qulitative', 'qualitative'], ['quant(?:i|it|iti|ative|itive|itative)?', 'quantitative'], ['(?:culture (?:and )?sensitivity)', 'culture'],
  ]);
  /* 3. Words that say nothing about which test it is. */
  /* An abbreviation has one meaning per test. The catalogue expanded them blindly: the pathology stain
     "SMA (Actin)" was given the names of spinal muscular atrophy, "CK 7" those of creatine kinase... These names
     are taken off the row when its own name says the abbreviation means something else there. */
  const WRONG = [
    ['SMA', /actin|smooth|\basma\b/], ['CK', /monoclonal|cytokeratin|\bpan\b|\bhmw\b|\bck ?(5|7|8|14|17|18|19|20)\b/],
    ['MCV', /anti ?mcv|vimentin/], ['PT', /plate count|yeast|mould|enumeration/], ['PTH', /prothrombin/], ['TLC', /reducing|chromatograph/],
    ['Hb', /hb l\b|carba|\bhbs? ?ag/], ['LDH', /malaria/], ['TSH', /receptor|trab/], ['FISH', /\bige\b|allerg|\bfood\b|\bcod\b|salmon/],
    ['TG', /triglycerid/], ['FSH', /pylori/], ['RF', /\brflp\b/], ['PCR', /\bcreatinine\b/],
  ];
  function aliases(name, list, table){
    const n = norm(name), drop = new Set();
    WRONG.forEach(([ab, re]) => {
      if (!re.test(n)) return;
      const t = (table || {})[ab] || {};
      [ab, t.en, t.ar].filter(Boolean).forEach(x => drop.add(norm(x)));
      if (ab === 'SMA') ['spinal muscular atrophy', 'ضمور العضلات الشوكي'].forEach(x => drop.add(norm(x)));
    });
    return drop.size ? (list || []).filter(a => !drop.has(norm(a))) : (list || []);
  }
  /* One abbreviation, two everyday meanings: a search shows both, and says which is which. */
  const MEANINGS = {
    tg: ['triglyceride', 'triglycerides', 'thyroglobulin'],
  };
  /* What people say -> the tests it means, in the order they are shown. On the left the everyday words, on the right
     the test as read() writes it ("base"); a star at the end takes every test that has that word. Hamza, "ال", ة / ه
     and ى / ي do not matter. The laboratory can add a line here and to tests/words.test.js. */
  const SAY = [
    // blood
    ['صورة دم|صورة دم كاملة|صورة الدم', 'cbc'],
    ['أنيميا|فقر دم|فقر الدم', 'cbc|ferritin|iron|tibc|vitb12|folate'],
    ['أنيميا الفول|حساسية الفول|تكسير الفول', 'g6pd'],
    ['أنيميا البحر المتوسط|أنيميا البحر الأبيض|أنيميا البحر الأبيض المتوسط|ثلاسيميا', 'electrophoresis hb|thalassemia*'],
    ['أنيميا منجلية|الأنيميا المنجلية', 'sickling|electrophoresis hb'],
    ['مخزون الحديد|مخزن الحديد|حديد مخزون|iron stores|iron store', 'ferritin'],
    ['حديد|حديد الدم|نسبة الحديد', 'iron|tibc|ferritin|uibc'],
    ['تجلط|تجلط الدم|سيولة|سيولة الدم|سيولة وتجلط|وظائف التجلط', 'pt|aptt|fibrinogen|ddimer|bleeding time|clotting time'],
    ['جلطة|جلطات|جلطة الساق|جلطة الرئة', 'ddimer|fibrinogen|pt|aptt'],
    ['فصيلة دم|فصيلة|فصيلة الدم', 'abo|rh'], ['توافق دم|توافق الدم|توافق نقل دم', 'blood cross match transfusion'],
    ['كومبس', 'coombs direct|coomb direct|coombs indirect|coomb indirect'],
    ['صفائح|صفائح الدم', 'count platelet|platelets|cbc'], ['غازات الدم|غازات', 'blood gases|acid base blood gases'],
    ['التهاب|دلالات الالتهاب', 'crp|esr|procalcitonin'], ['سرعة ترسيب|سرعة الترسيب|ترسيب', 'esr'],
    // sugar
    ['سكر|سكر الدم|سكر صائم|سكر عشوائي', 'glucose'], ['سكر فاطر|سكر بعد الأكل|سكر بعد الفطار', 'glucose postprandial'],
    ['سكر تراكمي|التراكمي|تراكمي|مخزون السكر|سكر مخزون', 'hba1c'],
    ['منحنى السكر|منحنى سكر|سكر الحمل|سكر حمل', 'curve glucose*|glucose tolerance*'],
    ['مقاومة الأنسولين|مقاومة أنسولين', 'homair|insulin'],
    // liver, kidney, salts
    ['وظائف كبد|وظائف الكبد', 'function liver|alt|ast|albumin|bilirubin total|bilirubin direct|alp|ggt'],
    ['إنزيمات الكبد|إنزيمات كبد|كبد', 'alt|ast|ggt|alp'], ['كبد دهني|دهون الكبد', 'alt|ast|ggt|tg'],
    ['صفرا|صفراء|الصفرا|نسبة الصفرا', 'bilirubin total|bilirubin direct|bilirubin indirect'], ['مرارة', 'bilirubin total|bilirubin direct|alp|ggt'],
    ['وظائف كلى|وظائف الكلى|كلى', 'function kidney|creatinine|urea|uricacid'],
    ['زلال|زلال الدم', 'albumin|protein urine|24h protein urine'], ['زلال البول|زلال في البول', 'protein urine|24h protein urine|creatinine protein ratio|microalbumin|albumin creatinine ratio'],
    ['نقرس|أملاح|أملاح الدم|حمض البول', 'uricacid'], ['شوارد|شوارد الدم|أملاح ومعادن', 'sodium|potassium|chloride|calcium|magnesium'],
    ['حصوات|حصوة|حصوات الكلى', 'stone|uricacid|calcium|24h calcium urine|24h uricacid urine|24h oxalate urine'],
    ['كالسيوم متأين|كالسيوم نشط|كالسيوم حر', 'calcium ionized'],
    ['مغنسيوم|مغنيسيوم|ماغنسيوم|ماغنيسيوم|مغنيزيوم', 'magnesium|magnesium urine|24h magnesium urine'],
    ['بنكرياس', 'amylase|lipase'], ['عضلات|إنزيمات العضلات', 'cpk|aldolase|ldh'],
    ['عظام|هشاشة|هشاشة العظام', 'calcium|phosphorus|alp|vitd|pth|osteocalcin'],
    // fats and heart
    ['دهون|دهون الدم|دهنيات', 'lipid profile|cholesterol|tg|hdl|ldl'], ['كوليسترول نافع|كوليسترول مفيد', 'hdl'], ['كوليسترول ضار', 'ldl|direct ldl'],
    ['إنزيمات القلب|إنزيمات قلب|قلب|جلطة القلب|ذبحة|ذبحة صدرية', 'troponini|highsens t troponin|ckmb|cpk|myoglobin|ntprobnp'], ['فشل القلب|ضعف عضلة القلب', 'ntprobnp'],
    ['تروبونين|تروبنين|تروبونين آي', 'troponini|highsens troponini|highsens t troponin|hs t troponin|t troponin|troponini*|troponin*'], ['ميوجلوبين', 'myoglobin'], ['فايبرينوجين|فيبرينوجين', 'fibrinogen'],
    ['بروكالسيتونين|بروكالسيتونن', 'procalcitonin'], ['سيرولوبلازمين|سيريلوبلازمين', 'ceruloplasmin'], ['أمونيا', 'ammonia'], ['كومبس مباشر', 'coombs direct|coomb direct'], ['كومبس غير مباشر', 'coombs indirect|coomb indirect'],
    // hormones
    ['استروجين|هرمون استروجين|إيستروجين|استروجن', 'estradiol|estriol|e3 estrogen'], ['هرمون بروجسترون|بروجستيرون|هرمون بروجستيرون', 'progesterone'], ['باراثرمون|باراثورمون', 'pth'], ['كالسيتونين', 'calcitonin|calcitonin thyro'], ['دوبامين', 'dopamine|dopamine urine'],
    ['غدة درقية|الغدة الدرقية|غدة|هرمون الغدة|هرمونات الغدة', 'tsh|freet4|freet3|t4|t3|antitpo|antitg'], ['غدة جار درقية|الغدة الجار درقية|جار درقية', 'pth'],
    ['هرمون الحليب|هرمون اللبن|حليب|لبن', 'prolactin'], ['هرمون الذكورة|تستوستيرون|تستستيرون', 'testosterone|free testosterone'],
    ['هرمون الأنوثة', 'estradiol|progesterone'], ['تبويض|هرمون التبويض|هرمونات التبويض', 'fsh|lh|estradiol|progesterone'],
    ['مخزون المبيض|مخزون التبويض|مخزون البويضات', 'amh'], ['هرمون التوتر|كورتيزون', 'cortisol|am cortisol|cortisol pm'], ['غدة كظرية|الغدة الكظرية', 'cortisol|am cortisol|cortisol pm|acth|aldosterone|dheas'],
    ['حمل رقمي|حمل بالدم|حمل في الدم|حمل دم|هرمون الحمل', 'bhcg'], ['حمل بول|حمل بالبول|حمل في البول', 'pregnancy urine|bhcg'], ['حمل|اختبار حمل', 'bhcg|pregnancy urine'],
    ['حيوانات منوية|حيوان منوي|الحيوانات المنوية|عدد الحيوانات المنوية|سائل منوي|السائل المنوي|خصوبة الرجل|عقم الرجال', 'semen'],
    // infection
    ['إيدز|الإيدز|نقص المناعة|فيروس نقص المناعة|aids', 'ab hiv|hiv*'], ['فيروس سي|فيرس سي|التهاب كبدي سي', 'ab hcv|hcv pcr'], ['فيروس بي|فيرس بي|التهاب كبدي بي', 'hbsag|hbv pcr|antihbs|hbcab'],
    ['فيروس إيه|فيروس أ|فيرس ايه|التهاب كبدي أ', 'hav igm|hav igg'], ['فيروسات الكبد|فيروسات كبد|فيروس كبدي|التهاب كبدي', 'ab hcv|hbsag|hav igm|hev igm'],
    ['تيفود|تيفويد|حمى التيفود|التيفويد', 'widal|culture stool|igg salmonella typhi|igm salmonella typhi'], ['حمى مالطية|الحمى المالطية|مالطية', 'brucella igg|brucella igm|brucella'],
    ['ملاريا', 'malariafilm|ag malaria|ab malaria'], ['بلهارسيا', 'ab bilharzia|ag bilharzia|ag bilharzia urine'], ['ديدان|طفيليات', 'stool'],
    ['درن|سل|الدرن|السل', 'quantiferon|culture tb|ab tb|pcr tb|tb*'], ['زهري', 'vdrl|rpr|tpha'], ['سيلان', 'culture gonorrhea|gonorrhea*'],
    ['جرثومة المعدة|جرثومة معدة|ميكروب المعدة|بكتيريا المعدة', 'ag hpylori stool|breath urea|hpylori igg|hpylori igm|hpylori iga'],
    ['قطط|داء القطط|ميكروب القطط', 'igg toxoplasma|igm toxoplasma'], ['كورونا|كوفيد', 'covid*'], ['حصبة', 'igg measles|igm measles'], ['حصبة ألماني|حصبة ألمانية|الحصبة الألماني', 'igg rubella|igm rubella'],
    ['نكاف|غدة نكافية', 'igg mumps|igm mumps'], ['جديري|جديري مائي|الجديري المائي', 'igg vzv|igm vzv'],
    ['دم خفي|دم في البراز|دم مختفي', 'occultblood stool'],
    ['سيتوميجالو|سيتوميجالوفيروس|سيتوميجالو فيروس', 'cmv igg|cmv igm'], ['روبيلا', 'igg rubella|igm rubella'], ['كلاميديا', 'chlamydia igg trachomatis|chlamydia igm trachomatis|ag chlamydia trachomatis|ag chlamydia'],
    // cultures, by the sample; "مسحة" is read as "مزرعة"
    ['مزارع', 'culture urine|bloodculture|culture stool|culture sputum|culture throat|culture wound|culture semen|culture discharge vaginal'],
    ['مزرعة بول', 'culture urine|culture urine*'], ['مزرعة براز', 'culture stool|culture stools|culture stool*'], ['مزرعة دم', 'bloodculture|aerobic bloodculture|bloodculture manual sensitivity|bloodculture*'],
    ['مزرعة حلق|مزرعة زور', 'culture throat|cutlure sensitivity swab throat|culture pharyngeal|culture throat*'], ['مزرعة لوز|مزرعة لوزتين', 'culture tonsillar|culture throat|culture tonsillar*'], ['مزرعة لسان', 'culture tongue|culture tongue*'],
    ['مزرعة بلغم|مزرعة بصاق', 'culture sputum|culture sputum*'], ['مزرعة صديد|مزرعة خراج', 'culture pus|aerobic culture pus|aerobic anaerobic culture pus|culture pus*'], ['مزرعة جرح|مزرعة جروح', 'culture wound|aerobic culture wound|culture wound*'],
    ['مزرعة سائل منوي|مزرعة مني|مزرعة حيوانات منوية', 'culture semen|culture semen*'], ['مزرعة بروستاتا', 'culture prostatic|culture discharge prostatic|culture prostatic secretion|culture prostatic*'], ['مزرعة مجرى البول', 'culture discharge urethral|culture discharge urethral*'],
    ['مزرعة مهبل|مزرعة مهبلية|مزرعة إفرازات مهبلية', 'culture discharge vaginal|culture vaginal|culture discharge vaginal*'], ['مزرعة عنق رحم|مزرعة عنق الرحم', 'cervical culture discharge|cervical culture|cervical culture discharge*'],
    ['مزرعة أذن|مزرعة ودن', 'culture discharge ear left|culture discharge ear right|culture ear|culture discharge ear left*'], ['مزرعة عين', 'culture eye|conjunctival culture left|conjunctival culture right|culture eye*'], ['مزرعة أنف|مزرعة مناخير', 'culture nasal|culture discharge nasal|culture nasal*'],
    ['مزرعة فطريات', 'culture fungus|culture fungal|culture fungus*'], ['مزرعة درن|مزرعة سل', 'culture tb|culture mgit mycobacterium tb|culture tb*'], ['مزرعة قسطرة', 'catheter culture tip|catheter central culture venous|catheter culture tip*'],
    ['مزرعة نخاع|مزرعة سائل نخاعي|مزرعة سائل نخاع|مزرعة سائل النخاع', 'csf culture|csf culture*'], ['مزرعة استسقاء|مزرعة سائل استسقاء', 'ascitic culture|ascitic culture*'], ['مزرعة بلوري|مزرعة سائل بلوري', 'culture pleural|culture pleural*'], ['مزرعة سائل مفصل|مزرعة سائل المفصل|مزرعة سائل زلالي', 'culture synovial|culture fluide synovial|culture synovial*'],
    ['بلغم|بصاق', 'sputum|culture sputum|afb sputum'],
    // immunity
    ['روماتيزم', 'rf|aso|crp|esr|ccp'], ['حمى روماتيزمية|الحمى الروماتيزمية', 'aso|esr|crp'], ['روماتويد', 'rf|ccp'], ['ذئبة|ذئبة حمراء|الذئبة الحمراء', 'ana|antidsdna|complementc3|complementc4|antism'],
    ['حساسية القمح|حساسية قمح|سيلياك|حساسية الجلوتين|جلوتين', 'iga ttg|igg ttg|endomysial iga|endomysial igg|gliadin iga|gliadin igg|ige wheat|ige gluten*'],
    ['التهاب القولون|قولون', 'calprotectin|lactoferrin stool|occultblood stool'], ['بروتين سي', 'crp|proteinc'], ['سي تفاعلي|بروتين سي التفاعلي|بروتين سي تفاعلي', 'crp|crp highsens'],
    // markers
    ['دلالات أورام|دلالات الأورام|دلالة أورام|أورام', 'cea|afp|ca199|ca125|ca153|psa'], ['أورام القولون|ورم القولون', 'cea|ca199'], ['أورام المبيض|ورم المبيض', 'ca125'], ['أورام الثدي|ورم الثدي', 'ca153'],
    ['أورام الكبد|ورم الكبد', 'afp'], ['أورام البنكرياس|ورم البنكرياس', 'ca199'], ['بروستاتا|البروستاتا|أورام البروستاتا|ورم البروستاتا', 'psa|freepsa|psaratio|psa totalplusfree'],
    // others
    ['بول', 'urine'], ['براز', 'stool'], ['رصاص', 'lead'], ['زئبق', 'mercury'], ['مخدرات', 'abuse drug profile|abuse drug multi|abuse drug*'], ['حشيش', 'cannabinoids*'], ['ترامادول', 'tramadol*'], ['كحول', 'alcohol|alcohol urine'],
    // the symbols of the salts, as they are written with their charge
    ['ca|ca++|ca+|ca2+', 'calcium|calcium ionized|calcium urine|24h calcium urine'], ['na+', 'sodium|sodium urine|24h sodium urine'], ['k+', 'potassium|potassium urine|24h potassium urine'],
    ['mg++|mg+|mg2+', 'magnesium|magnesium urine|24h magnesium urine'], ['cl-', 'chloride|chloride urine|24h chloride urine'], ['li+', 'lithium'], ['fe++|fe+|fe2+|fe3+', 'iron'], ['zn++|zn2+', 'zinc'], ['cu++|cu2+', 'copper'],
  ];
  const charged = s => /^\s*[a-z]{1,2}\s*\d?[+-]+\s*$/i.test(s || '');
  function spoken(s){
    if (charged(s)) return s.toLowerCase().replace(/\s+/g, '');
    s = norm(s).replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/ء/g, '').split(' ').map(w => /^ال../.test(w) ? w.slice(2) : w)
      .filter(w => !/^(تحليل|تحاليل|اختبار|فحص|نسبه|مستوي|قياس|عايز|عاوز|سعر)$/.test(w)).join(' ');
    // "مسحة من الحلق" and "مزرعة وحساسية بول" ask for the culture of that sample
    return /^(مزرعه|مسحه) ./.test(s) ? s.replace(/^مسحه /, 'مزرعه ').replace(/ (وحساسيه|من|علي|عينه|مسحه)(?= |$)/g, '') : s;
  }
  /* "hbsag كمي" -> {type: 'quantitative', rest: 'hbsag'}: the kind asked for in Arabic after a name, or null */
  function kindAsked(q){
    const m = /^(.*\S)\s+(?:ال)?(كمي|كمى|كمية|كميه|نوعي|نوعى|وصفي|كيفي)$/.exec((q || '').trim());
    return m && !said(q) ? {type: /^كم/.test(m[2]) ? 'quantitative' : 'qualitative', rest: m[1]} : null;
  }
  let words = null;
  /* letters changed, missing or swapped between two spellings, up to `most` */
  function slips(a, b, most){
    if (Math.abs(a.length - b.length) > most) return most + 1;
    let p2 = null, p1 = Array.from({length: b.length + 1}, (_, j) => j);
    for (let i = 1; i <= a.length; i++) {
      const c = [i];
      for (let j = 1; j <= b.length; j++) {
        let v = Math.min(p1[j] + 1, c[j - 1] + 1, p1[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        if (p2 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) v = Math.min(v, p2[j - 2] + 1);
        c.push(v);
      }
      p2 = p1; p1 = c;
    }
    return p1[b.length];
  }
  /* The tests an everyday word means: ["pt", "aptt"...], or null. near: also take a word with a slip of one letter. */
  function said(q, near){
    if (!words) { words = new Map(); SAY.forEach(([w, to]) => w.split('|').forEach(x => words.set(spoken(x), to.split('|')))); }
    const k = spoken(q);
    if (!k) return null;
    if (words.has(k)) return words.get(k);
    if (!near || k.length < 6 || charged(q)) return null;
    let best = null;
    for (const [w, to] of words) if (w.length >= 6 && slips(k, w, 1) === 1) { if (best && best !== to) return null; best = to; }
    return best;
  }

  /* The clear name for a card whose labs wrote it badly or only as an abbreviation. */
  const NAMES = {
    'potassium': {n: 'Potassium (K)', ar: 'بوتاسيوم'},
    'vitd': {n: 'Vitamin D (25-OH)', ar: 'فيتامين د (المخزون)'},
    'vitd125': {n: 'Vitamin D 1,25 (OH)2', ar: 'فيتامين د النشط'},
    'spinal muscular atrophy': {n: 'Spinal Muscular Atrophy (SMA)', ar: 'ضمور العضلات الشوكي (تحليل جيني)'},
    'asma': {n: 'ASMA (Anti-Smooth Muscle Antibody)', ar: 'أجسام مضادة للعضلات الملساء'},
    'monoclonal smoothmuscleactin': {n: 'Smooth Muscle Actin (SMA) stain', ar: 'صبغة باثولوجي على عينة نسيج، مش تحليل دم'},
  };
  const NOTES = {
    sma: 'SMA هنا يعني ضمور العضلات الشوكي (تحليل جيني). الأجسام المضادة للعضلات الملساء اسمها ASMA وليها بطاقة لوحدها.',
    asma: 'ASMA يعني الأجسام المضادة للعضلات الملساء. ضمور العضلات الشوكي اسمه SMA وليه بطاقة لوحده.',
    tg: 'TG ممكن تعني الدهون الثلاثية (Triglycerides) أو Thyroglobulin. راجع المطلوب قبل ما تختار.',
  };
  const FILL = new Set(('in the of for by and test tests level levels assay serum plasma sr s analysis determination measurement estimation detection ' +
    'hormone concentration value human or examination grouping confirmation تحليل اختبار قياس في للدم').split(' '));
  const PLURAL = {antibodies:'ab', antibody:'ab', abs:'ab', antigens:'ag', antigen:'ag', markers:'marker', screening:'screen', fluids:'fluid', cells:'cell', autoantibodies:'ab'};
  const CLASS = /^ig[gmaed]\d?$/;
  /* these words already mean "antibody" */
  const ISAB = /^(asma|actinab|ama|ana|lkm|antidsdna|anca|panca|canca|parietalcellab|antitpo|antitg|trab|cardiolipin|phospholipid|b2gp1|ccp|ttg|endomysial|gliadin|reticulin|asca|antism|ssaro|ssbla|antijo1|antiscl70|centromere|antihistone|antirnp|antiu1rnp|islet|antiinsulin|antigad|achrab|aqp4|gbm|antimpo|antipr3|antisperm|antiovarian|antiadrenal|plateletab|aso|antidnaseb|antihbs|antihbe|hbcab)$/;

  /* Yes / no and "how much" are two tests with two prices. A lab that writes neither gets its own card, because
     the name does not say which one it sells... */
  const TYPE = /^(qualitative|quantitative)$/;
  /* ...except where the plain name has one everyday meaning. The laboratory can change this list. */
  const MEANS = {
    hbsag: 'qualitative', 'ab hiv': 'qualitative', 'occultblood stool': 'qualitative',
    antihbs: 'quantitative', bhcg: 'quantitative', aso: 'quantitative', troponini: 'quantitative', 'highsens t troponin': 'quantitative',
    'fructose semen': 'quantitative', alcohol: 'quantitative',
  };
  /* here "titre" or nephelometry is the quantitative test; for the autoantibodies it is only a way of reporting */
  const BY_TITRE = /^(crp|rf|calprotectin|ag hpylori stool|cannabinoids(?: urine)?)$/;

  /* One name is asked about many times while the cards are made: it is worked out once. */
  const known = new Map();
  function read(name){
    let r = known.get(name);
    if (!r) known.set(name, r = Object.freeze(readName(name)));
    return r;
  }
  function readName(name){
    let s = norm(name).replace(/ (required|positive results are)\b.*$/, '').replace(/cholesterolnon/g, 'cholesterol non').replace(/\baids test\b/g, '')
      .replace(/peroxidaes/g, 'peroxidase').replace(/\banti(?=thyroid|microsomal|nuclear|mitochondrial)/g, 'anti ').replace(/imunnoassay/g, 'immunoassay');            // "Required: age, sex..." is for the patient, not the test
    // spinal muscular atrophy is one test whatever the technique; it is not ASMA and not the actin stain
    if (/\bspinal muscular atroph?y|\bsmn ?[12]\b/.test(s) || (/\bsma\b/.test(s) && /\b(pcr|gene|mutations?|carrier|dna|mlpa)\b/.test(s) && !/actin|smooth|\bab\b/.test(s)))
      return {sig: 'spinal muscular atrophy', base: 'spinal muscular atrophy', type: '', apart: '', tag: [['mlpa','MLPA'],['focus panel','Focus panel'],['sequencing','Sequencing'],['pcr','PCR'],['carrier','Carrier']].filter(x => s.includes(x[0])).map(x => x[1]).join(' · ')};
    // vitamin D: the store form (25-OH) and the active form (1,25) are two tests, each written in many ways
    if (/\bvit(?:amin)? ?d ?[23]?\b/.test(s)) {
      const active = /\b1p25|\b1 25\b/.test(s);
      const left = s.replace(/\b(1p25|1|25)(?=oh|hydroxy|di)/g, '$1 ').split(' ').filter(w => !/^(vit|vitamin|vitd3?|d|d3|1p25|1|25|2|oh|3|di|total|level|in|serum|of|for|by|and|active|(di)?hydroxy?(vit|vitamin)?|((di)?hydroxy)?ch?ole?calciferol|calcitriol)$/.test(w));
      if (!left.length) return {sig: active ? 'vitd125' : 'vitd', base: active ? 'vitd125' : 'vitd', type: '', tag: '', apart: ''};
    }
    const tags = [];
    const allergy = /\b(ige|rast|allerg)/.test(s);
    for (const [re, to] of ASIDE) if (!(allergy && /Latex|RAST/.test(to))) s = s.replace(re, () => { const t = to.trim(); if (!tags.includes(t)) tags.push(t); return ' '; });
    s = s.replace(/\s+/g, ' ').trim();
    s = apply(PHRASES, s);
    let t = s.split(' ').filter(Boolean).map(w => PLURAL[w] || w).filter(w => !FILL.has(w));
    // "X IgG antibody" = "X IgG"; "anti X" = "X ab"
    const has = w => t.includes(w), drop = (...x) => { t = t.filter(w => !x.includes(w)); };
    // PCR is how a mutation or a virus is read, not another test; the Taqman and real-time kits are PCR
    if (tags.includes('Taqman') || tags.includes('Real-time')) { if (!has('pcr')) t.push('pcr'); drop('probe'); }
    if (has('pcr') && t.some(w => /^(hcv|hbv|cmv|ebv|hsv\d*|hiv|hpv|tb|hev|hdv|vzv|parvovirusb19)$/.test(w))) drop('dna', 'rna');
    if (has('fmf') && t.every(w => /^(fmf|pcr|mutation|gene|mefv|genotyping|study|dna|testing|pyrin)$/.test(w))) { if (has('pcr')) tags.push('PCR'); t = ['fmf']; }
    if (has('mutation') || has('factorvleiden') || has('mthfr')) { if (has('pcr')) { drop('pcr'); tags.push('PCR'); } drop('gene'); }
    if (t.length === 1 && has('mthfr')) t.push('mutation');
    for (const b of ['27', '51']) if (/\bhla ?b ?/.test(s) && (has('b' + b) || has('hlab' + b)) && t.every(w => /^(hla|typing|pcr|b\d\d|hlab\d\d)$/.test(w)) && t.filter(w => /\d\d$/.test(w)).length === 1) { if (has('pcr')) tags.push('PCR'); t = ['hlab' + b]; }
    if (has('pregnancy')) drop('rapid');
    if (has('bhcg') && (has('qualitative') || has('pregnancy'))) t = t.map(w => w === 'qualitative' ? 'qualitativehcg' : w);
    if (has('vitd')) drop('25', 'total', 'cholecalciferol');
    if (has('culture') && has('swab') && t.length > 2) drop('swab');
    if (t.some(w => ISAB.test(w))) t = t.filter(w => w !== 'ab' && w !== 'anti');
    if (t.some(w => CLASS.test(w))) drop('ab', 'anti', 'immunoglobulin');
    else if (t.includes('anti')) t = t.filter(w => w !== 'ab' && w !== 'anti').concat('ab');
    t = [...new Set(t)].sort();
    const base = t.filter(w => !TYPE.test(w));
    let type = t.filter(w => TYPE.test(w));
    if (!type.length && BY_TITRE.test(base.join(' ')) && tags.some(x => x === 'Titre' || x === 'Nephelometry')) type = ['quantitative'];
    if (type.length === 1 && MEANS[base.join(' ')] === type[0]) type = [];
    t = base.concat(type).sort();
    return {sig: t.join(' '), tag: [...new Set(tags)].join(' · '), apart: apart(t), base: base.join(' '), type: type.join(' ')};
  }
  /* What must never share a card even when the catalogue put it under one key: the sample, the time of the sample,
     PCR against serology, qualitative against quantitative, and rows that are not a patient's test. */
  const SAMPLE = /^(urine|24h|csf|stool|semen|saliva|ascitic|pleural|synovial|pericardial|amniotic|fluid|sweat|hair|cervical|water|food|milk|bloodculture|rbc|tissue|paraffin|marrow|nasal|vaginal)$/;
  const TIME = /^(am|pm|postprandial|peak|trough|h\d+(p5)?)$/;
  const sample = apart => apart.split(' ').filter(w => SAMPLE.test(w) || TIME.test(w)).join(' ');
  function apart(t){
    const p = t.includes('pcr');
    return t.filter(w => SAMPLE.test(w) || TIME.test(w) || w === 'pcr' || w === 'vet' || w === 'totalplusfree' || w === 'ratio' || w === 'avidity' || w === 'qualitativehcg' || /^(rapid|alpha|beta|gamma|kappa|lambda|free|direct|indirect|activity|inhibitor|electrophoresis|culture|reverse|uptake|index|clearance|ig[gmaed]\\d?|[a-e]|[i]{1,3}|highsens|ionized|isoenzymes?|class|panel|profile)$/.test(w) || TYPE.test(w) || (p && w === 'genotyping')).join(' ');
  }
  /* Rows a patient never asks for by name: shown apart, below the results. */
  function kind(name){
    const n = ' ' + norm(name) + ' ';
    if (/ (vet|veterinary) /.test(n)) return 'vet';
    if (/ (qcap|acerta|enumeration|total plate count|foodstuff) | (in|of) (food|water|milk|feed|swimming pool) /.test(n) && !/ (ige|igg|allerg\w*) /.test(n)) return 'food';
    if (/ (novartis|abbvie|gbt|dmc|research|sanofi|conslt|for consultants|gtc report|healthy baby|biogen|1st|2nd|3rd) |[a-z] 100 $/.test(n) && !/ (after|hr|hour|trimester|sample|dose|day|morning) /.test(n)) return 'contract';
    if (/ (monoclonal antibody|immuh?n?o ?histo ?chemistry|ihc|smooth muscle actin|pan ck|ck hmw|cytokeratin) /.test(n)) return 'stain';
    if (/ lab .* roche /.test(n)) return 'contract';
    return '';
  }

  /* groups: [{key, names:[...]}] -> array of arrays of indexes that are one test. Existing cards are never split. */
  function join(cards){
    const parent = cards.map((_, i) => i), seen = new Map();
    const find = i => { while (parent[i] !== i) i = parent[i] = parent[parent[i]]; return i; };
    cards.forEach((c, i) => {
      new Set(c.names.map(n => read(n).sig).filter(Boolean)).forEach(sig => {
        if (!seen.has(sig)) { seen.set(sig, i); return; }
        const a = find(seen.get(sig)), b = find(i);
        if (a !== b) parent[Math.max(a, b)] = Math.min(a, b);
      });
    });
    const out = new Map();
    cards.forEach((_, i) => { const r = find(i); if (!out.has(r)) out.set(r, []); out.get(r).push(i); });
    return [...out.values()];
  }
  return {norm, read, join, kind, sample, aliases, said, kindAsked, MEANINGS, NAMES, NOTES, MEANS};
})();
if (typeof module !== 'undefined') module.exports = OLMerge;
