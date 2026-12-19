import { withBase } from '../config';

export const units = [
  { name: 'EVA-00', color: '#e4e3ec', palette: 'white, blue and orange' },
  { name: 'EVA-01', color: '#8e61bd', palette: 'purple, green and orange' },
  { name: 'EVA-02', color: '#cc3938', palette: 'red, orange and charcoal' },
];

export const views = [
  { id: 'top', title: 'Full panel', alt: 'leverless fightstick' },
  { id: 'markings', title: 'Equipment markings', alt: 'NERV lettering and handling instructions' },
  { id: 'buttons', title: 'Button colors', alt: 'directional and action buttons' },
  { id: 'outline', title: 'Panel outline', alt: 'corner screw, panel border and top buttons' },
];

export const notes = [
  'White caps keep the panel quiet. Three orange rings pick out individual buttons across the top row.',
  'Orange marks all four directions, including the thumb button. Green groups the eight action buttons.',
  'The directional buttons carry the red of the faceplate into the controls. Orange shifts from the rings to the action caps.',
];

export function shot(unit: number, view: number) {
  const { name, palette } = units[unit];
  const { id, alt, title } = views[view];
  const prefix = withBase('/images/evangelion/' + name.toLowerCase() + '-' + id + '-');
  return {
    src: prefix + '1080.webp',
    srcset: [720, 1080, 1800].map(w => prefix + w + '.webp ' + w + 'w').join(', '),
    full: prefix + '1800.webp',
    alt: name + ' ' + alt + (view === 0 ? ', ' + palette : ''),
    label: 'Enlarge ' + name + ' ' + title.toLowerCase(),
  };
}
