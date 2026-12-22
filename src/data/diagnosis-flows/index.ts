import type { DiagnosisFlow } from '../../types';

const diagnosis: DiagnosisFlow[] = [
  ...require('./honda-click-125i-ph.json'),
  ...require('./kawasaki-barako-ii.json'),
  ...require('./kawasaki-rouser-ns125-fi.json'),
  ...require('./suzuki-burgman-street.json'),
  ...require('./suzuki-raider-r150-fi.json'),
  ...require('./yamaha-aerox-155.json'),
  ...require('./yamaha-mio-i-125.json'),
];

module.exports = diagnosis;