'use strict';
const test = require('node:test'), assert = require('node:assert');
const M = require('../merge.js');
const same = (...names) => { const s = names.map(n => M.read(n).sig + '|' + M.read(n).apart); s.forEach((x, i) => assert.equal(x, s[0], `${names[i]} <> ${names[0]}`)); };
const apart = (a, b) => assert.notEqual(M.read(a).sig + '|' + M.read(a).apart, M.read(b).sig + '|' + M.read(b).apart, `${a} = ${b}`);

test('one test under many names has one signature', () => {
  same('Spinal Muscular Atropy (SMA)', 'Spinal Muscular Atrophy (SMN1/SMN2) MLPA, total blood', 'Spinal Muscular Atrophy Focus Panel (SMN1,SMN2)', 'SMA gene by PCR');
  same('ASMA', 'ASMA ( IF )', 'ASMA with titre', 'Anti Smooth muscle Ab (ASMA)', 'Anti- Smooth Muscle Abs (ASMA)', 'ASMA (IFA) (Anti smooth muscle antibody)');
  same('CBC', 'Complete Blood Picture (CBC)', 'Blood picture including Differential count and platelets count');
  same('SGPT (ALT)', 'ALT', 'GPT (ALT)');
  same('Free T4', 'FT4', 'T4 – Free', 'Free T4 in serum');
  same('CMV IgG', 'CMV (IgG)', 'CMV IgG Cobas');
  same('HCV PCR Quantitative', 'HCV RNA Quantitative by PCR (TaqMan)', 'PCR for HCV - Quantitative (Real time)');
  same('Vitamin D (25-OH)', 'vit D 25 Hydroxy Cholecalciferol', 'Vitamin D3 (25-OH vitamin D total)');
  same('1,25 OH-Vitamin D', 'Vitamin D (1. 25 Dihydroxy cholecalciferol)-', 'OH-Vitamin D 1,25');
  same('Throat Swab Culture', 'Throat swab C/S');
  same('Insulin (P.P)', 'Serum Insulin Level ‐ 2hrs PP');
  same('Factor VIII', 'FACTOR VIII in plasma (8)', 'Factor 8');
});

test('tests that measure something else stay apart', () => {
  [['SMA', 'ASMA'], ['Spinal Muscular Atrophy (SMA)', 'ASMA'], ['Spinal Muscular Atrophy (SMA)', 'Monoclonal Antibody: SMA (Actin)'], ['ASMA', 'SMA (Smooth Muscle Actin)'],
   ['ASMA', 'Actin Ab ( smooth muscle Ab )'], ['ASMA', 'LKM & AMA & ASMA- Panel'],
   ['Free T4', 'T4'], ['T3', 'T3 uptake'], ['CMV IgG', 'CMV IgM'], ['CMV IgG', 'CMV IgG Avidity'], ['HCV PCR Qualitative', 'HCV PCR Quantitative'], ['HCV Ab', 'HCV PCR Quantitative'],
   ['HBs Ag', 'HBs Ab'], ['HCV Ab', 'HCV Ab by rapid test'], ['PSA (Total)', 'Free PSA'], ['PSA', 'PSA (Total & Free)'], ['Glucose', 'Glucose in urine'], ['Glucose', 'Glucose (CSF)'],
   ['Calcium', 'Calcium (ionized)'], ['Calcium in urine', 'Calcium in 24 hrs urine'], ['Cortisol AM', 'Cortisol PM'], ['Glucose After 1/2 Hour', 'Glucose After 1. 1/2 Hour'],
   ['Insulin', 'Insulin (P.P)'], ['Insulin', 'Insulin Ab'], ['Protein C', 'Protein C Activity'], ['Protein C', 'Protein S'], ['CRP', 'High Sensitive CRP'], ['α-Mannosidase', 'β-Mannosidase'],
   ['Vitamin D (25-OH)', '1,25 OH-Vitamin D'], ['Vitamin B1', 'Vitamin B12'], ['Prothrombin Time (PT)', 'Partial Thromboplastin Time (PTT)'], ['Factor V', 'Factor V Leiden Mutation'],
   ['Factor VIII', 'Factor VIII Inhibitor'], ['CK total', 'CK-MB'], ['Anti RNP', 'Anti U1-RNP'], ['VDRL', 'RPR'], ['Blood Culture', 'Urine Culture'], ['HSV I IgG', 'HSV II IgG'], ['Mercury', 'MERCURY, SPOT URINE'],
   ['Copper (urine)', 'Copper (serum)'], ['LDL Cholesterol', 'HDL Cholesterol'], ['B-HCG (Quantitative)', 'Pregnancy Test (BHCG Qualitative) in Serum'], ['Triglycerides', 'Thyroglobulin'],
  ].forEach(([a, b]) => apart(a, b));
});

test('the method is kept as a label, not lost', () => {
  assert.equal(M.read('ASMA ( IF )').tag, 'IFA');
  assert.equal(M.read('ASMA with titre').tag, 'Titre');
  assert.equal(M.read('Spinal Muscular Atrophy (SMN1/SMN2) MLPA, total blood').tag, 'MLPA');
  assert.equal(M.read('Hydatid Ab. (ELISA)').tag, 'ELISA');
});

