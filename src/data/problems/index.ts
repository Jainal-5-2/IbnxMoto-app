import type { Problem } from '../../types';

const problems: Problem[] = [
  ...require('./honda-click-125i-ph.json'),
  ...require('./honda-adv160.json'),
  ...require('./honda-beat-fi.json'),
  ...require('./honda-pcx160.json'),
  ...require('./honda-xrm125-ds.json'),
  ...require('./honda-tmx125-alpha.json'),
  ...require('./honda-general.json'),
  ...require('./yamaha-mio-i-125.json'),
  ...require('./yamaha-aerox-155.json'),
  ...require('./yamaha-nmax-155.json'),
  ...require('./yamaha-sniper-155.json'),
  ...require('./yamaha-mio-gravis.json'),
  ...require('./yamaha-mio-fazzio.json'),
  ...require('./yamaha-general.json'),
  ...require('./suzuki-raider-r150-fi.json'),
  ...require('./suzuki-burgman-street.json'),
  ...require('./suzuki-smash-115.json'),
  ...require('./suzuki-skydrive-sport.json'),
  ...require('./kawasaki-rouser-ns125-fi.json'),
  ...require('./kawasaki-barako-ii.json'),
  ...require('./kawasaki-ct100.json'),
];

module.exports = problems;