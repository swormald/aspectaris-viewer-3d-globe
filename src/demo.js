import world from 'world-atlas/countries-110m.json';
import { mountGlobe } from './viewer.js';
import './style.css';

const site = { id: 'a3f0a256-89aa-4cd1-9850-4e2d74911eb2', name: 'Raleigh', lat: 35.78, lng: -78.64 };
mountGlobe({
  container: document.querySelector('#globe'),
  sites: [site],
  world,
  initialCamera: { lat: 27, lng: -77, altitude: 1.75 },
  onSiteSelect: () => { document.querySelector('#selected').textContent = site.name; },
  showStatus: message => {
    const status = document.querySelector('#map-status');
    status.textContent = message;
    status.hidden = false;
  },
});