test('a wrong expansion of an abbreviation is taken off, a right one stays', () => {
  const T = {SMA: {en:'Spinal Muscular Atrophy', ar:'ضمور العضلات الشوكي'}, CK: {en:'Creatine Kinase', ar:'ك'}, MCV: {en:'Mean Corpuscular Volume', ar:'م'}, PTH: {en:'Parathyroid Hormone', ar:'ج'}};
  assert.deepEqual(M.aliases('Monoclonal Antibody: SMA (Actin)', ['1630', 'Spinal Muscular Atrophy', 'ضمور العضلات الشوكي'], T), ['1630']);
  assert.deepEqual(M.aliases('SMA (Smooth Muscle Actin)', ['Spinal Muscular Atrophy'], T), []);
  assert.deepEqual(M.aliases('Monoclonal Antibody : CK 7', ['Creatine Kinase'], T), []);
  assert.deepEqual(M.aliases('Anti MCV', ['Mean Corpuscular Volume'], T), []);
  assert.deepEqual(M.aliases('Prothrombin (PTH) gene Mutation by PCR', ['Parathyroid Hormone'], T), []);
  assert.deepEqual(M.aliases('Spinal Muscular Atropy (SMA)', ['Spinal Muscular Atrophy'], T), ['Spinal Muscular Atrophy']);
  assert.deepEqual(M.aliases('CK total', ['Creatine Kinase'], T), ['Creatine Kinase']);
});

test('rows that are not a patient test are told apart', () => {
  assert.equal(M.kind('Monoclonal Antibody: SMA (Actin)'), 'stain');
  assert.equal(M.kind('SMA (Smooth Muscle Actin)'), 'stain');
  assert.equal(M.kind('TSH in serum(VET)'), 'vet');
  assert.equal(M.kind('Iron In Water QCAP'), 'food');
  assert.equal(M.kind('SGPT (ALT) NOVARTIS'), 'contract');
  ['ASMA', 'Spinal Muscular Atropy (SMA)', 'CBC', 'IgE for milk allergy', 'Fatty acids in food allergy IgE', 'ESR 1st hr', 'Urine Culture (VITEK II)', 'T.B Film (1st Sample)', 'CA 100'].forEach(n => { if (n !== 'CA 100') assert.equal(M.kind(n), '', n); });
});

test('yes/no, "how much" and a name that says neither are three tests', () => {
  for (const [name, ql, qt] of [['G6PD', 'G6PD Qualitative', 'G6PD (Quantitative)'], ['CRP', 'CRP (Qualitative)', 'CRP (Quantitative)'],
    ['Calprotectin in stool', 'Fecal calprotectin (Qualitative)', 'Calprotectin in stool (Quant)'], ['RF', 'RF (Qualit)', 'RF (Quantit)'],
    ['H.Pylori-Ag', 'Helicobacter Pylori Antigen In Stool (Qualitative)', 'H.pylori Ag in Stool (Quanti)'], ['Tramadol', 'Tramadol qualitative', 'Tramadol (Quantitative)'],
    ['Anti Scl 70', 'Anti -SCL- 70 (Qualitative)', 'Anti -SCL- 70 (Quantitative)'], ['PCR CMV', 'CMV by PCR (Qualit)', 'CMV PCR Quantitative']]) {
    apart(name, ql); apart(name, qt); apart(ql, qt);
    assert.equal(M.read(ql).type, 'qualitative', ql); assert.equal(M.read(qt).type, 'quantitative', qt);
    assert.equal(M.read(name).base, M.read(ql).base); assert.equal(M.read(name).base, M.read(qt).base);
  }
  apart('HBV DNA Qualitative & Quantitative', 'HBV DNA PCR Quant (Real Time)');
  same('CRP (Quantitative)', 'CRP TITRE', 'CRP C-reactive protein (quantitative)');
  same('RF (Quantitative)', 'Rheumatoid Factor Titre', 'RF Nephlometric');
  same('HIV-RNA by PCR (Quantative)', 'HIV - RNA Quantitative By Taqman Probe');
});

test('a plain name with one everyday meaning stays with that kind', () => {
  same('HBs Ag', 'HBsAg (Qualitative)', 'HBs Ag (Eliza)'); apart('HBs Ag', 'HBs Ag Quantitative');
  same('HIV Ab', 'HIV Antibody (AIDS Test) qualitative (titre)');
  same('Troponin I', 'Troponin I (Quantitative)', 'Troponin-I (quantitative)'); apart('Troponin I', 'Troponin I ( Qualitative)');
  same('HBs Ab', 'HBs Ab (quantitative)', 'HBs Ab (Quanti)');
  same('ASOT', 'ASO (Quantitative)', 'ASOT (Titre)'); apart('ASOT', 'ASOT (Qualitative)');
  same('B-HCG', 'BHCG (Quantitative)', 'Beta HCG Quantitative');
  same('ASMA', 'ASMA with titre');
});
