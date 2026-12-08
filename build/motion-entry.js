// Imports ciblés de Motion (motion.dev) — bundle partagé par toutes les langues.
// animate « mini » (moteur WAAPI natif, léger) + inView + stagger.
// Exposé en global pour le JavaScript natif du site (main.js).
import { animate } from 'motion/mini';
import { inView, stagger } from 'motion';
window.ADMotion = { animate, inView, stagger };
