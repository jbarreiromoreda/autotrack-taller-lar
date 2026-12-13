function normalizeSearch(value) {
  return String(value || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

export const MARCAS_VEHICULO = [
  'SEAT',
  'CUPRA',
  'Volkswagen',
  'Audi',
  'Skoda',
  'Peugeot',
  'Citroën',
  'DS',
  'Renault',
  'Dacia',
  'Ford',
  'Opel',
  'BMW',
  'MINI',
  'Mercedes-Benz',
  'Toyota',
  'Nissan',
  'Honda',
  'Mazda',
  'Suzuki',
  'Mitsubishi',
  'Fiat',
  'Alfa Romeo',
  'Jeep',
  'Iveco',
  'Hyundai',
  'Kia',
  'Volvo',
  'Land Rover',
  'MG',
  'Tesla',
  'BYD',
  'Porsche',
];

const MODEL_ENTRIES_BY_BRAND = {
  SEAT: [
    { name: 'Ibiza (6K)', years: '1993–2002', tipo: 'Turismo', versions: ['1.4 16V', '1.9 TDI (90/110 CV)', '1.8 20VT'], codes: ['AGR', 'ALH', 'ASV'] },
    { name: 'Ibiza (6L)', years: '2002–2008', tipo: 'Turismo', versions: ['1.4 16V', '1.4 TDI', '1.9 TDI (100/130/160 CV)', '1.8 20VT'], codes: ['AXR', 'ASZ', 'ATD', 'BLT', 'BPX'] },
    { name: 'Ibiza (6J)', years: '2008–2017', tipo: 'Turismo', versions: ['1.2 TSI', '1.4 16V', '1.4 TSI', '1.4 TDI', '1.6 TDI', '2.0 TDI'], codes: ['CAYC', 'CBZA', 'CLNA', 'CHZD'] },
    { name: 'Ibiza (6F)', years: '2017–2026', tipo: 'Turismo', versions: ['1.0 TSI', '1.5 TSI', '1.6 TDI'], codes: ['CHZD', 'DADA', 'DDYA'] },
    { name: 'León (1M)', years: '1999–2006', tipo: 'Turismo', versions: ['1.6 16V', '1.8 20VT', '1.9 TDI (90/105/110/130/150 CV)'], codes: ['AGR', 'ALH', 'ASV', 'ASZ', 'ARL', 'AUQ'] },
    { name: 'León (1P)', years: '2005–2012', tipo: 'Turismo', versions: ['1.4 TSI', '1.6 MPI', '1.8 TSI', '2.0 TSI', '1.6 TDI', '1.9 TDI (105 CV)', '2.0 TDI (140/170 CV)'], codes: ['BKC', 'BXE', 'BLS', 'BKD', 'BMN', 'CAYC', 'CAXA'] },
    { name: 'León (5F)', years: '2012–2020', tipo: 'Turismo', versions: ['1.0 TSI', '1.2 TSI', '1.4 TSI', '1.5 TSI', '2.0 TSI', '1.6 TDI', '2.0 TDI (150/184 CV)'], codes: ['CLHA', 'DDYA', 'CRBC', 'CUNA', 'CJXC', 'DADA', 'CZEA', 'CHZD'] },
    { name: 'León (KL)', years: '2020–2026', tipo: 'Turismo / MHEV', versions: ['1.0 TSI', '1.5 TSI', '1.5 eTSI MHEV', '1.4 e-Hybrid PHEV', '2.0 TDI (115/150 CV)'], codes: ['DADA', 'DFYA', 'DFGA', 'DGEA'] },
    { name: 'Córdoba', years: '1993–2009', tipo: 'Turismo', versions: ['1.4 16V', '1.4 TDI', '1.9 TDI (90/100/110/130 CV)'], codes: ['AGR', 'ALH', 'ASV', 'AXR', 'ASZ'] },
    { name: 'Toledo', years: '1991–2019', tipo: 'Turismo', versions: ['1.2 TSI', '1.4 TSI', '1.6 TDI', '1.9 TDI', '2.0 TDI'], codes: ['AGR', 'ALH', 'ASV', 'ARL', 'BKC', 'BXE', 'BKD', 'CAYC'] },
    { name: 'Altea', years: '2004–2015', tipo: 'Monovolumen', versions: ['1.4 TSI', '1.6 TDI', '1.9 TDI (105 CV)', '2.0 TDI (140/170 CV)'], codes: ['BKC', 'BXE', 'BKD', 'CAYC', 'CAXA'] },
    { name: 'Exeo', years: '2009–2013', tipo: 'Turismo', versions: ['1.8 T', '2.0 TSI', '2.0 TDI (120/143/170 CV)'], codes: ['CAGA', 'CGLC', 'CDNC'] },
    { name: 'Ateca', years: '2016–2026', tipo: 'SUV', versions: ['1.0 TSI', '1.4 TSI', '1.5 TSI', '2.0 TSI', '1.6 TDI', '2.0 TDI (150/190 CV)'], codes: ['CHZD', 'CZEA', 'DADA', 'DDYA', 'DFGA', 'DNFC'] },
    { name: 'Arona', years: '2017–2026', tipo: 'SUV', versions: ['1.0 TSI', '1.5 TSI', '1.6 TDI'], codes: ['CHZD', 'DADA', 'DDYA'] },
    { name: 'Tarraco', years: '2018–2025', tipo: 'SUV', versions: ['1.5 TSI', '2.0 TSI', '1.4 e-Hybrid PHEV', '2.0 TDI (150/200 CV)'], codes: ['DADA', 'DFGA', 'DNFC', 'DGEA'] },
    { name: 'Cupra Formentor', years: '2020–2026', tipo: 'SUV / PHEV', versions: ['1.5 TSI', '1.5 eTSI MHEV', '1.4/1.5 e-Hybrid PHEV', '2.0 TSI (190/245/310 CV)', '2.0 TDI 150 CV'], codes: ['DADA', 'DFGA', 'DNFC', 'DNUE', 'DGEA'] },
    { name: 'Cupra León', years: '2020–2026', tipo: 'Turismo / PHEV', versions: ['1.5 eTSI MHEV', '1.4/1.5 e-Hybrid PHEV', '2.0 TSI (245/300/310 CV)'], codes: ['DADA', 'DFYA', 'DNFC', 'DNUE', 'DGEA'] },
    { name: 'Cupra Born', years: '2021–2026', tipo: 'Eléctrico EV', versions: ['Eléctrico 150 kW (58 kWh)', 'Eléctrico 170 kW e-Boost (58/77 kWh)'], codes: ['EBJA (APP310)'] },
  ],
  CUPRA: [
    { name: 'Cupra Formentor', years: '2020–2026', tipo: 'SUV / PHEV', versions: ['1.5 TSI 150 CV', '1.5 eTSI MHEV 150 CV', '1.4 e-Hybrid 204/245 CV', '1.5 e-Hybrid 272 CV', '2.0 TSI 190/245/310/333 CV', '2.0 TDI 150 CV', '2.5 TSI VZ5 390 CV'], codes: ['DADA', 'DFGA', 'DNFC', 'DNUE', 'DGEA', 'DNWA'] },
    { name: 'Cupra León', years: '2020–2026', tipo: 'Turismo / PHEV', versions: ['1.5 TSI 150 CV', '1.5 eTSI MHEV', '1.4/1.5 e-Hybrid PHEV', '2.0 TSI (245/300/310/333 CV)'], codes: ['DADA', 'DFYA', 'DNFC', 'DNUE', 'CJXC', 'DGEA'] },
    { name: 'Cupra Born', years: '2021–2026', tipo: 'Eléctrico EV', versions: ['Eléctrico 150 kW (204 CV)', 'Eléctrico 170 kW e-Boost (231 CV)', 'VZ 240 kW (326 CV)'], codes: ['EBJA (APP310)'] },
    { name: 'Cupra Ateca', years: '2018–2026', tipo: 'SUV', versions: ['1.5 TSI 150 CV', '2.0 TSI 190/300 CV'], codes: ['DADA', 'DNFC', 'DNUE'] },
    { name: 'Cupra Tavascan', years: '2024–2026', tipo: 'Eléctrico EV', versions: ['Eléctrico 210 kW (286 CV)', 'VZ AWD 250 kW (340 CV)'], codes: ['APP550'] },
    { name: 'Cupra Terramar', years: '2024–2026', tipo: 'SUV / PHEV', versions: ['1.5 eTSI MHEV 150 CV', '1.5 e-Hybrid 204/272 CV', '2.0 TSI 204/265 CV'], codes: ['DFYA', 'DGEA', 'DNFC'] },
  ],
  Volkswagen: [
    { name: 'Polo (6N)', years: '1994–2001', tipo: 'Turismo', versions: ['1.4 16V', '1.6 MPI', '1.9 SDI / TDI'], codes: ['AHF', 'AGR'] },
    { name: 'Polo (9N)', years: '2001–2009', tipo: 'Turismo', versions: ['1.2 / 1.4 16V', '1.4 TDI', '1.9 TDI'], codes: ['AXR', 'ATD', 'BLT'] },
    { name: 'Polo (6R/6C)', years: '2009–2017', tipo: 'Turismo', versions: ['1.0 TSI', '1.2 TSI', '1.4 TSI GTI', '1.4 TDI', '1.6 TDI'], codes: ['CAYC', 'CBZA', 'CHZD'] },
    { name: 'Polo (AW)', years: '2017–2026', tipo: 'Turismo', versions: ['1.0 MPI / TSI', '1.5 TSI', '2.0 GTI', '1.6 TDI'], codes: ['CHZD', 'DADA', 'DDYA', 'DNFC'] },
    { name: 'Golf (Mk3)', years: '1991–1998', tipo: 'Turismo', versions: ['1.6 MPI', '1.8 / 2.0 GTI', '1.9 TDI (90/110 CV)'], codes: ['1Z', 'AFN', 'AHF'] },
    { name: 'Golf (Mk4)', years: '1997–2004', tipo: 'Turismo', versions: ['1.6 MPI / 16V', '1.8 T GTI', '1.9 TDI (90/100/110/115/130/150 CV)'], codes: ['AGR', 'ALH', 'AHF', 'ASV', 'AXR', 'ASZ', 'ARL', 'AUQ'] },
    { name: 'Golf (Mk5)', years: '2003–2009', tipo: 'Turismo', versions: ['1.4 TSI', '1.6 MPI', '2.0 GTI', '1.9 TDI (90/105 CV)', '2.0 TDI (140/170 CV)'], codes: ['BKC', 'BXE', 'BJB', 'BLS', 'BKD', 'BMM', 'BMN', 'CAXA'] },
    { name: 'Golf (Mk6)', years: '2008–2013', tipo: 'Turismo', versions: ['1.2 TSI', '1.4 TSI', '2.0 GTI / R', '1.6 TDI (90/105 CV)', '2.0 TDI (110/140/170 CV)'], codes: ['CAYC', 'CBAB', 'CFFB', 'CAXA', 'CDLC'] },
    { name: 'Golf (Mk7)', years: '2012–2020', tipo: 'Turismo / EV / PHEV', versions: ['1.0 TSI', '1.2 TSI', '1.4 TSI / GTE', '1.5 TSI', '2.0 GTI / R', '1.6 TDI', '2.0 TDI (150/184 CV)', 'e-Golf'], codes: ['CLHA', 'DDYA', 'CRLB', 'CUNA', 'CUN', 'CJXC', 'DADA', 'CZEA', 'CHZD'] },
    { name: 'Golf (Mk8)', years: '2019–2026', tipo: 'Turismo / MHEV / PHEV', versions: ['1.0 TSI / eTSI', '1.5 TSI / eTSI', '1.4/1.5 eHybrid / GTE', '2.0 GTI / R', '2.0 TDI (115/150/200 CV)'], codes: ['DADA', 'DFYA', 'DNUE', 'DFGA', 'DTUA'] },
    { name: 'Passat (B5)', years: '1996–2005', tipo: 'Turismo', versions: ['1.8 T', '1.9 TDI (90/110/115/130 CV)', '2.0 TDI', '2.5 V6 TDI'], codes: ['AFN', 'AHF', 'AWX', 'AVF'] },
    { name: 'Passat (B6)', years: '2005–2010', tipo: 'Turismo', versions: ['1.4 TSI', '1.8 TSI', '2.0 TFSI', '1.6 TDI', '1.9 TDI', '2.0 TDI (140/170 CV)'], codes: ['BKC', 'BXE', 'BLS', 'BMP', 'BKP', 'CBAB', 'CFFB', 'CAYC'] },
    { name: 'Passat (B7)', years: '2010–2015', tipo: 'Turismo', versions: ['1.4 TSI', '1.8 TSI', '1.6 TDI', '2.0 TDI (140/177 CV)'], codes: ['CAYC', 'CFFB', 'CFGB', 'CAXA'] },
    { name: 'Passat (B8/B9)', years: '2014–2026', tipo: 'Turismo / PHEV', versions: ['1.5 TSI / eTSI', '1.4/1.5 eHybrid GTE', '2.0 TSI', '1.6 TDI', '2.0 TDI (150/190/200/240 CV)'], codes: ['CRLB', 'DFGA', 'DFHA', 'DADA', 'DNFC'] },
    { name: 'Tiguan', years: '2007–2026', tipo: 'SUV / PHEV', versions: ['1.4 TSI', '1.5 TSI / eTSI', '1.4/1.5 eHybrid', '2.0 TSI', '2.0 TDI (110/140/150/190/240 CV)'], codes: ['CBAB', 'CFFB', 'DFGA', 'DFHA', 'CRLB', 'DADA'] },
    { name: 'Touran', years: '2003–2025', tipo: 'Monovolumen', versions: ['1.2 TSI', '1.4 TSI', '1.5 TSI', '1.6 TDI', '1.9 TDI', '2.0 TDI'], codes: ['BKC', 'BXE', 'BLS', 'BMM', 'CAYC', 'CFFB', 'DFGA', 'DADA'] },
    { name: 'T-Roc', years: '2017–2026', tipo: 'SUV', versions: ['1.0 TSI', '1.5 TSI', '2.0 TSI R', '1.6 TDI', '2.0 TDI'], codes: ['CHZD', 'DADA', 'DDYA', 'DFGA', 'DNUE'] },
    { name: 'T-Cross', years: '2019–2026', tipo: 'SUV', versions: ['1.0 TSI (95/110/115 CV)', '1.5 TSI 150 CV', '1.6 TDI'], codes: ['CHZD', 'DADA', 'DDYA'] },
    { name: 'Caddy', years: '1996–2026', tipo: 'Furgoneta comercial', versions: ['1.0 TSI', '1.2 TSI', '1.5 TSI', '1.6 TDI', '1.9 TDI', '2.0 SDI / TDI'], codes: ['BJB', 'BLS', 'CAYC', 'CLHA', 'DFSD', 'DTRC'] },
    { name: 'Transporter T4', years: '1990–2003', tipo: 'Furgoneta comercial', versions: ['1.9 TD', '2.4 D', '2.5 TDI (88/102/151 CV)'], codes: ['ABL', 'AAB', 'ACV', 'AJT', 'AXG'] },
    { name: 'Transporter T5', years: '2003–2015', tipo: 'Furgoneta comercial', versions: ['1.9 TDI (85/102/105 CV)', '2.0 TDI (84/102/140 CV)', '2.0 BiTDI 180 CV', '2.5 TDI (130/174 CV)'], codes: ['AXB', 'AXC', 'BRS', 'AXD', 'AXE', 'BNZ', 'BPC', 'CAAC', 'CFCA'] },
    { name: 'Transporter T6 / T6.1', years: '2015–2025', tipo: 'Furgoneta comercial', versions: ['2.0 TDI (102/110/150 CV)', '2.0 BiTDI (199/204 CV)'], codes: ['CXGA', 'CXGB', 'CXHA', 'CXEB', 'DNAA'] },
    { name: 'Crafter', years: '2006–2026', tipo: 'Furgoneta comercial', versions: ['2.0 TDI (109/136/140/163/177 CV)', '2.5 TDI (89/109/136/163 CV)', 'e-Crafter Eléctrico'], codes: ['BJK', 'BJL', 'CKTB', 'CKUC', 'DAUA', 'DAVA'] },
    { name: 'Scirocco', years: '2008–2017', tipo: 'Coupé', versions: ['1.4 TSI (122/160 CV)', '2.0 TSI / R', '2.0 TDI (140/170/184 CV)'], codes: ['CAXA', 'CAVD', 'CBAB', 'CFFB', 'CUNA', 'CDLC'] },
    { name: 'Arteon', years: '2017–2025', tipo: 'Turismo / PHEV', versions: ['1.5 TSI', '2.0 TSI / R', '1.4 eHybrid', '2.0 TDI (150/200/240 CV)'], codes: ['DFGA', 'DFHA', 'DNFE', 'DNUE'] },
    { name: 'ID.3', years: '2020–2026', tipo: 'Eléctrico EV', versions: ['Eléctrico 107/110 kW (45/58 kWh)', 'Eléctrico 150 kW (58/77 kWh)', 'GTX 210/240 kW'], codes: ['EBJA (APP310)', 'APP550'] },
    { name: 'ID.4', years: '2021–2026', tipo: 'Eléctrico EV', versions: ['Eléctrico 125/150 kW (52/77 kWh)', 'Eléctrico 210 kW (77 kWh)', 'GTX AWD 220/250 kW'], codes: ['EBJA (APP310)', 'APP550'] },
    { name: 'ID.5', years: '2022–2026', tipo: 'Eléctrico EV', versions: ['Eléctrico 150/210 kW', 'GTX AWD 220/250 kW'], codes: ['EBJA (APP310)', 'APP550'] },
    { name: 'ID.Buzz', years: '2022–2026', tipo: 'Furgoneta EV', versions: ['Eléctrico 150 kW (77 kWh)', 'Eléctrico 210 kW (79/86 kWh)'], codes: ['EBJA (APP310)', 'APP550'] },
  ],
  Audi: [
    { name: 'A1', years: '2010–2026', tipo: 'Turismo', versions: ['1.0 TFSI', '1.4 TFSI', '1.5 TFSI', '1.8/2.0 TFSI', '1.4 TDI', '1.6 TDI', '2.0 TDI'], codes: ['CAYC', 'CHZD', 'DADA', 'CZEA'] },
    { name: 'A3 (8L)', years: '1996–2003', tipo: 'Turismo', versions: ['1.6 MPI', '1.8 20VT / S3', '1.9 TDI (90/100/110/130 CV)'], codes: ['AGR', 'ALH', 'AHF', 'ASV', 'AXR', 'ASZ', 'AUQ'] },
    { name: 'A3 (8P)', years: '2003–2013', tipo: 'Turismo', versions: ['1.4 TFSI', '1.8 TFSI', '2.0 TFSI / S3', '1.6 TDI', '1.9 TDI (105 CV)', '2.0 TDI (140/170 CV)'], codes: ['BKC', 'BXE', 'BLS', 'BKD', 'BMM', 'BMN', 'CBAB', 'CFFB', 'CAYC', 'CDLC'] },
    { name: 'A3 (8V)', years: '2012–2020', tipo: 'Turismo / PHEV', versions: ['1.0 TFSI', '1.4 TFSI / e-tron', '1.5 TFSI', '2.0 TFSI / S3', '1.6 TDI', '2.0 TDI (150/184 CV)'], codes: ['CLHA', 'DDYA', 'CRBC', 'CRLB', 'CUNA', 'DADA', 'CZEA', 'CJXC'] },
    { name: 'A3 (8Y)', years: '2020–2026', tipo: 'Turismo / MHEV / PHEV', versions: ['1.0/1.5 TFSI / MHEV', '1.4/1.5 TFSIe PHEV', '2.0 TFSI / S3', '2.0 TDI (116/150 CV)'], codes: ['DADA', 'DFYA', 'DFGA', 'DNFC', 'DNUE'] },
    { name: 'A4 (B5)', years: '1994–2001', tipo: 'Turismo', versions: ['1.8 T', '1.9 TDI (90/110/115 CV)', '2.5 V6 TDI'], codes: ['AFN', 'AVG', 'AJM'] },
    { name: 'A4 (B6)', years: '2000–2005', tipo: 'Turismo', versions: ['1.8 T', '1.9 TDI (100/130 CV)', '2.5 V6 TDI'], codes: ['AWX', 'AVF', 'AVB'] },
    { name: 'A4 (B7)', years: '2004–2008', tipo: 'Turismo', versions: ['1.8 T', '2.0 TFSI', '1.9 TDI', '2.0 TDI (140/170 CV)', '2.7 TDI', '3.0 TDI'], codes: ['BLB', 'BRE', 'BPW', 'BRD', 'BKE'] },
    { name: 'A4 (B8)', years: '2007–2015', tipo: 'Turismo', versions: ['1.8 TFSI', '2.0 TFSI', '2.0 TDI (120/136/143/150/163/177/190 CV)', '2.7 TDI', '3.0 TDI'], codes: ['CAGA', 'CAGB', 'CGLC', 'CJCA', 'CNHA', 'CDNC', 'CJEB'] },
    { name: 'A4 (B9)', years: '2015–2025', tipo: 'Turismo / MHEV', versions: ['1.4 TFSI', '2.0 TFSI (35/40/45 TFSI)', '2.0 TDI (30/35/40 TDI)', '3.0 TDI'], codes: ['DETA', 'DEUA', 'DETB', 'DFGA', 'CRTC'] },
    { name: 'A5', years: '2007–2026', tipo: 'Coupé / Sportback', versions: ['1.8 TFSI', '2.0 TFSI', '2.0 TDI', '2.7 TDI', '3.0 TDI'], codes: ['CAGA', 'CGLC', 'CNHA', 'DETA', 'DEUA', 'CDNC', 'CJEB', 'CRCA'] },
    { name: 'A6 (C5)', years: '1997–2004', tipo: 'Turismo', versions: ['1.8 T', '1.9 TDI (110/130 CV)', '2.5 V6 TDI'], codes: ['AFN', 'AWX', 'AVF'] },
    { name: 'A6 (C6)', years: '2004–2011', tipo: 'Turismo', versions: ['2.0 TFSI', '2.0 TDI (140/170 CV)', '2.7 TDI', '3.0 TDI'], codes: ['BLB', 'BRE', 'CAHA', 'BPP', 'BMK', 'CDYA'] },
    { name: 'A6 (C7)', years: '2011–2018', tipo: 'Turismo', versions: ['1.8/2.0 TFSI', '2.0 TDI (150/177/190 CV)', '3.0 TDI (204/245/272/313/320 CV)'], codes: ['CGLC', 'CNHA', 'CRCA', 'CDUC', 'CTEC'] },
    { name: 'A6 (C8)', years: '2018–2026', tipo: 'Turismo / PHEV', versions: ['2.0 TFSI / 50-55 TFSIe', '2.0 TDI (40 TDI 204 CV)', '3.0 TDI (45/50 TDI)'], codes: ['DETA', 'DFBA', 'DDVB'] },
    { name: 'Q2', years: '2016–2026', tipo: 'SUV', versions: ['1.0 TFSI', '1.4 TFSI', '1.5 TFSI', '2.0 TFSI', '1.6 TDI', '2.0 TDI'], codes: ['CHZD', 'CZEA', 'DADA', 'DDYA', 'DFGA'] },
    { name: 'Q3', years: '2011–2026', tipo: 'SUV / PHEV', versions: ['1.4 TFSI', '1.5 TFSI / 45 TFSIe', '2.0 TFSI', '2.0 TDI (140/150/177/184/190 CV)'], codes: ['CFFB', 'CFGC', 'DFGA', 'DADA', 'DNFC'] },
    { name: 'Q5', years: '2008–2026', tipo: 'SUV / PHEV', versions: ['2.0 TFSI / 50-55 TFSIe', '2.0 TDI (143/150/163/177/190/204 CV)', '3.0 TDI'], codes: ['CAGA', 'CGLC', 'CNHA', 'DETA', 'CDNC', 'CRCA'] },
    { name: 'Q7', years: '2005–2026', tipo: 'SUV / PHEV', versions: ['3.0 TFSI / TFSIe', '3.0 TDI (218/231/240/245/272/286 CV)', '4.2 TDI'], codes: ['BUG', 'CASA', 'CRCA', 'CVMD'] },
    { name: 'TT', years: '1998–2023', tipo: 'Deportivo', versions: ['1.8 T / 1.8 TFSI', '2.0 TFSI / TTS', '2.0 TDI (170/184 CV)', '2.5 TFSI TTRS'], codes: ['AUQ', 'CDNC', 'CUNA', 'CJXC', 'EA888'] },
    { name: 'e-tron / Q8 e-tron', years: '2019–2026', tipo: 'Eléctrico EV', versions: ['50 quattro 230/250 kW', '55 quattro 300 kW'], codes: ['EASA / EASB'] },
    { name: 'Q4 e-tron', years: '2021–2026', tipo: 'Eléctrico EV', versions: ['35 / 40 e-tron (125/150 kW)', '45 / 55 quattro (210/250 kW)'], codes: ['EBJA (APP310)', 'APP550'] },
  ],
  Skoda: [
    { name: 'Fabia', years: '1999–2026', tipo: 'Turismo', versions: ['1.0 MPI / TSI', '1.2 TSI', '1.4 16V', '1.4 TDI', '1.5 TSI', '1.6 TDI', '1.9 TDI'], codes: ['ATD', 'AXR', 'ASZ', 'CAYC', 'CHZD', 'DADA'] },
    { name: 'Octavia (1U)', years: '1996–2010', tipo: 'Turismo', versions: ['1.6 MPI', '1.8 20VT / RS', '1.9 SDI / TDI (90/100/110/130 CV)'], codes: ['AGR', 'ALH', 'ASV', 'AXR', 'ASZ', 'AUQ'] },
    { name: 'Octavia (1Z)', years: '2004–2013', tipo: 'Turismo', versions: ['1.4 TSI', '1.6 MPI', '1.8 TSI', '2.0 TSI RS', '1.6 TDI', '1.9 TDI (105 CV)', '2.0 TDI (140/170 CV)'], codes: ['BKC', 'BXE', 'BJB', 'BLS', 'BKD', 'BMM', 'CAYC', 'CAXA'] },
    { name: 'Octavia (5E)', years: '2013–2020', tipo: 'Turismo', versions: ['1.0 TSI', '1.2 TSI', '1.4 TSI', '1.5 TSI', '2.0 TSI RS', '1.6 TDI', '2.0 TDI (150/184 CV)'], codes: ['CLHA', 'DDYA', 'CRLB', 'CUNA', 'CJXC', 'DADA', 'CHZD'] },
    { name: 'Octavia (NX)', years: '2020–2026', tipo: 'Turismo / MHEV / PHEV', versions: ['1.0 TSI / e-TEC', '1.5 TSI / e-TEC', '1.4/1.5 iV PHEV', '2.0 TDI (115/150/200 CV)'], codes: ['DADA', 'DFYA', 'DFGA', 'DGEA'] },
    { name: 'Superb', years: '2001–2026', tipo: 'Turismo / PHEV', versions: ['1.4/1.5 TSI / iV PHEV', '1.8/2.0 TSI', '1.6 TDI', '1.9 TDI', '2.0 TDI (140/150/170/190/200 CV)'], codes: ['AWX', 'AVF', 'CFFB', 'CRLB', 'DFGA', 'DFFA', 'DADA'] },
    { name: 'Kamiq', years: '2019–2026', tipo: 'SUV', versions: ['1.0 TSI (95/110/115 CV)', '1.5 TSI 150 CV', '1.6 TDI 115 CV'], codes: ['CHZD', 'DADA', 'DDYA'] },
    { name: 'Karoq', years: '2017–2026', tipo: 'SUV', versions: ['1.0 TSI', '1.5 TSI', '1.6 TDI', '2.0 TDI (115/150/190 CV)'], codes: ['CHZD', 'DADA', 'DDYA', 'DFFA', 'DFGA'] },
    { name: 'Kodiaq', years: '2016–2026', tipo: 'SUV / PHEV', versions: ['1.4/1.5 TSI / iV PHEV', '2.0 TSI', '2.0 TDI (150/190/200 CV)'], codes: ['DADA', 'DFGA', 'DFFA', 'DFHA', 'DNFC'] },
    { name: 'Scala', years: '2019–2026', tipo: 'Turismo', versions: ['1.0 TSI', '1.5 TSI', '1.6 TDI'], codes: ['CHZD', 'DADA', 'DDYA'] },
    { name: 'Enyaq iV', years: '2021–2026', tipo: 'Eléctrico EV', versions: ['60 / 80 / 85 (132/150/210 kW)', 'RS AWD 220/250 kW'], codes: ['EBJA (APP310)', 'APP550'] },
  ],
  Peugeot: [
    { name: '106', years: '1991–2003', tipo: 'Turismo', versions: ['1.1i', '1.4i', '1.6 16V', '1.5 D'], codes: ['TU1JP', 'TU3JP', 'TU5J4'] },
    { name: '206', years: '1998–2012', tipo: 'Turismo', versions: ['1.1i', '1.4i', '1.6 16V', '2.0 GTI/RC', '1.4 HDi (70 CV)', '1.6 HDi (110 CV)', '1.9 D', '2.0 HDi (90 CV)'], codes: ['TU3JP', 'DV4TD', 'DV6TED4 (9HX/9HZ)', 'DW10TD (RHY)'] },
    { name: '207', years: '2006–2014', tipo: 'Turismo', versions: ['1.4i', '1.4 VTi', '1.6 VTi', '1.6 THP', '1.4 HDi', '1.6 HDi (90/92/110/112 CV)'], codes: ['TU3JP', 'EP6', 'DV4TD', 'DV6TED4 (9HX/9HZ)', 'DV6C'] },
    { name: '208', years: '2012–2026', tipo: 'Turismo / MHEV / EV', versions: ['1.2 PureTech (68/75/82/100/110/130 CV)', '1.2 Hybrid 100/136 CV', '1.4 HDi', '1.5 BlueHDi (100 CV)', '1.6 HDi / BlueHDi (75/92/100/120 CV)', 'e-208 Eléctrico (100/115 kW)'], codes: ['EB2FA', 'HMZ (EB2)', 'EB2DT (HN01/HN05)', 'DV4TD', 'DV5RC (YHZ)', 'DV6FC (BHZ)', 'ZK01 (e-CMP)'] },
    { name: '306', years: '1993–2002', tipo: 'Turismo', versions: ['1.4i', '1.6i', '1.9 TD / D', '2.0 HDi (90 CV)'], codes: ['TU3JP', 'DW10TD (RHY)'] },
    { name: '307', years: '2001–2008', tipo: 'Turismo', versions: ['1.4i', '1.6 16V', '2.0 16V', '1.4 HDi', '1.6 HDi (90/110 CV)', '2.0 HDi (90/110/136 CV)'], codes: ['TU3JP', 'DV4TD', 'DV6TED4 (9HX/9HZ)', 'DW10TD (RHY)', 'DW10ATED (RHS)', 'DW10BTED4 (RHR)'] },
    { name: '308', years: '2007–2026', tipo: 'Turismo / PHEV / EV', versions: ['1.6 VTi', '1.6 THP', '1.2 PureTech (110/130 CV)', '1.2 Hybrid 136 CV', '1.6/1.2 PHEV 180/225 CV', '1.5 BlueHDi (100/130 CV)', '1.6 HDi / BlueHDi (90/92/110/115/120 CV)', '2.0 HDi / BlueHDi (136/150/180 CV)', 'e-308 Eléctrico 115 kW'], codes: ['EP6', 'EB2DT (HN01/HN05)', 'DV5RC (YHZ)', 'DV6TED4 (9HX/9HZ)', 'DV6FC (BHZ)', 'DW10BTED4 (RHR)', 'DW10FC (AHW)', 'ZK01 (e-CMP)'] },
    { name: '406', years: '1995–2004', tipo: 'Turismo', versions: ['1.8/2.0 16V', '2.0 HDi (90/110 CV)', '2.2 HDi (136 CV)'], codes: ['DW10TD (RHY)', 'DW10ATED (RHS)', 'DW12TED4'] },
    { name: '407', years: '2004–2011', tipo: 'Turismo', versions: ['1.8/2.0 16V', '1.6 HDi (110 CV)', '2.0 HDi (136/140 CV)', '2.2 HDi (170 CV)'], codes: ['DV6TED4 (9HX/9HZ)', 'DW10BTED4 (RHR)'] },
    { name: '508', years: '2010–2026', tipo: 'Turismo / PHEV', versions: ['1.6 THP / PureTech 180/225 CV', '1.6 Hybrid PHEV 225/360 CV', '1.5 BlueHDi 130 CV', '1.6 HDi / e-HDi (112/115/120 CV)', '2.0 HDi / BlueHDi (140/150/163/180 CV)'], codes: ['EP6', 'DV5RC (YHZ)', 'DV6FC (BHZ)', 'DW10BTED4 (RHR)', 'DW10FC (AHW)'] },
    { name: '2008', years: '2013–2026', tipo: 'SUV / MHEV / EV', versions: ['1.2 PureTech (82/100/110/130 CV)', '1.2 Hybrid 136 CV', '1.5 BlueHDi (100/110/130 CV)', '1.6 HDi / BlueHDi (75/92/100/120 CV)', 'e-2008 Eléctrico (100/115 kW)'], codes: ['EB2FA', 'EB2DT (HN01/HN05)', 'DV5RC (YHZ)', 'DV6FC (BHZ)', 'ZK01 (e-CMP)'] },
    { name: '3008', years: '2009–2026', tipo: 'SUV / PHEV / EV', versions: ['1.6 VTi / THP', '1.2 PureTech 130 CV / Hybrid 136 CV', '1.6 Hybrid PHEV (225/300 CV)', '1.5 BlueHDi 130 CV', '1.6 HDi / BlueHDi (110/115/120 CV)', '2.0 HDi / BlueHDi (150/180 CV)', 'e-3008 Eléctrico'], codes: ['EP6', 'EB2DT (HN01/HN05)', 'DV5RC (YHZ)', 'DV6TED4 (9HX/9HZ)', 'DV6FC (BHZ)', 'DW10FC (AHW)'] },
    { name: '5008', years: '2009–2026', tipo: 'SUV / Monovolumen', versions: ['1.2 PureTech 130 CV / Hybrid 136 CV', '1.6 THP', '1.5 BlueHDi 130 CV', '1.6 HDi / BlueHDi', '2.0 HDi / BlueHDi (150/180 CV)'], codes: ['EP6', 'EB2DT (HN01/HN05)', 'DV5RC (YHZ)', 'DV6FC (BHZ)', 'DW10FC (AHW)'] },
    { name: 'Partner', years: '1996–2026', tipo: 'Furgoneta comercial', versions: ['1.4i', '1.2 PureTech 110 CV', '1.5 BlueHDi (75/100/130 CV)', '1.6 HDi (75/90/92/100/110/120 CV)', '1.9 D', '2.0 HDi 90 CV', 'e-Partner Eléctrico'], codes: ['TU3JP', 'DV5RC (YHZ)', 'DV6TED4 (9HX/9HZ)', 'DV6FC (BHZ)', 'DW10TD (RHY)'] },
    { name: 'Rifter', years: '2018–2026', tipo: 'Furgoneta / Mixto', versions: ['1.2 PureTech (110/130 CV)', '1.5 BlueHDi (75/100/130 CV)', 'e-Rifter Eléctrico 100 kW'], codes: ['EB2DT (HN01/HN05)', 'DV5RC (YHZ)', 'ZK01 (e-CMP)'] },
    { name: 'Expert', years: '1995–2026', tipo: 'Furgoneta comercial', versions: ['1.5 BlueHDi (100/120 CV)', '1.6 HDi / BlueHDi (90/95/115 CV)', '2.0 HDi / BlueHDi (120/136/145/150/180 CV)', 'e-Expert Eléctrico 100 kW'], codes: ['DV5RC (YHZ)', 'DV6TED4 (9HX/9HZ)', 'DW10BTED4 (RHR)', 'DW10FC (AHW)'] },
    { name: 'Boxer', years: '1994–2026', tipo: 'Furgoneta comercial', versions: ['2.0 BlueHDi (110/130/160 CV)', '2.2 HDi / BlueHDi (100/120/140/150/165/180 CV)', '2.8 / 3.0 HDi', 'e-Boxer Eléctrico'], codes: ['4HU / 4HH (Puma 2.2 HDi)', 'DW10FC (AHW)', 'F1CE0481D'] },
  ],
  Citroën: [
    { name: 'Saxo', years: '1996–2003', tipo: 'Turismo', versions: ['1.1i', '1.4i', '1.6 VTS', '1.5 D'], codes: ['TU1JP', 'TU3JP', 'TU5J4'] },
    { name: 'Xsara', years: '1997–2006', tipo: 'Turismo', versions: ['1.4i', '1.6 16V', '1.9 D / TD', '2.0 HDi (90/110 CV)'], codes: ['TU3JP', 'DW10TD (RHY)', 'DW10ATED (RHS)'] },
    { name: 'Xsara Picasso', years: '1999–2010', tipo: 'Monovolumen', versions: ['1.6i / 16V', '1.8 16V', '1.6 HDi (90/92/110 CV)', '2.0 HDi (90 CV)'], codes: ['DV6TED4 (9HX/9HZ)', 'DW10TD (RHY)'] },
    { name: 'C1', years: '2005–2022', tipo: 'Turismo', versions: ['1.0i / VTi (68/72 CV)', '1.2 PureTech 82 CV', '1.4 HDi 54 CV'], codes: ['1KR-FE', 'EB2FA', 'DV4TD'] },
    { name: 'C2', years: '2003–2009', tipo: 'Turismo', versions: ['1.1i', '1.4i', '1.6 VTS', '1.4 HDi (70 CV)', '1.6 HDi (110 CV)'], codes: ['TU3JP', 'DV4TD', 'DV6TED4 (9HX/9HZ)'] },
    { name: 'C3', years: '2002–2026', tipo: 'Turismo / EV', versions: ['1.1i', '1.4i / VTi', '1.2 PureTech (68/82/100/110 CV)', '1.2 Hybrid 100 CV', '1.4 HDi', '1.5 BlueHDi 100 CV', '1.6 HDi / BlueHDi (75/90/92/100 CV)', 'ë-C3 Eléctrico 83 kW'], codes: ['TU3JP', 'EB2FA', 'HMZ (EB2)', 'EB2DT (HN01/HN05)', 'DV4TD', 'DV5RC (YHZ)', 'DV6TED4 (9HX/9HZ)', 'DV6FC (BHZ)'] },
    { name: 'C3 Aircross', years: '2017–2026', tipo: 'SUV / EV', versions: ['1.2 PureTech (82/110/130 CV)', '1.2 Hybrid 136 CV', '1.5 BlueHDi (100/110/120 CV)', '1.6 BlueHDi 100 CV', 'ë-C3 Aircross Eléctrico'], codes: ['EB2FA', 'EB2DT (HN01/HN05)', 'DV5RC (YHZ)', 'DV6FC (BHZ)'] },
    { name: 'C4', years: '2004–2026', tipo: 'Turismo / EV', versions: ['1.4/1.6 VTi', '1.6 THP', '1.2 PureTech (100/110/130 CV)', '1.2 Hybrid 136 CV', '1.5 BlueHDi (110/130 CV)', '1.6 HDi / BlueHDi (90/92/110/115/120 CV)', '2.0 HDi (136/150 CV)', 'ë-C4 Eléctrico (100/115 kW)'], codes: ['EP6', 'EB2DT (HN01/HN05)', 'DV5RC (YHZ)', 'DV6TED4 (9HX/9HZ)', 'DV6FC (BHZ)', 'DW10BTED4 (RHR)', 'ZK01 (e-CMP)'] },
    { name: 'C4 Cactus', years: '2014–2021', tipo: 'Turismo', versions: ['1.2 PureTech (82/110/130 CV)', '1.5 BlueHDi 100 CV', '1.6 HDi / BlueHDi (92/100 CV)'], codes: ['EB2FA', 'HMZ (EB2)', 'EB2DT (HN01/HN05)', 'DV5RC (YHZ)', 'DV6FC (BHZ)'] },
    { name: 'C4 Picasso / SpaceTourer', years: '2006–2022', tipo: 'Monovolumen', versions: ['1.6 VTi / THP', '1.2 PureTech 130 CV', '1.5 BlueHDi 130 CV', '1.6 HDi / BlueHDi (110/115/120 CV)', '2.0 HDi / BlueHDi (136/150/163 CV)'], codes: ['EP6', 'EB2DT (HN01/HN05)', 'DV5RC (YHZ)', 'DV6TED4 (9HX/9HZ)', 'DV6FC (BHZ)', 'DW10BTED4 (RHR)', 'DW10FC (AHW)'] },
    { name: 'C5', years: '2001–2017', tipo: 'Turismo', versions: ['1.6 THP', '1.6 HDi / e-HDi (110/115 CV)', '2.0 HDi (110/136/140/150/163/180 CV)', '2.2 HDi'], codes: ['EP6', 'DV6TED4 (9HX/9HZ)', 'DW10TD (RHY)', 'DW10BTED4 (RHR)', 'DW10FC (AHW)'] },
    { name: 'C5 Aircross', years: '2018–2026', tipo: 'SUV / PHEV', versions: ['1.2 PureTech 130 CV / Hybrid 136 CV', '1.6 Hybrid PHEV (180/225 CV)', '1.5 BlueHDi 130 CV', '2.0 BlueHDi 180 CV'], codes: ['EB2DT (HN01/HN05)', 'EP6', 'DV5RC (YHZ)', 'DW10FC (AHW)'] },
    { name: 'C-Elysée', years: '2012–2021', tipo: 'Turismo', versions: ['1.2 PureTech 82 CV', '1.6 VTi 115 CV', '1.5 BlueHDi 100 CV', '1.6 HDi / BlueHDi (92/100 CV)'], codes: ['EB2FA', 'HMZ (EB2)', 'DV5RC (YHZ)', 'DV6FC (BHZ)'] },
    { name: 'Berlingo', years: '1996–2026', tipo: 'Furgoneta comercial', versions: ['1.4i', '1.2 PureTech 110 CV', '1.5 BlueHDi (75/100/130 CV)', '1.6 HDi / BlueHDi (75/90/92/100/110/120 CV)', '1.9 D', '2.0 HDi 90 CV', 'ë-Berlingo Eléctrico'], codes: ['TU3JP', 'DV5RC (YHZ)', 'DV6TED4 (9HX/9HZ)', 'DV6FC (BHZ)', 'DW10TD (RHY)', 'ZK01 (e-CMP)'] },
    { name: 'Jumpy', years: '1995–2026', tipo: 'Furgoneta comercial', versions: ['1.5 BlueHDi (100/120 CV)', '1.6 HDi / BlueHDi (90/95/115 CV)', '2.0 HDi / BlueHDi (120/136/145/150/180 CV)', 'ë-Jumpy Eléctrico'], codes: ['DV5RC (YHZ)', 'DV6TED4 (9HX/9HZ)', 'DW10BTED4 (RHR)', 'DW10FC (AHW)'] },
    { name: 'Jumper', years: '1994–2026', tipo: 'Furgoneta comercial', versions: ['2.0 BlueHDi (110/130/160 CV)', '2.2 HDi / BlueHDi (100/120/140/150/165/180 CV)', '2.8 / 3.0 HDi', 'ë-Jumper Eléctrico'], codes: ['4HU / 4HH (Puma 2.2 HDi)', 'DW10FC (AHW)', 'F1CE0481D'] },
  ],
  DS: [
    { name: 'DS 3', years: '2010–2026', tipo: 'Turismo / SUV / EV', versions: ['1.6 VTi / THP', '1.2 PureTech (82/110/130 CV)', '1.5 BlueHDi (100/130 CV)', '1.6 HDi / BlueHDi (92/100/120 CV)', 'E-Tense Eléctrico'], codes: ['EP6', 'EB2FA', 'EB2DT (HN01/HN05)', 'DV5RC (YHZ)', 'DV6FC (BHZ)', 'ZK01 (e-CMP)'] },
    { name: 'DS 4', years: '2011–2026', tipo: 'Turismo / PHEV', versions: ['1.2 PureTech 130 CV', '1.6 PureTech / E-Tense PHEV 225 CV', '1.5 BlueHDi 130 CV', '1.6 HDi / BlueHDi', '2.0 HDi / BlueHDi (150/180 CV)'], codes: ['EP6', 'EB2DT (HN01/HN05)', 'DV5RC (YHZ)', 'DV6FC (BHZ)', 'DW10FC (AHW)'] },
    { name: 'DS 5', years: '2011–2018', tipo: 'Turismo / Híbrido', versions: ['1.6 THP', '1.6 HDi / BlueHDi', '2.0 HDi / BlueHDi / Hybrid4'], codes: ['EP6', 'DV6FC (BHZ)', 'DW10FC (AHW)'] },
    { name: 'DS 7', years: '2018–2026', tipo: 'SUV / PHEV', versions: ['1.6 PureTech', 'E-Tense PHEV (225/300/360 CV)', '1.5 BlueHDi 130 CV', '2.0 BlueHDi 180 CV'], codes: ['EP6', 'DV5RC (YHZ)', 'DW10FC (AHW)'] },
  ],
  Renault: [
    { name: 'Clio II', years: '1998–2012', tipo: 'Turismo', versions: ['1.2 16V', '1.4 / 1.6 16V', '1.5 dCi (65/80/85/100 CV)', '1.9 D / dTi'], codes: ['D4F', 'K4M', 'K9K', 'F8Q', 'F9Q'] },
    { name: 'Clio III', years: '2005–2014', tipo: 'Turismo', versions: ['1.2 16V / TCe', '1.6 16V', '2.0 RS', '1.5 dCi (70/85/90/105 CV)'], codes: ['D4F', 'K4M', 'K9K'] },
    { name: 'Clio IV', years: '2012–2020', tipo: 'Turismo', versions: ['0.9 TCe (75/90 CV)', '1.2 TCe 120 CV', '1.5 dCi (75/90/110 CV)'], codes: ['H4Bt', 'H5Ft', 'K9K 608', 'K9K 636'] },
    { name: 'Clio V', years: '2019–2026', tipo: 'Turismo / Híbrido', versions: ['1.0 SCe / TCe (65/90/100 CV)', '1.3 TCe 130/140 CV', '1.6 E-Tech Full Hybrid 145 CV', '1.5 Blue dCi (85/115 CV)'], codes: ['H4D', 'H5H', 'K9K', 'H4M'] },
    { name: 'Mégane II', years: '2002–2009', tipo: 'Turismo', versions: ['1.4 / 1.6 16V', '1.5 dCi (85/100/105 CV)', '1.9 dCi (120/130 CV)', '2.0 dCi 150 CV'], codes: ['K4M', 'K9K', 'F9Q', 'M9R'] },
    { name: 'Mégane III', years: '2008–2016', tipo: 'Turismo', versions: ['1.2 TCe', '1.4 TCe', '1.6 16V', '1.5 dCi (90/95/110 CV)', '1.6 dCi 130 CV', '1.9 dCi 130 CV', '2.0 dCi'], codes: ['K4M', 'H5Ft', 'K9K 636', 'R9M', 'F9Q', 'M9R'] },
    { name: 'Mégane IV', years: '2016–2024', tipo: 'Turismo / PHEV', versions: ['1.2 TCe', '1.3 TCe (115/140/160 CV)', '1.6 E-Tech PHEV 160 CV', '1.5 dCi / Blue dCi (90/110/115 CV)', '1.6 dCi 130 CV'], codes: ['H5Ft', 'H5H', 'K9K', 'R9M', 'H4M'] },
    { name: 'Mégane E-Tech', years: '2022–2026', tipo: 'Eléctrico EV', versions: ['Eléctrico EV40 96 kW', 'Eléctrico EV60 160 kW (220 CV)'], codes: ['5AQ / e-PT160'] },
    { name: 'Captur', years: '2013–2026', tipo: 'SUV / Híbrido', versions: ['0.9 TCe 90 CV', '1.0 TCe 90/100 CV', '1.3 TCe 130/140/160 CV', '1.6 E-Tech Hybrid / PHEV', '1.5 dCi / Blue dCi (90/95/110/115 CV)'], codes: ['H4Bt', 'H4D', 'H5H', 'K9K', 'H4M'] },
    { name: 'Scénic / Grand Scénic', years: '1996–2026', tipo: 'Monovolumen / EV', versions: ['1.6 16V', '1.3 TCe', '1.5 dCi (95/110 CV)', '1.6 dCi 130 CV', '1.9 dCi', 'Scénic E-Tech EV'], codes: ['K4M', 'K9K', 'R9M', 'F9Q', 'H5H'] },
    { name: 'Kadjar / Austral', years: '2015–2026', tipo: 'SUV / Híbrido', versions: ['1.2/1.3 TCe', '1.2 E-Tech Full Hybrid 200 CV', '1.5 dCi 110/115 CV', '1.6 dCi 130 CV', '1.7 Blue dCi 150 CV'], codes: ['H5H', 'K9K', 'R9M', 'R9N'] },
    { name: 'Arkana', years: '2021–2026', tipo: 'SUV / Híbrido', versions: ['1.3 TCe MHEV (140/160 CV)', '1.6 E-Tech Full Hybrid 145 CV'], codes: ['H5H', 'H4M'] },
    { name: 'Kangoo', years: '1997–2026', tipo: 'Furgoneta comercial', versions: ['1.2 TCe / 1.3 TCe', '1.5 dCi / Blue dCi (75/90/95/110/115 CV)', '1.9 D / dTi', 'E-Tech Eléctrico'], codes: ['K9K', 'H5H', 'F8Q'] },
    { name: 'Trafic', years: '2001–2026', tipo: 'Furgoneta comercial', versions: ['1.6 dCi (95/120/125/145 CV)', '1.9 dCi (80/100 CV)', '2.0 dCi / Blue dCi (115/130/150/170 CV)'], codes: ['F9Q', 'M9R', 'R9M'] },
    { name: 'Master', years: '1998–2026', tipo: 'Furgoneta comercial', versions: ['2.2 / 2.5 dCi', '2.3 dCi / Blue dCi (110/130/145/165/180 CV)', 'E-Tech Eléctrico'], codes: ['G9U', 'M9T'] },
    { name: 'Zoe', years: '2013–2024', tipo: 'Eléctrico EV', versions: ['R90 / Q90 (65/68 kW)', 'R110 / R135 (80/100 kW)'], codes: ['5AM / 5AQ'] },
  ],
  Dacia: [
    { name: 'Sandero', years: '2008–2026', tipo: 'Turismo / GLP', versions: ['1.2 16V', '0.9 TCe 90 CV', '1.0 SCe / TCe / ECO-G 100 CV', '1.5 dCi / Blue dCi (75/90/95 CV)'], codes: ['D4F', 'H4Bt', 'H4D', 'K9K'] },
    { name: 'Duster', years: '2010–2026', tipo: 'SUV / Híbrido', versions: ['1.6 16V', '1.0 TCe ECO-G 100 CV', '1.2/1.3 TCe (125/130/150 CV)', '1.6 Hybrid 140 CV', '1.5 dCi / Blue dCi (90/110/115 CV)'], codes: ['K4M', 'H4D', 'H5H', 'K9K', 'H4M'] },
    { name: 'Jogger', years: '2022–2026', tipo: 'Familiar / Híbrido', versions: ['1.0 TCe 110 CV', '1.0 ECO-G 100 CV GLP', '1.6 Hybrid 140 CV'], codes: ['H5D', 'H4D', 'H4M'] },
    { name: 'Logan / Dokker / Lodgy', years: '2004–2023', tipo: 'Turismo / Comercial', versions: ['1.2 / 1.6 MPI', '0.9 TCe / 1.3 TCe', '1.5 dCi (75/90/110/115 CV)'], codes: ['K7M', 'H4Bt', 'K9K'] },
    { name: 'Spring', years: '2021–2026', tipo: 'Eléctrico EV', versions: ['Eléctrico 33 kW (45 CV)', 'Eléctrico 48 kW (65 CV)'], codes: ['4DB'] },
  ],
  Ford: [
    { name: 'Fiesta', years: '1995–2023', tipo: 'Turismo', versions: ['1.25 / 1.4 16V', '1.0 EcoBoost (100/125/140/155 CV)', '1.4 TDCi', '1.5 TDCi (75/85/95/120 CV)', '1.6 TDCi (90/95 CV)'], codes: ['M1DA', 'SFJA', 'DV4TD', 'G8DA', 'XWDA', 'T3JA'] },
    { name: 'Focus', years: '1998–2025', tipo: 'Turismo / MHEV', versions: ['1.6 Ti-VCT', '1.0 EcoBoost (100/125/155 CV)', '1.5 EcoBoost', '1.5 TDCi / EcoBlue (95/120 CV)', '1.6 TDCi (90/109/115 CV)', '1.8 TDCi (115 CV)', '2.0 TDCi (136/150/185 CV)'], codes: ['M1DA', 'SFJA', 'G8DA', 'DV6TED4 (9HX/9HZ)', 'XWDA', 'KKDA', 'T7DB'] },
    { name: 'Mondeo', years: '1996–2022', tipo: 'Turismo / Híbrido', versions: ['1.5 / 2.0 EcoBoost', '2.0 HEV Híbrido 187 CV', '1.6 TDCi', '1.8 TDCi', '2.0 TDCi / EcoBlue (140/150/180/190 CV)'], codes: ['G8DA', 'T7DB', 'QXBA', 'UFBA'] },
    { name: 'Kuga', years: '2008–2026', tipo: 'SUV / Híbrido / PHEV', versions: ['1.5 EcoBoost', '2.5 FHEV / PHEV (190/225/243 CV)', '1.5 EcoBlue 120 CV', '2.0 TDCi / EcoBlue (136/140/150/180/190 CV)'], codes: ['T7DB', 'UFDA', 'BGGA'] },
    { name: 'Puma', years: '2019–2026', tipo: 'SUV / MHEV / EV', versions: ['1.0 EcoBoost mHEV (125/155/170 CV)', '1.5 EcoBlue 120 CV', 'Puma Gen-E Eléctrico'], codes: ['M1DA', 'B7JA', 'XWDA'] },
    { name: 'C-Max / S-Max / Galaxy', years: '2003–2023', tipo: 'Monovolumen', versions: ['1.0 / 1.5 EcoBoost', '1.6 TDCi', '1.5 TDCi', '2.0 TDCi (140/150/180 CV)'], codes: ['G8DA', 'XWDA', 'T7DB', 'UFBA'] },
    { name: 'Transit Connect / Courier', years: '2002–2026', tipo: 'Furgoneta comercial', versions: ['1.0 EcoBoost', '1.5 TDCi / EcoBlue (75/100/120 CV)', '1.6 / 1.8 TDCi'], codes: ['XWDA', 'UGCA', 'KKDA'] },
    { name: 'Transit / Transit Custom', years: '2000–2026', tipo: 'Furgoneta comercial', versions: ['2.0 EcoBlue (105/130/150/170 CV)', '2.2 TDCi (100/125/140/155 CV)', '2.4 TDCi', 'E-Transit Eléctrico'], codes: ['YMFS', 'YLFS', 'CYFA', 'DRFA', 'CVRA'] },
    { name: 'Mustang Mach-E', years: '2021–2026', tipo: 'Eléctrico EV', versions: ['RWD (198/216 kW)', 'AWD / GT (258/358 kW)'], codes: ['MACH-E EV'] },
  ],
  Opel: [
    { name: 'Corsa', years: '1993–2026', tipo: 'Turismo / EV', versions: ['1.2 / 1.4 Twinport', '1.2 Turbo (100/130 CV)', '1.3 CDTi (75/90/95 CV)', '1.5 D (102 CV)', '1.7 CDTi', 'Corsa-e Eléctrico (100/115 kW)'], codes: ['Z12XEP', '199A2000', 'A13DTE', 'DV5RC (YHZ)', 'EB2DT (HN01/HN05)', 'ZK01 (e-CMP)'] },
    { name: 'Astra', years: '1998–2026', tipo: 'Turismo / PHEV / EV', versions: ['1.4 / 1.6 16V', '1.2 / 1.4 Turbo', '1.5 / 1.6 PHEV', '1.5 D', '1.6 CDTi (110/136 CV)', '1.7 CDTi (100/110/125/130 CV)', '1.9 CDTi (120/150 CV)', '2.0 CDTi'], codes: ['Z17DTH', 'A17DTR', 'B16DTH', 'Z19DTH', 'DV5RC (YHZ)', 'EB2DT (HN01/HN05)'] },
    { name: 'Insignia', years: '2008–2022', tipo: 'Turismo', versions: ['1.5 / 2.0 Turbo', '1.6 CDTi (136 CV)', '2.0 CDTi (130/140/160/170/195 CV)'], codes: ['A20DTH', 'B20DTH', 'B16DTH'] },
    { name: 'Mokka', years: '2012–2026', tipo: 'SUV / EV', versions: ['1.4 Turbo', '1.2 Turbo (100/130/136 CV)', '1.5 D 110 CV', '1.6 CDTi (110/136 CV)', '1.7 CDTi 130 CV', 'Mokka-e Eléctrico'], codes: ['A17DTS', 'B16DTH', 'EB2DT (HN01/HN05)', 'DV5RC (YHZ)', 'ZK01 (e-CMP)'] },
    { name: 'Zafira / Crossland / Grandland', years: '1999–2026', tipo: 'SUV / Monovolumen', versions: ['1.2 Turbo', '1.5 D', '1.6 CDTi', '1.7 CDTi', '1.9 CDTi', '2.0 CDTi'], codes: ['Z19DTH', 'A17DTR', 'B16DTH', 'A20DTH', 'DV5RC (YHZ)'] },
    { name: 'Combo', years: '2001–2026', tipo: 'Furgoneta comercial', versions: ['1.3 CDTi', '1.5 D (75/100/130 CV)', '1.6 CDTi', '1.7 CDTi', 'Combo-e Eléctrico'], codes: ['199A2000', 'DV5RC (YHZ)', 'ZK01 (e-CMP)'] },
    { name: 'Vivaro / Movano', years: '2001–2026', tipo: 'Furgoneta comercial', versions: ['1.5 D / 1.6 CDTi', '1.9 / 2.0 CDTi / BlueHDi (120/145/180 CV)', '2.2 / 2.3 CDTi / BlueHDi', 'Eléctrico'], codes: ['M9R', 'R9M', 'DW10FC (AHW)', 'M9T', '4HU / 4HH (Puma 2.2 HDi)'] },
  ],
  BMW: [
    { name: 'Serie 1 (E87/F20/F40)', years: '2004–2026', tipo: 'Turismo', versions: ['116i / 118i / 120i / M135i', '116d (116 CV)', '118d (122/143/150 CV)', '120d (163/177/184/190 CV)'], codes: ['M47D20', 'N47D20C', 'B47D20', 'B38', 'B48'] },
    { name: 'Serie 3 (E46)', years: '1998–2006', tipo: 'Turismo', versions: ['318i / 320i / 330i', '320d (136/150 CV)', '330d (184/204 CV)'], codes: ['M47D20', 'M57D30'] },
    { name: 'Serie 3 (E90)', years: '2005–2013', tipo: 'Turismo', versions: ['318i / 320i / 325i', '318d (122/143 CV)', '320d (163/177/184 CV)', '330d (231/245 CV)'], codes: ['M47D20', 'N47D20C', 'N57D30'] },
    { name: 'Serie 3 (F30/G20)', years: '2012–2026', tipo: 'Turismo / PHEV', versions: ['318i / 320i / 330e PHEV', '318d (143/150 CV)', '320d (184/190 CV)', '330d (258/286 CV)'], codes: ['N47D20C', 'B47D20', 'B48', 'B57D30'] },
    { name: 'Serie 5 (E60/F10/G30)', years: '2003–2026', tipo: 'Turismo / PHEV', versions: ['520d (163/177/184/190/197 CV)', '525d / 530d (218/235/258/265/286 CV)', '530e PHEV'], codes: ['M47D20', 'N47D20C', 'B47D20', 'M57D30', 'N57D30', 'B57D30'] },
    { name: 'X1 / X3 / X5', years: '2004–2026', tipo: 'SUV / PHEV', versions: ['sDrive18d / xDrive20d (150/177/184/190 CV)', 'xDrive30d (258/286 CV)', 'xDrive25e / 30e / 45e PHEV'], codes: ['N47D20C', 'B47D20', 'N57D30', 'B57D30', 'B48'] },
    { name: 'i3 / i4 / iX1 / iX3', years: '2013–2026', tipo: 'Eléctrico EV', versions: ['i3 (125/135 kW)', 'i4 eDrive35/40 (210/250 kW)', 'iX1 / iX3 (210/230 kW)'], codes: ['IB1 / eDrive Gen5'] },
  ],
  MINI: [
    { name: 'Cooper / One (R50/R56/F56)', years: '2001–2026', tipo: 'Turismo / EV', versions: ['One / Cooper 1.6 / 1.5 Turbo', 'Cooper S 2.0', 'One D / Cooper D (90/112/116 CV)', 'Cooper SD', 'Cooper SE Eléctrico'], codes: ['DV6TED4 (9HX/9HZ)', 'N47D20C', 'B37', 'B38', 'B48'] },
    { name: 'Countryman / Clubman', years: '2008–2026', tipo: 'SUV / PHEV', versions: ['Cooper 1.5', 'Cooper S / SE PHEV', 'Cooper D / SD (112/150/190 CV)'], codes: ['N47D20C', 'B47D20', 'B38', 'B48'] },
  ],
  'Mercedes-Benz': [
    { name: 'Clase A (W169/W176/W177)', years: '2004–2026', tipo: 'Turismo / PHEV', versions: ['A180 / A200 / A250e PHEV', 'A180 CDI / d (109/116 CV)', 'A200 CDI / d (136/150 CV)'], codes: ['OM607', 'OM608', 'OM651', 'OM654', 'M282'] },
    { name: 'Clase B', years: '2005–2026', tipo: 'Monovolumen', versions: ['B180 / B200', 'B180 CDI / d (109/116 CV)', 'B200 CDI / d (136/150 CV)'], codes: ['OM607', 'OM651', 'OM654', 'M282'] },
    { name: 'Clase C (W203/W204/W205/W206)', years: '2000–2026', tipo: 'Turismo / PHEV', versions: ['C180 / C200 / C300e PHEV', 'C200 CDI / d (122/136/163 CV)', 'C220 CDI / d (143/150/170/194/200 CV)', 'C250 / C300 d'], codes: ['OM646', 'OM651', 'OM654', 'OM626'] },
    { name: 'Clase E', years: '1996–2026', tipo: 'Turismo / PHEV', versions: ['E200 / E220 CDI / d (150/170/194/197 CV)', 'E300de PHEV', 'E320 / E350 CDI'], codes: ['OM646', 'OM651', 'OM654', 'OM642'] },
    { name: 'GLA / GLC', years: '2013–2026', tipo: 'SUV / PHEV', versions: ['180d / 200d / 220d (116/136/150/170/194 CV)', '300e / 300de PHEV'], codes: ['OM607', 'OM651', 'OM654'] },
    { name: 'Vito', years: '1996–2026', tipo: 'Furgoneta comercial', versions: ['109/111 CDI (88/109/114 CV)', '114/116/119 CDI (136/163/190 CV)', 'eVito Eléctrico'], codes: ['OM646', 'OM622', 'OM651', 'OM654'] },
    { name: 'Sprinter', years: '1995–2026', tipo: 'Furgoneta comercial', versions: ['211/311/314/316/317/319 CDI', 'eSprinter Eléctrico'], codes: ['OM646', 'OM651', 'OM654', 'OM642'] },
    { name: 'Citan', years: '2012–2026', tipo: 'Furgoneta comercial', versions: ['108/109/110/111/112 CDI', 'eCitan Eléctrico'], codes: ['OM607', 'OM608', 'K9K'] },
    { name: 'EQA / EQB / EQC', years: '2019–2026', tipo: 'Eléctrico EV', versions: ['EQA 250 / 300 / 350', 'EQB 250+ / 350'], codes: ['eATS'] },
  ],
  Toyota: [
    { name: 'Yaris', years: '1999–2026', tipo: 'Turismo / Híbrido', versions: ['1.0 / 1.3 / 1.5 VVT-i', '1.4 D-4D (75/90 CV)', '1.5 Hybrid (100/116/130 CV)'], codes: ['1KR-FE', '1ND-TV', '1NZ-FXE', 'M15A-FXE'] },
    { name: 'Corolla / Auris', years: '2001–2026', tipo: 'Turismo / Híbrido', versions: ['1.4 D-4D 90 CV', '2.0 D-4D (116/126 CV)', '1.8 Hybrid (122/136/140 CV)', '2.0 Hybrid (184/196 CV)'], codes: ['1ND-TV', '1AD-FTV', '2ZR-FXE', 'M20A-FXS'] },
    { name: 'C-HR', years: '2016–2026', tipo: 'SUV / Híbrido / PHEV', versions: ['1.8 Hybrid (122/140 CV)', '2.0 Hybrid (184/196 CV)', '2.0 Plug-in Hybrid 223 CV'], codes: ['2ZR-FXE', 'M20A-FXS'] },
    { name: 'RAV4', years: '1996–2026', tipo: 'SUV / Híbrido / PHEV', versions: ['2.0 D-4D / 2.2 D-4D', '2.5 Hybrid (197/218/222 CV)', '2.5 Plug-in Hybrid 306 CV'], codes: ['1AD-FTV', '2AD-FTV', '2AR-FXE', 'A25A-FXS'] },
    { name: 'Avensis / Prius', years: '1997–2026', tipo: 'Turismo / Híbrido', versions: ['2.0 D-4D / 2.2 D-4D', '1.8 Hybrid (122/136 CV)', '2.0 PHEV'], codes: ['1AD-FTV', '2AD-FTV', '2ZR-FXE'] },
    { name: 'Hilux / Land Cruiser', years: '1995–2026', tipo: 'Todoterreno / Pick-up', versions: ['2.4 D-4D 150 CV', '2.5 / 3.0 D-4D', '2.8 D-4D 204 CV'], codes: ['2KD-FTV', '1KD-FTV', '2GD-FTV', '1GD-FTV'] },
    { name: 'Proace / Proace City', years: '2013–2026', tipo: 'Furgoneta comercial', versions: ['1.5 D (100/130 CV)', '1.6 D', '2.0 D (145/180 CV)', 'Proace Electric'], codes: ['DV5RC (YHZ)', 'DV6FC (BHZ)', 'DW10FC (AHW)'] },
    { name: 'bZ4X', years: '2022–2026', tipo: 'Eléctrico EV', versions: ['Eléctrico 150 kW FWD', 'Eléctrico 160 kW AWD'], codes: ['1XM'] },
  ],
  Nissan: [
    { name: 'Qashqai', years: '2007–2026', tipo: 'SUV / Híbrido', versions: ['1.2 DIG-T', '1.3 DIG-T MHEV (140/158 CV)', '1.5 e-Power 190 CV', '1.5 dCi (106/110/115 CV)', '1.6 dCi 130 CV', '2.0 dCi 150 CV'], codes: ['K9K', 'R9M', 'M9R', 'H5H', 'KR15DDT'] },
    { name: 'Juke', years: '2010–2026', tipo: 'SUV / Híbrido', versions: ['1.6i / DIG-T', '1.0 DIG-T 114 CV', '1.6 Hybrid 143 CV', '1.5 dCi 110 CV'], codes: ['K9K', 'HR10DDT', 'H4M'] },
    { name: 'Micra / Note / Pulsar', years: '1998–2023', tipo: 'Turismo', versions: ['1.0 / 1.2i', '0.9 IG-T / 1.0 IG-T', '1.5 dCi (86/90/110 CV)'], codes: ['K9K', 'H4Bt'] },
    { name: 'X-Trail / Navara', years: '2001–2026', tipo: 'SUV / Pick-up', versions: ['1.6 dCi 130 CV', '2.0 dCi', '2.3 dCi (163/190 CV)', '2.5 dCi', '1.5 e-Power 204/213 CV'], codes: ['R9M', 'M9R', 'YS23'] },
    { name: 'NV200 / Townstar / Primastar', years: '2009–2026', tipo: 'Furgoneta comercial', versions: ['1.5 dCi (90/110 CV)', '1.3 TCe', '2.0 dCi', 'e-NV200 / Townstar EV'], codes: ['K9K', 'M9R', 'H5H'] },
    { name: 'Leaf / Ariya', years: '2011–2026', tipo: 'Eléctrico EV', versions: ['Leaf 40/62 kWh (110/160 kW)', 'Ariya 63/87 kWh (160/225 kW)'], codes: ['EM57'] },
  ],
  Honda: [
    { name: 'Civic', years: '1996–2026', tipo: 'Turismo / Híbrido', versions: ['1.0 VTEC Turbo 126 CV', '1.5 VTEC Turbo 182 CV', '2.0 i-MMD e:HEV 184 CV', '1.6 i-DTEC 120 CV', '2.2 i-CTDi / i-DTEC (140/150 CV)'], codes: ['N16A1', 'N22A2', 'P10A2', 'L15B7', 'LFC'] },
    { name: 'CR-V / HR-V', years: '1997–2026', tipo: 'SUV / Híbrido', versions: ['1.5 i-MMD e:HEV 131 CV', '2.0 i-MMD e:HEV / e:PHEV 184 CV', '1.6 i-DTEC (120/160 CV)', '2.2 i-CTDi / i-DTEC'], codes: ['N16A1', 'N22A2', 'LFB'] },
    { name: 'Jazz', years: '2002–2026', tipo: 'Turismo / Híbrido', versions: ['1.2 / 1.4 i-VTEC', '1.5 i-MMD e:HEV (109/122 CV)'], codes: ['L13A', 'LEB'] },
  ],
  Mazda: [
    { name: 'Mazda2 / Mazda3', years: '2003–2026', tipo: 'Turismo / MHEV', versions: ['1.5 / 2.0 Skyactiv-G / e-Skyactiv-X', '1.5 / 1.8 / 2.2 Skyactiv-D', '1.6 MZ-CD (PSA)'], codes: ['DV6TED4 (9HX/9HZ)', 'SHVPTS', 'PE-VPS', 'HF-VPH'] },
    { name: 'Mazda6 / CX-3 / CX-5 / CX-30', years: '2002–2026', tipo: 'Turismo / SUV', versions: ['2.0 / 2.5 e-Skyactiv-G / X', '2.2 Skyactiv-D (150/175/184 CV)', '3.3 e-Skyactiv D'], codes: ['SHVPTS', 'PE-VPS'] },
  ],
  Suzuki: [
    { name: 'Swift / Ignis', years: '2004–2026', tipo: 'Turismo / MHEV', versions: ['1.2 Dualjet SHVS MHEV', '1.0 / 1.4 Boosterjet', '1.3 DDiS 75 CV'], codes: ['K12D', 'K14D', '199A2000'] },
    { name: 'Vitara / S-Cross', years: '2005–2026', tipo: 'SUV / Híbrido', versions: ['1.4 Boosterjet MHEV 129 CV', '1.5 Strong Hybrid', '1.6 DDiS 120 CV', '1.9 DDiS'], codes: ['K14D', 'D16AA', 'F9Q'] },
  ],
  Mitsubishi: [
    { name: 'ASX / Eclipse Cross / Outlander', years: '2007–2026', tipo: 'SUV / PHEV', versions: ['1.6 / 1.8 DI-D', '2.2 DI-D', '2.4 PHEV (224/306 CV)'], codes: ['4N13', '4N14', '4B12'] },
    { name: 'L200 / Montero', years: '1996–2025', tipo: 'Todoterreno / Pick-up', versions: ['2.4 DI-D (154/181 CV)', '2.5 DI-D', '3.2 DI-D'], codes: ['4D56', '4N15', '4M41'] },
  ],
  Fiat: [
    { name: '500 / 500X / 500L', years: '2007–2026', tipo: 'Turismo / EV', versions: ['1.2 Fire 69 CV', '1.0 Hybrid 70 CV', '1.3 MultiJet (75/85/95 CV)', '1.6 MultiJet (120/130 CV)', '500e Eléctrico (70/87 kW)'], codes: ['169A4000', '199A2000', '199B1000', '55280444'] },
    { name: 'Punto / Grande Punto', years: '1999–2018', tipo: 'Turismo', versions: ['1.2 / 1.4 Fire', '1.3 MultiJet (75/90/95 CV)', '1.9 JTD / MultiJet'], codes: ['199A2000', '199B1000'] },
    { name: 'Panda / Tipo / Bravo', years: '2003–2026', tipo: 'Turismo / MHEV', versions: ['1.2 Fire / 1.0 Hybrid', '1.4 T-Jet 120 CV', '1.3 MultiJet 95 CV', '1.6 MultiJet (120/130 CV)'], codes: ['169A4000', '199A2000', '198A3000', '55280444'] },
    { name: 'Doblo / Scudo', years: '2000–2026', tipo: 'Furgoneta comercial', versions: ['1.3 MultiJet (75/90/95 CV)', '1.5 BlueHDi / MultiJet', '1.6 MultiJet (105/120 CV)', '2.0 MultiJet', 'E-Doblo Eléctrico'], codes: ['199A2000', '198A3000', 'DV5RC (YHZ)', 'DW10FC (AHW)'] },
    { name: 'Ducato', years: '1994–2026', tipo: 'Furgoneta comercial', versions: ['2.0 / 2.2 MultiJet3 (120/140/160/180 CV)', '2.3 MultiJet (120/130/150/180 CV)', '2.8 / 3.0 JTD', 'E-Ducato Eléctrico'], codes: ['F1AE0481D', 'F1AGL411', 'F1CE0481D', '4HU / 4HH (Puma 2.2 HDi)'] },
  ],
  'Alfa Romeo': [
    { name: 'MiTo / Giulietta', years: '2008–2021', tipo: 'Turismo', versions: ['1.4 TB / MultiAir', '1.3 JTDm 95 CV', '1.6 JTDm (105/120 CV)', '2.0 JTDm (140/150/175 CV)'], codes: ['199A2000', '198A3000', '940A4000'] },
    { name: 'Giulia / Stelvio / Tonale', years: '2016–2026', tipo: 'Turismo / SUV / PHEV', versions: ['1.5 MHEV / 1.3 PHEV', '2.0 Turbo (200/280 CV)', '1.6 JTDm', '2.2 JTDm (150/160/180/190/210 CV)'], codes: ['55268532', '55280444'] },
  ],
  Jeep: [
    { name: 'Renegade / Compass / Avenger', years: '2014–2026', tipo: 'SUV / PHEV / EV', versions: ['1.2 Turbo / e-Hybrid', '1.3/1.5 e-Hybrid / 4xe PHEV', '1.6 MultiJet (120/130 CV)', '2.0 MultiJet (140/170 CV)', 'Avenger Eléctrico 115 kW'], codes: ['198A3000', '55280444', 'EB2DT (HN01/HN05)', 'ZK01 (e-CMP)'] },
    { name: 'Wrangler / Grand Cherokee', years: '1999–2026', tipo: 'Todoterreno / PHEV', versions: ['2.0 Turbo 4xe PHEV', '2.2 / 2.8 CRD', '3.0 CRD V6'], codes: ['VM64C'] },
  ],
  Iveco: [
    { name: 'Daily', years: '1999–2026', tipo: 'Furgón / Chasis comercial', versions: ['2.3 HPI / F1A (116/136/140/156 CV)', '3.0 HPI / HPT / F1C (146/170/180/210 CV)', 'eDaily Eléctrico'], codes: ['F1AE0481D', 'F1AGL411', 'F1CE0481D'] },
  ],
  Hyundai: [
    { name: 'i10 / i20', years: '2008–2026', tipo: 'Turismo / MHEV', versions: ['1.0 / 1.2 MPI', '1.0 T-GDi (100/120 CV)', '1.1 / 1.4 CRDi'], codes: ['G3LA', 'G4LA', 'G3LC', 'D3FA'] },
    { name: 'i30', years: '2007–2026', tipo: 'Turismo / MHEV', versions: ['1.0 / 1.4 / 1.5 T-GDi', '1.4 / 1.6 CRDi (90/110/115/136 CV)'], codes: ['G3LC', 'G4LH', 'D4FB', 'D4FE'] },
    { name: 'Tucson / ix35', years: '2009–2026', tipo: 'SUV / Híbrido / PHEV', versions: ['1.6 T-GDi / MHEV (150/160/180 CV)', '1.6 HEV 215/230 CV', '1.6 PHEV 252/265 CV', '1.6 CRDi (115/136 CV)', '1.7 CRDi 115 CV', '2.0 CRDi (136/184 CV)'], codes: ['G4FP', 'D4FB', 'D4FD', 'D4FE', 'D4HA'] },
    { name: 'Kona / Ioniq / Ioniq 5', years: '2016–2026', tipo: 'SUV / Híbrido / EV', versions: ['1.0 T-GDi', '1.6 GDi Hybrid 141 CV', '1.6 CRDi', 'Eléctrico 39/64/77 kWh'], codes: ['G4LE', 'D4FE', 'EM16'] },
  ],
  Kia: [
    { name: 'Picanto / Rio / Stonic', years: '2004–2026', tipo: 'Turismo / SUV', versions: ['1.0 / 1.2 MPI / DPi', '1.0 T-GDi (100/120 CV)', '1.4 CRDi'], codes: ['G3LA', 'G4LA', 'G3LC', 'D4FC'] },
    { name: 'Ceed / XCeed', years: '2007–2026', tipo: 'Turismo / PHEV', versions: ['1.0 / 1.4 / 1.5 T-GDi', '1.6 PHEV 141 CV', '1.6 CRDi (110/115/128/136 CV)'], codes: ['G3LC', 'G4LH', 'D4FB', 'D4FE'] },
    { name: 'Sportage', years: '2004–2026', tipo: 'SUV / Híbrido / PHEV', versions: ['1.6 T-GDi / MHEV', '1.6 HEV 215/230 CV', '1.6 PHEV 252/265 CV', '1.6 CRDi (115/136 CV)', '1.7 CRDi 115 CV', '2.0 CRDi'], codes: ['G4FP', 'D4FB', 'D4FD', 'D4FE', 'D4HA'] },
    { name: 'Niro / EV6 / EV3', years: '2016–2026', tipo: 'Híbrido / PHEV / EV', versions: ['1.6 HEV 141 CV', '1.6 PHEV 183 CV', 'Eléctrico 64/77/81 kWh'], codes: ['G4LE', 'EM16'] },
  ],
  Volvo: [
    { name: 'V40 / S40 / V50', years: '2004–2019', tipo: 'Turismo', versions: ['1.6 D / D2 (109/115 CV)', '2.0 D / D2 / D3 / D4 (120/136/150/190 CV)'], codes: ['DV6TED4 (9HX/9HZ)', 'DW10BTED4 (RHR)', 'D4204T'] },
    { name: 'S60 / V60 / XC40 / XC60', years: '2008–2026', tipo: 'Turismo / SUV / PHEV / EV', versions: ['B3 / B4 / B5 MHEV', 'T6 / T8 Recharge PHEV', 'D3 / D4 / D5 (150/190/215/235 CV)', 'XC40 Recharge EV'], codes: ['D4204T', 'D5244T'] },
  ],
  'Land Rover': [
    { name: 'Range Rover Evoque / Discovery Sport', years: '2011–2026', tipo: 'SUV / PHEV', versions: ['1.5 P300e PHEV', '2.0 TD4 / D150 / D180 / D200', '2.2 TD4 / SD4 (150/190 CV)'], codes: ['DW12BTED4', 'AJ200D (204DTD)'] },
    { name: 'Defender / Discovery', years: '1998–2026', tipo: 'Todoterreno', versions: ['2.2 / 2.4 TDCi', '3.0 D250 / D300', '3.0 TDV6 / SDV6'], codes: ['306DT', 'AJ200D (204DTD)'] },
  ],
  MG: [
    { name: 'ZS / HS / MG3', years: '2019–2026', tipo: 'Turismo / SUV / Híbrido', versions: ['1.5 VTi-tech 106 CV', '1.0 T-GDi 111 CV', '1.5 Hybrid+ 195 CV', '1.5 T PHEV', 'ZS EV Eléctrico'], codes: ['15S4C', '10E4E'] },
    { name: 'MG4', years: '2022–2026', tipo: 'Eléctrico EV', versions: ['Standard 125 kW (51 kWh)', 'Comfort / Luxury 150 kW (64/77 kWh)', 'XPOWER AWD 320 kW'], codes: ['TZ180XS'] },
  ],
  Tesla: [
    { name: 'Model 3', years: '2019–2026', tipo: 'Eléctrico EV', versions: ['Tracción Trasera (RWD) 208/239 kW', 'Gran Autonomía (Long Range AWD)', 'Performance AWD'], codes: ['3D1 / 3D7'] },
    { name: 'Model Y', years: '2021–2026', tipo: 'Eléctrico EV', versions: ['Tracción Trasera (RWD)', 'Gran Autonomía AWD', 'Performance AWD'], codes: ['3D6 / 3D7'] },
  ],
  BYD: [
    { name: 'Dolphin / Atto 3 / Seal', years: '2023–2026', tipo: 'Eléctrico EV', versions: ['Eléctrico 150 kW (60 kWh)', 'Eléctrico 230/390 kW (82 kWh)', 'Seal U DM-i PHEV'], codes: ['TZ200XSQ'] },
  ],
  Porsche: [
    { name: 'Cayenne / Macan / Taycan', years: '2003–2026', tipo: 'SUV / EV / PHEV', versions: ['3.0 V6 TDI', 'E-Hybrid PHEV', 'Macan / Taycan Eléctrico'], codes: ['CRCA', 'M46'] },
  ],
};

export const MODELOS_POR_MARCA = Object.fromEntries(
  Object.entries(MODEL_ENTRIES_BY_BRAND).map(([brand, items]) => [
    brand,
    items.map((item) => item.name),
  ])
);

export const MOTORIZACIONES_POR_MARCA = {
  SEAT: [
    '1.0 TSI',
    '1.2 TSI',
    '1.4 16V',
    '1.4 TSI',
    '1.5 TSI',
    '1.8 20VT',
    '2.0 TSI',
    '1.4 TDI',
    '1.6 TDI',
    '1.9 TDI (90/105/110/130/150 CV)',
    '2.0 TDI (140/150/170/184/200 CV)',
    '1.4 e-Hybrid PHEV',
  ],
  CUPRA: [
    '1.5 TSI 150 CV',
    '1.5 eTSI MHEV 150 CV',
    '1.4/1.5 e-Hybrid PHEV',
    '2.0 TSI (190/245/300/310/333 CV)',
    '2.0 TDI 150 CV',
    '2.5 TSI VZ5 390 CV',
    'Eléctrico 150/170 kW',
  ],
  Volkswagen: [
    '1.0 TSI',
    '1.2 TSI',
    '1.4 TSI',
    '1.5 TSI',
    '1.6 MPI',
    '2.0 GTI / R',
    '1.6 TDI',
    '1.9 TDI',
    '2.0 TDI',
    '2.0 BiTDI',
    '2.5 TDI',
    '1.4/1.5 eHybrid',
    'Eléctrico (150/170/210 kW)',
  ],
  Audi: [
    '1.4 TFSI',
    '1.5 TFSI',
    '1.8 TFSI',
    '2.0 TFSI',
    '1.6 TDI',
    '1.9 TDI',
    '2.0 TDI',
    '2.7 TDI',
    '3.0 TDI',
    'TFSIe PHEV',
    'Eléctrico e-tron',
  ],
  Skoda: [
    '1.0 TSI',
    '1.2 TSI',
    '1.4 TSI',
    '1.5 TSI',
    '1.6 TDI',
    '1.9 TDI',
    '2.0 TDI',
    '1.4/1.5 iV PHEV',
    'Eléctrico EV',
  ],
  Peugeot: [
    '1.1i',
    '1.4i',
    '1.6 VTi',
    '1.6 THP',
    '1.2 PureTech (82/110/130 CV)',
    '1.2 Hybrid 136 CV',
    '1.4 HDi',
    '1.5 BlueHDi (100/130 CV)',
    '1.6 HDi (75/90/92/110/115/120 CV)',
    '2.0 HDi (90/110/136/150/180 CV)',
    '2.2 HDi',
    'Eléctrico (100/115 kW)',
  ],
  Citroën: [
    '1.1i',
    '1.4i',
    '1.6 VTi',
    '1.6 THP',
    '1.2 PureTech (82/110/130 CV)',
    '1.2 Hybrid 136 CV',
    '1.4 HDi',
    '1.5 BlueHDi (100/130 CV)',
    '1.6 HDi (75/90/92/110/115/120 CV)',
    '2.0 HDi (90/110/136/150/180 CV)',
    '2.2 HDi',
    'Eléctrico (83/100/115 kW)',
  ],
  DS: [
    '1.2 PureTech 130 CV',
    '1.6 THP / PureTech',
    'E-Tense PHEV (225/300/360 CV)',
    '1.5 BlueHDi 130 CV',
    '1.6 HDi / BlueHDi',
    '2.0 BlueHDi 180 CV',
    'E-Tense Eléctrico',
  ],
  Renault: [
    '0.9 TCe 90 CV',
    '1.0 TCe / ECO-G 100 CV',
    '1.2 / 1.4 / 1.6 16V',
    '1.3 TCe (115/130/140/160 CV)',
    '1.6 E-Tech Full Hybrid 145 CV',
    '1.5 dCi (75/90/105/110/115 CV)',
    '1.6 dCi 130 CV',
    '1.9 dCi / 2.0 dCi',
    '2.3 dCi / Blue dCi',
    'E-Tech Eléctrico',
  ],
  Dacia: [
    '0.9 TCe 90 CV',
    '1.0 TCe / ECO-G 100 CV GLP',
    '1.2 / 1.3 TCe',
    '1.6 Hybrid 140 CV',
    '1.5 dCi / Blue dCi (75/90/95/110/115 CV)',
    'Eléctrico 45/65 CV',
  ],
  Ford: [
    '1.0 EcoBoost (100/125/155 CV)',
    '1.5 EcoBoost',
    '1.5 TDCi / EcoBlue (75/95/120 CV)',
    '1.6 TDCi (90/109/115 CV)',
    '1.8 TDCi',
    '2.0 TDCi / EcoBlue (130/150/170/180 CV)',
    '2.2 / 2.4 TDCi',
    '2.5 FHEV / PHEV',
    'Eléctrico',
  ],
  Opel: [
    '1.2 Turbo (100/110/130 CV)',
    '1.4 Turbo',
    '1.3 CDTi (75/90/95 CV)',
    '1.5 D (102/130 CV)',
    '1.6 CDTi (110/136 CV)',
    '1.7 CDTi (100/110/125 CV)',
    '1.9 CDTi / 2.0 CDTi',
    '2.2 / 2.3 CDTi',
    'Eléctrico (100/115 kW)',
  ],
  BMW: [
    '118i / 320i / B48',
    '116d / 118d / 318d (116/143/150 CV)',
    '120d / 320d / 520d (163/177/184/190 CV)',
    '330d / 530d (231/258/286 CV)',
    '330e / 530e PHEV',
    'Eléctrico eDrive',
  ],
  MINI: [
    'One / Cooper 1.5 Turbo',
    'Cooper S 2.0 Turbo',
    'Cooper D (90/112/116 CV)',
    'Cooper SD',
    'Cooper SE Eléctrico',
  ],
  'Mercedes-Benz': [
    '180 CDI / d (109/116 CV)',
    '200 CDI / d (136/150 CV)',
    '220 CDI / d (170/194/200 CV)',
    '300e / 300de PHEV',
    '2.1 CDI / 2.0d (Vito / Sprinter)',
    'Eléctrico EQ',
  ],
  Toyota: [
    '1.4 D-4D 90 CV',
    '2.0 D-4D / 2.2 D-4D',
    '2.4 / 2.8 D-4D',
    '1.5 Hybrid (100/116/130 CV)',
    '1.8 Hybrid (122/136/140 CV)',
    '2.0 Hybrid (184/196 CV)',
    '2.5 Hybrid / PHEV',
    'Eléctrico',
  ],
  Nissan: [
    '1.0 / 1.2 / 1.3 DIG-T',
    '1.5 e-Power (190/204 CV)',
    '1.5 dCi (90/110/115 CV)',
    '1.6 dCi 130 CV',
    '2.0 / 2.3 dCi',
    'Eléctrico (Leaf / Ariya)',
  ],
  Honda: [
    '1.0 / 1.5 VTEC Turbo',
    '1.5 / 2.0 i-MMD e:HEV',
    '1.6 i-DTEC 120 CV',
    '2.2 i-CTDi / i-DTEC',
  ],
  Mazda: [
    '1.5 / 2.0 Skyactiv-G',
    '2.0 e-Skyactiv-X',
    '1.6 MZ-CD',
    '2.2 Skyactiv-D (150/175/184 CV)',
  ],
  Suzuki: ['1.2 Dualjet MHEV', '1.4 Boosterjet MHEV', '1.3 / 1.6 DDiS'],
  Mitsubishi: ['1.6 / 1.8 / 2.2 DI-D', '2.4 / 2.5 DI-D', '2.4 PHEV'],
  Fiat: [
    '1.0 Hybrid 70 CV',
    '1.2 Fire / 1.4 T-Jet',
    '1.3 MultiJet (75/90/95 CV)',
    '1.6 MultiJet (105/120/130 CV)',
    '2.2 / 2.3 MultiJet (Ducato)',
    'Eléctrico 500e / E-Ducato',
  ],
  'Alfa Romeo': ['1.4 TB / MultiAir', '1.3 / 1.6 / 2.0 JTDm', '2.2 JTDm', '2.0 Turbo'],
  Jeep: ['1.2 / 1.3 / 1.5 e-Hybrid / 4xe PHEV', '1.6 / 2.0 MultiJet', 'Eléctrico'],
  Iveco: ['2.3 HPI / F1A (116/136/156 CV)', '3.0 HPI / F1C (170/180/210 CV)', 'eDaily Eléctrico'],
  Hyundai: ['1.0 / 1.5 T-GDi', '1.6 HEV / PHEV', '1.6 / 1.7 / 2.0 CRDi', 'Eléctrico'],
  Kia: ['1.0 / 1.5 T-GDi', '1.6 HEV / PHEV', '1.6 / 1.7 / 2.0 CRDi', 'Eléctrico'],
  Volvo: ['1.6 D / D2', '2.0 D2 / D3 / D4 / D5', 'B3 / B4 / B5 MHEV', 'T6 / T8 PHEV'],
  'Land Rover': ['2.0 TD4 / D180 / D200', '2.2 TD4 / SD4', '3.0 TDV6 / D250'],
  MG: ['1.5 VTi-tech', '1.5 Hybrid+ 195 CV', 'Eléctrico (ZS EV / MG4)'],
  Tesla: ['Eléctrico RWD', 'Eléctrico Long Range AWD', 'Eléctrico Performance'],
  BYD: ['Eléctrico Blade Battery', 'DM-i PHEV'],
  Porsche: ['3.0 TDI', 'E-Hybrid PHEV', 'Eléctrico'],
};

export const MOTORIZACIONES_GENERALES = [
  '1.9 TDI',
  '2.0 TDI',
  '1.6 TDI',
  '1.0 TSI',
  '1.4 TSI',
  '1.5 TSI',
  '1.6 HDi',
  '1.5 BlueHDi',
  '2.0 HDi',
  '1.2 PureTech',
  '1.5 dCi',
  '1.6 dCi',
  '1.0 EcoBoost',
  '1.5 TDCi',
  '1.6 CDTi',
  '1.7 CDTi',
  '1.3 MultiJet',
  '2.3 MultiJet',
  '1.6 CRDi',
  '1.8 Hybrid',
  'Eléctrico EV',
  'Híbrido enchufable PHEV',
];

export const CODIGOS_MOTOR_CATALOGO = [
  // VAG: SEAT / CUPRA / VW / Audi / Skoda
  { code: 'AGR', brands: ['SEAT', 'Volkswagen', 'Audi', 'Skoda'], hint: '1.9 TDI 90 CV (Bomba rotativa)' },
  { code: 'ALH', brands: ['SEAT', 'Volkswagen', 'Audi', 'Skoda'], hint: '1.9 TDI 90 CV (Geometría variable)' },
  { code: 'ASV', brands: ['SEAT', 'Volkswagen', 'Audi', 'Skoda'], hint: '1.9 TDI 110 CV' },
  { code: 'AHF', brands: ['SEAT', 'Volkswagen', 'Audi', 'Skoda'], hint: '1.9 TDI 110 CV' },
  { code: 'AXR', brands: ['SEAT', 'Volkswagen', 'Audi', 'Skoda'], hint: '1.9 TDI 100 CV (Inyector-bomba)' },
  { code: 'ASZ', brands: ['SEAT', 'Volkswagen', 'Audi', 'Skoda'], hint: '1.9 TDI 130 CV (Inyector-bomba)' },
  { code: 'ARL', brands: ['SEAT', 'Volkswagen'], hint: '1.9 TDI 150 CV (FR / Cupra / GTI TDI)' },
  { code: 'BJB', brands: ['Volkswagen', 'Skoda', 'SEAT'], hint: '1.9 TDI 105 CV' },
  { code: 'BKC', brands: ['SEAT', 'Volkswagen', 'Audi', 'Skoda'], hint: '1.9 TDI 105 CV' },
  { code: 'BXE', brands: ['SEAT', 'Volkswagen', 'Audi', 'Skoda'], hint: '1.9 TDI 105 CV' },
  { code: 'BLS', brands: ['SEAT', 'Volkswagen', 'Audi', 'Skoda'], hint: '1.9 TDI 105 CV (con FAP)' },
  { code: 'BKD', brands: ['SEAT', 'Volkswagen', 'Audi', 'Skoda'], hint: '2.0 TDI 140 CV 16V' },
  { code: 'BMM', brands: ['SEAT', 'Volkswagen', 'Audi', 'Skoda'], hint: '2.0 TDI 140 CV 8V (FAP)' },
  { code: 'BMP', brands: ['Volkswagen'], hint: '2.0 TDI 140 CV (Passat B6)' },
  { code: 'CBAB', brands: ['Volkswagen', 'Audi'], hint: '2.0 TDI 140 CV Common Rail' },
  { code: 'CFFB', brands: ['Volkswagen', 'SEAT', 'Audi', 'Skoda'], hint: '2.0 TDI 140 CV Common Rail' },
  { code: 'CAYC', brands: ['SEAT', 'Volkswagen', 'Audi', 'Skoda'], hint: '1.6 TDI 105 CV Common Rail' },
  { code: 'CLHA', brands: ['SEAT', 'Volkswagen', 'Audi', 'Skoda'], hint: '1.6 TDI 105 CV (MQB)' },
  { code: 'DDYA', brands: ['SEAT', 'Volkswagen', 'Audi', 'Skoda'], hint: '1.6 TDI 115 CV' },
  { code: 'CRBC', brands: ['SEAT', 'Volkswagen', 'Audi', 'Skoda'], hint: '2.0 TDI 150 CV' },
  { code: 'CRLB', brands: ['SEAT', 'Volkswagen', 'Audi', 'Skoda'], hint: '2.0 TDI 150 CV' },
  { code: 'CUN (CUNA)', brands: ['Volkswagen', 'SEAT', 'Audi', 'Skoda'], hint: '2.0 TDI 184 CV (GTD / FR / RS)' },
  { code: 'DFGA', brands: ['SEAT', 'CUPRA', 'Volkswagen', 'Audi', 'Skoda'], hint: '2.0 TDI 150 CV (AdBlue)' },
  { code: 'DFFA', brands: ['Skoda', 'SEAT', 'Volkswagen'], hint: '2.0 TDI 150 CV' },
  { code: 'DFHA', brands: ['Volkswagen', 'Skoda', 'SEAT'], hint: '2.0 TDI 190 CV' },
  { code: 'CHZD', brands: ['SEAT', 'Volkswagen', 'Audi', 'Skoda'], hint: '1.0 TSI 115 CV' },
  { code: 'CAXA', brands: ['SEAT', 'Volkswagen', 'Audi', 'Skoda'], hint: '1.4 TSI 122 CV' },
  { code: 'CZCA', brands: ['SEAT', 'Volkswagen', 'Audi', 'Skoda'], hint: '1.4 TSI 125 CV' },
  { code: 'CZEA', brands: ['SEAT', 'Volkswagen', 'Audi', 'Skoda'], hint: '1.4 TSI ACT 150 CV' },
  { code: 'DADA', brands: ['SEAT', 'CUPRA', 'Volkswagen', 'Audi', 'Skoda'], hint: '1.5 TSI 150 CV' },
  { code: 'DFYA', brands: ['SEAT', 'CUPRA', 'Volkswagen', 'Audi', 'Skoda'], hint: '1.5 eTSI MHEV 150 CV' },
  { code: 'DGEA', brands: ['SEAT', 'CUPRA', 'Volkswagen', 'Audi', 'Skoda'], hint: '1.4 e-Hybrid PHEV' },
  { code: 'AUQ', brands: ['SEAT', 'Volkswagen', 'Audi', 'Skoda'], hint: '1.8 20VT 180 CV' },
  { code: 'CJXC', brands: ['SEAT', 'CUPRA', 'Volkswagen', 'Audi', 'Skoda'], hint: '2.0 TSI 300 CV' },
  { code: 'DNFC', brands: ['SEAT', 'CUPRA', 'Volkswagen', 'Audi'], hint: '2.0 TSI 300/310 CV' },
  { code: 'DNUE', brands: ['SEAT', 'CUPRA', 'Volkswagen', 'Audi'], hint: '2.0 TSI 300/310 CV' },
  { code: 'DNWA', brands: ['CUPRA', 'Audi'], hint: '2.5 TSI 5 cilindros' },
  { code: 'CXGA', brands: ['Volkswagen'], hint: '2.0 TDI 84/102 CV (Transporter T6)' },
  { code: 'CAAC', brands: ['Volkswagen'], hint: '2.0 TDI 140 CV (Transporter T5)' },
  { code: 'CFCA', brands: ['Volkswagen'], hint: '2.0 BiTDI 180 CV (Transporter T5)' },
  { code: 'ACV', brands: ['Volkswagen'], hint: '2.5 TDI 102 CV (Transporter T4)' },
  { code: 'AXD', brands: ['Volkswagen'], hint: '2.5 TDI 130 CV (Transporter T5)' },
  { code: 'AWX', brands: ['Audi', 'Volkswagen', 'Skoda'], hint: '1.9 TDI 130 CV longitudinal' },
  { code: 'AVF', brands: ['Audi', 'Volkswagen', 'Skoda'], hint: '1.9 TDI 130 CV longitudinal (6 vel.)' },
  { code: 'BLB', brands: ['Audi'], hint: '2.0 TDI 140 CV longitudinal (B7/C6)' },
  { code: 'BRE', brands: ['Audi'], hint: '2.0 TDI 140 CV longitudinal (B7/C6)' },
  { code: 'CAGA', brands: ['Audi', 'SEAT'], hint: '2.0 TDI 143 CV Common Rail' },
  { code: 'CGLC', brands: ['Audi', 'SEAT'], hint: '2.0 TDI 177 CV' },
  { code: 'CNHA', brands: ['Audi'], hint: '2.0 TDI 190 CV' },
  { code: 'DETA', brands: ['Audi'], hint: '2.0 TDI 190 CV (B9)' },
  { code: 'DEUA', brands: ['Audi'], hint: '2.0 TDI 150 CV (B9)' },
  { code: 'CDNC', brands: ['Audi', 'SEAT'], hint: '2.0 TFSI 211 CV' },
  { code: 'CJEB', brands: ['Audi'], hint: '1.8 TFSI 170 CV' },
  { code: 'CRCA', brands: ['Audi', 'Volkswagen', 'Porsche'], hint: '3.0 V6 TDI 245 CV' },
  { code: 'EA888', brands: ['Audi', 'Volkswagen', 'SEAT', 'CUPRA', 'Skoda'], hint: 'Familia 1.8 / 2.0 TSI-TFSI' },
  { code: 'EBJA (APP310)', brands: ['Volkswagen', 'CUPRA', 'Audi', 'Skoda'], hint: 'Motor eléctrico MEB 150/170 kW' },
  { code: 'APP550', brands: ['Volkswagen', 'CUPRA', 'Audi', 'Skoda'], hint: 'Motor eléctrico MEB 210 kW' },

  // PSA / Stellantis: Peugeot / Citroën / DS / Opel / Toyota / Fiat
  { code: 'TU3JP', brands: ['Peugeot', 'Citroën'], hint: '1.4i 75 CV 8V' },
  { code: 'EP6', brands: ['Peugeot', 'Citroën', 'DS', 'MINI'], hint: '1.6 VTi / 1.6 THP' },
  { code: 'EB2FA', brands: ['Peugeot', 'Citroën', 'DS', 'Opel'], hint: '1.2 PureTech 75/82 CV' },
  { code: 'HMZ (EB2)', brands: ['Peugeot', 'Citroën'], hint: '1.2 PureTech 82 CV' },
  { code: 'EB2DT (HN01/HN05)', brands: ['Peugeot', 'Citroën', 'DS', 'Opel', 'Jeep'], hint: '1.2 PureTech Turbo 110/130 CV' },
  { code: 'DV4TD', brands: ['Peugeot', 'Citroën', 'Ford'], hint: '1.4 HDi / TDCi 68/70 CV' },
  { code: 'DV5RC (YHZ)', brands: ['Peugeot', 'Citroën', 'DS', 'Opel', 'Toyota', 'Fiat'], hint: '1.5 BlueHDi 100/130 CV' },
  { code: 'DV6TED4 (9HX/9HZ)', brands: ['Peugeot', 'Citroën', 'Ford', 'Volvo', 'Mazda', 'MINI'], hint: '1.6 HDi 90/110 CV' },
  { code: 'DV6FC (BHZ)', brands: ['Peugeot', 'Citroën', 'DS', 'Toyota'], hint: '1.6 BlueHDi 100/120 CV' },
  { code: 'DW10TD (RHY)', brands: ['Peugeot', 'Citroën'], hint: '2.0 HDi 90 CV' },
  { code: 'DW10ATED (RHS)', brands: ['Peugeot', 'Citroën'], hint: '2.0 HDi 110 CV' },
  { code: 'DW10BTED4 (RHR)', brands: ['Peugeot', 'Citroën', 'Ford', 'Volvo'], hint: '2.0 HDi 136/140 CV' },
  { code: 'DW10FC (AHW)', brands: ['Peugeot', 'Citroën', 'DS', 'Opel', 'Toyota', 'Fiat'], hint: '2.0 BlueHDi 150/180 CV' },
  { code: '4HU / 4HH (Puma 2.2 HDi)', brands: ['Peugeot', 'Citroën', 'Ford', 'Opel', 'Fiat'], hint: '2.2 HDi / TDCi furgonetas' },
  { code: 'ZK01 (e-CMP)', brands: ['Peugeot', 'Citroën', 'DS', 'Opel', 'Jeep'], hint: 'Eléctrico Stellantis 100/115 kW' },

  // Renault / Dacia / Nissan / Mercedes
  { code: 'D4F', brands: ['Renault', 'Dacia'], hint: '1.2 16V 75 CV' },
  { code: 'K4M', brands: ['Renault', 'Dacia'], hint: '1.6 16V 105/110 CV' },
  { code: 'H4Bt', brands: ['Renault', 'Dacia', 'Nissan'], hint: '0.9 TCe 90 CV' },
  { code: 'H4D', brands: ['Renault', 'Dacia'], hint: '1.0 SCe / TCe / ECO-G' },
  { code: 'H5H', brands: ['Renault', 'Dacia', 'Nissan', 'Mercedes-Benz'], hint: '1.3 TCe / DIG-T' },
  { code: 'H4M', brands: ['Renault', 'Dacia', 'Nissan'], hint: '1.6 atmosférico / E-Tech Hybrid' },
  { code: 'K9K 608', brands: ['Renault', 'Dacia', 'Nissan'], hint: '1.5 dCi 90 CV' },
  { code: 'K9K 636', brands: ['Renault', 'Dacia', 'Nissan'], hint: '1.5 dCi 110 CV' },
  { code: 'K9K', brands: ['Renault', 'Dacia', 'Nissan', 'Mercedes-Benz'], hint: 'Familia 1.5 dCi (75–115 CV)' },
  { code: 'R9M', brands: ['Renault', 'Nissan', 'Opel'], hint: '1.6 dCi 130/160 CV' },
  { code: 'F9Q', brands: ['Renault', 'Nissan', 'Opel', 'Suzuki'], hint: '1.9 dCi' },
  { code: 'M9R', brands: ['Renault', 'Nissan', 'Opel'], hint: '2.0 dCi' },
  { code: 'M9T', brands: ['Renault', 'Nissan', 'Opel'], hint: '2.3 dCi (Master / Movano / NV400)' },
  { code: '5AQ / e-PT160', brands: ['Renault'], hint: 'Eléctrico Zoe / Mégane E-Tech' },

  // Ford
  { code: 'M1DA', brands: ['Ford'], hint: '1.0 EcoBoost 125 CV' },
  { code: 'SFJA', brands: ['Ford'], hint: '1.0 EcoBoost 100 CV' },
  { code: 'G8DA', brands: ['Ford'], hint: '1.6 TDCi 109 CV' },
  { code: 'XWDA', brands: ['Ford'], hint: '1.5 TDCi 120 CV' },
  { code: 'KKDA', brands: ['Ford'], hint: '1.8 TDCi 115 CV' },
  { code: 'T7DB', brands: ['Ford'], hint: '2.0 TDCi 150 CV' },
  { code: 'YMFS', brands: ['Ford'], hint: '2.0 EcoBlue (Transit / Custom)' },
  { code: 'CYFA', brands: ['Ford'], hint: '2.2 TDCi (Transit / Boxer / Jumper)' },

  // Opel / Fiat / Alfa / Jeep / Iveco
  { code: 'Z17DTH', brands: ['Opel'], hint: '1.7 CDTi 100 CV' },
  { code: 'A17DTR', brands: ['Opel'], hint: '1.7 CDTi 110/125 CV' },
  { code: 'B16DTH', brands: ['Opel'], hint: '1.6 CDTi 136 CV' },
  { code: 'Z19DTH', brands: ['Opel', 'Fiat', 'Alfa Romeo'], hint: '1.9 CDTi / MultiJet 150 CV' },
  { code: 'A20DTH', brands: ['Opel'], hint: '2.0 CDTi 130/160 CV' },
  { code: '199A2000', brands: ['Fiat', 'Opel', 'Alfa Romeo', 'Suzuki'], hint: '1.3 MultiJet / CDTi 75/95 CV' },
  { code: '198A3000', brands: ['Fiat', 'Alfa Romeo', 'Jeep'], hint: '1.6 MultiJet / JTDm 120 CV' },
  { code: '55280444', brands: ['Fiat', 'Alfa Romeo', 'Jeep'], hint: '1.6 MultiJet II 120/130 CV' },
  { code: 'F1AE0481D', brands: ['Fiat', 'Iveco'], hint: '2.3 MultiJet / HPI (Ducato / Daily)' },
  { code: 'F1AGL411', brands: ['Fiat', 'Iveco'], hint: '2.3 MultiJet Euro 6' },
  { code: 'F1CE0481D', brands: ['Fiat', 'Iveco', 'Peugeot', 'Citroën'], hint: '3.0 JTD / HPI (Ducato / Daily)' },

  // BMW / Mercedes
  { code: 'M47D20', brands: ['BMW'], hint: '2.0d 136/150/163 CV' },
  { code: 'N47D20C', brands: ['BMW', 'MINI'], hint: '2.0d 143/177/184 CV' },
  { code: 'B47D20', brands: ['BMW', 'MINI'], hint: '2.0d 150/190 CV' },
  { code: 'B48', brands: ['BMW', 'MINI'], hint: '2.0 Turbo gasolina' },
  { code: 'N57D30', brands: ['BMW'], hint: '3.0d 6 cilindros' },
  { code: 'OM607', brands: ['Mercedes-Benz'], hint: '1.5 CDI 109 CV' },
  { code: 'OM646', brands: ['Mercedes-Benz'], hint: '2.1 CDI (W203 / W204 / Vito / Sprinter)' },
  { code: 'OM651', brands: ['Mercedes-Benz'], hint: '2.1 CDI 136/170/204 CV' },
  { code: 'OM654', brands: ['Mercedes-Benz'], hint: '2.0d 116/150/194/200 CV' },

  // Asiáticos / Otros
  { code: '1KR-FE', brands: ['Toyota', 'Peugeot', 'Citroën'], hint: '1.0 VVT-i tricilíndrico' },
  { code: '1ND-TV', brands: ['Toyota', 'MINI'], hint: '1.4 D-4D 90 CV' },
  { code: '2ZR-FXE', brands: ['Toyota'], hint: '1.8 Hybrid (Corolla / Auris / C-HR / Prius)' },
  { code: 'M15A-FXE', brands: ['Toyota'], hint: '1.5 Hybrid (Yaris / Yaris Cross)' },
  { code: 'M20A-FXS', brands: ['Toyota'], hint: '2.0 Hybrid (Corolla / C-HR)' },
  { code: '1GD-FTV', brands: ['Toyota'], hint: '2.8 D-4D (Hilux / Land Cruiser)' },
  { code: 'N16A1', brands: ['Honda'], hint: '1.6 i-DTEC 120/160 CV' },
  { code: 'N22A2', brands: ['Honda'], hint: '2.2 i-CTDi 140 CV' },
  { code: 'D4FB', brands: ['Hyundai', 'Kia'], hint: '1.6 CRDi 110/128/136 CV' },
  { code: 'D4FE', brands: ['Hyundai', 'Kia'], hint: '1.6 CRDi Smartstream 115/136 CV' },
  { code: 'D4HA', brands: ['Hyundai', 'Kia'], hint: '2.0 CRDi 136/184 CV' },
  { code: 'G4LE', brands: ['Hyundai', 'Kia'], hint: '1.6 GDi Hybrid' },
  { code: 'SHVPTS', brands: ['Mazda'], hint: '2.2 Skyactiv-D 150/175 CV' },
  { code: 'D4204T', brands: ['Volvo'], hint: '2.0 D2 / D3 / D4 Drive-E' },
  { code: 'AJ200D (204DTD)', brands: ['Land Rover'], hint: '2.0 Ingenium Diésel' },
  { code: '3D1 / 3D7', brands: ['Tesla'], hint: 'Motor eléctrico Tesla Model 3 / Y' },
];

function findBrandKey(record, marca) {
  const clean = normalizeSearch(marca);
  if (!clean) return null;
  const exact = Object.keys(record).find((k) => normalizeSearch(k) === clean);
  if (exact) return exact;
  return Object.keys(record).find((k) => normalizeSearch(k).includes(clean)) || null;
}

function findModelEntry(marca, modelo) {
  const brandKey = findBrandKey(MODEL_ENTRIES_BY_BRAND, marca);
  const cleanModel = normalizeSearch(modelo);
  if (!brandKey || !cleanModel) return null;

  const entries = MODEL_ENTRIES_BY_BRAND[brandKey] || [];
  const exact = entries.find((item) => normalizeSearch(item.name) === cleanModel);
  if (exact) return { brandKey, entry: exact };

  const partial = entries.find(
    (item) =>
      normalizeSearch(item.name).includes(cleanModel) ||
      cleanModel.includes(normalizeSearch(item.name))
  );
  return partial ? { brandKey, entry: partial } : { brandKey, entry: null };
}

export function getModelOptions(marca) {
  const brandKey = findBrandKey(MODEL_ENTRIES_BY_BRAND, marca);
  if (!brandKey) return [];
  return (MODEL_ENTRIES_BY_BRAND[brandKey] || []).map((item) => ({
    value: item.name,
    subtitle: `${item.years} · ${item.tipo}`,
    badge: item.tipo.includes('EV')
      ? 'EV'
      : item.tipo.includes('Furgon')
        ? 'Comercial'
        : '',
  }));
}

export function getVersionOptions(marca, modelo = '') {
  const brandKey = findBrandKey(MOTORIZACIONES_POR_MARCA, marca);
  const modelMatch = findModelEntry(marca, modelo);
  const modelEntry = modelMatch?.entry || null;

  const result = [];
  const seen = new Set();

  const pushUnique = (value, subtitle = '', badge = '') => {
    const key = normalizeSearch(value);
    if (!key || seen.has(key)) return;
    seen.add(key);
    result.push({ value, subtitle, badge });
  };

  if (modelEntry && Array.isArray(modelEntry.versions)) {
    for (const v of modelEntry.versions) {
      pushUnique(v, `Habitual en ${modelEntry.name}`, 'Modelo');
    }
  }

  if (brandKey && Array.isArray(MOTORIZACIONES_POR_MARCA[brandKey])) {
    for (const v of MOTORIZACIONES_POR_MARCA[brandKey]) {
      pushUnique(v, `Motorización ${brandKey}`, modelEntry ? '' : 'Marca');
    }
  }

  for (const gen of MOTORIZACIONES_GENERALES) {
    pushUnique(gen, 'Motorización habitual', '');
  }

  return result;
}

export function getEngineCodeOptions(marca, modelo = '', version = '') {
  const cleanMarca = normalizeSearch(marca);
  const modelMatch = findModelEntry(marca, modelo);
  const modelEntry = modelMatch?.entry || null;
  const modelCodes = new Set(
    (modelEntry?.codes || []).map((c) => normalizeSearch(c))
  );
  const cleanVer = normalizeSearch(version);
  const verTokens = cleanVer
    .split(/[\s/()]+/)
    .filter((t) => t.length >= 2 && !['cv', 'kw'].includes(t));

  const mapped = CODIGOS_MOTOR_CATALOGO.map((entry) => {
    const matchesBrand =
      Boolean(cleanMarca) &&
      entry.brands.some((b) => normalizeSearch(b) === cleanMarca);
    const matchesModel = modelCodes.has(normalizeSearch(entry.code));
    const normHint = normalizeSearch(entry.hint);
    const matchesVer =
      verTokens.length > 0 &&
      verTokens.some((tok) => normHint.includes(tok));

    let score = 0;
    if (matchesModel) score += 6;
    if (matchesBrand) score += 3;
    if (matchesVer) score += 4;

    const badge =
      matchesModel && matchesVer
        ? 'Exacto'
        : matchesModel
          ? 'Modelo'
          : matchesBrand
            ? 'Marca'
            : '';

    return {
      value: entry.code,
      subtitle: `${entry.hint} · ${entry.brands.slice(0, 4).join(', ')}`,
      badge,
      score,
    };
  });

  if (!cleanMarca && !modelEntry && !cleanVer) {
    return mapped;
  }

  return mapped.sort((a, b) => b.score - a.score);
}
