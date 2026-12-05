import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  buildReservationWhatsAppUrl,
  buildServiceWhatsAppUrl,
  buildSubscriptionWhatsAppUrl,
  calculateTicketEstimate,
  countBlockServices,
  filterBlockSubgroups,
  filterCatalogueItems,
  generateReferenceCode,
  getShowcasePosition,
  parseBudgetUsd,
  sanitizeFilenameEntity,
  SubscriptionFormData,
  validateReservationForm,
  validateSubscriptionForm,
} from './p360Logic.ts';
import { SERVICE_BLOCKS } from '../data/servicesData.ts';

const VALID_SUBSCRIPTION: SubscriptionFormData = {
  subscriberType: 'Artiste',
  packageName: 'Package Artistes',
  entityName: 'Studio Horizon',
  managerName: 'Jean-Luc Kabongo',
  phone: '+243 835 109 601',
  city: 'Kinshasa',
  email: 'contact@studiohorizon.cd',
  sector: 'Musique',
  objectives: 'Lancement album et tournée',
  budget: '350 $',
  message: 'Besoin de 2 affiches + teaser',
};

describe('validateSubscriptionForm', () => {
  it('returns null for a valid subscription form', () => {
    assert.equal(validateSubscriptionForm(VALID_SUBSCRIPTION), null);
  });

  it('flags missing required fields in order', () => {
    assert.equal(
      validateSubscriptionForm({ ...VALID_SUBSCRIPTION, entityName: '   ' }),
      "Veuillez renseigner le nom de l'entité."
    );
    assert.equal(
      validateSubscriptionForm({ ...VALID_SUBSCRIPTION, email: '' }),
      "Veuillez renseigner l'adresse e-mail."
    );
  });

  it('rejects malformed email addresses', () => {
    assert.equal(
      validateSubscriptionForm({ ...VALID_SUBSCRIPTION, email: 'not-an-email' }),
      'Veuillez saisir une adresse e-mail valide.'
    );
  });
});

describe('validateReservationForm', () => {
  it('requires full name and phone', () => {
    assert.equal(
      validateReservationForm('', '+243835109601'),
      'Veuillez saisir votre nom complet.'
    );
    assert.equal(
      validateReservationForm('Marie', '   '),
      'Veuillez saisir votre numéro de téléphone.'
    );
    assert.equal(validateReservationForm('Marie', '+243835109601'), null);
  });
});

describe('parseBudgetUsd & calculateTicketEstimate', () => {
  it('parses formatted preset budgets with spaces and currency symbols', () => {
    assert.equal(parseBudgetUsd('1 500 $+'), 1500);
    assert.equal(parseBudgetUsd('350 $'), 350);
    assert.equal(parseBudgetUsd('aucun'), null);
  });

  it('computes ticket estimate with package multiplier and tier label', () => {
    const empty = calculateTicketEstimate('', 'Package PME');
    assert.equal(empty.amountUsd, null);
    assert.equal(empty.tickets, 0);

    const growth = calculateTicketEstimate('350 $', 'Package Artistes');
    assert.equal(growth.amountUsd, 350);
    assert.equal(growth.tickets, 15);
    assert.equal(growth.tierLabel, 'Pack Croissance');

    const enterprise = calculateTicketEstimate('1 500 $+', 'Package Sur mesure');
    assert.equal(enterprise.amountUsd, 1500);
    assert.equal(enterprise.tickets, 72);
    assert.equal(enterprise.tierLabel, 'Déploiement 360° Prioritaire');
  });
});

describe('WhatsApp URL builders & filename sanitization', () => {
  it('sanitizes entity names safely for PDF filenames', () => {
    assert.equal(sanitizeFilenameEntity('  Studio Horizon / 2027! '), 'Studio_Horizon_2027');
    assert.equal(sanitizeFilenameEntity('---'), '---');
    assert.equal(sanitizeFilenameEntity('   '), 'Dossier');
  });

  it('formats reference codes predictably', () => {
    assert.equal(generateReferenceCode('P360', 2027, 0), 'P360-2027-1000');
    assert.equal(generateReferenceCode('RES', 2027, 0.5), 'RES-2027-5500');
  });

  it('encodes subscription details into a wa.me URL', () => {
    const url = buildSubscriptionWhatsAppUrl(VALID_SUBSCRIPTION, 'P360-2027-4242');
    assert.ok(url.startsWith('https://wa.me/243835109601?text='));
    const decoded = decodeURIComponent(url.split('?text=')[1]);
    assert.match(decoded, /P360-2027-4242/);
    assert.match(decoded, /Studio Horizon/);
    assert.match(decoded, /Besoin de 2 affiches \+ teaser/);
  });

  it('encodes event reservation details into a wa.me URL', () => {
    const url = buildReservationWhatsAppUrl(
      { title: 'Rencontre Partenaires 2027', dateLabel: '30 Déc.', location: 'Kinshasa' },
      { reference: 'RES-2027-1234', fullName: 'Paul', phone: '+243800', seats: '2', note: '' }
    );
    const decoded = decodeURIComponent(url.split('?text=')[1]);
    assert.match(decoded, /RES-2027-1234/);
    assert.match(decoded, /Rencontre Partenaires 2027/);
    assert.doesNotMatch(decoded, /- Note :/);
  });
});

describe('filterCatalogueItems & getShowcasePosition', () => {
  it('filters catalogue items by category or returns all', () => {
    const items = [
      { id: '1', category: 'Design' },
      { id: '2', category: 'Imprimerie' },
    ];
    assert.equal(filterCatalogueItems(items, 'Tout').length, 2);
    assert.deepEqual(
      filterCatalogueItems(items, 'Design').map((i) => i.id),
      ['1']
    );
  });

  it('computes 3D carousel slot positions with modular wraparound', () => {
    assert.equal(getShowcasePosition(0, 0, 4), 'active');
    assert.equal(getShowcasePosition(1, 0, 4), 'next');
    assert.equal(getShowcasePosition(3, 0, 4), 'prev');
    assert.equal(getShowcasePosition(2, 0, 4), 'hidden');
    assert.equal(getShowcasePosition(0, 3, 4), 'next');
  });
});

describe('SERVICE_BLOCKS data & filtering', () => {
  it('exposes the 3 service blocks with complete item counts and summary bullets', () => {
    assert.equal(SERVICE_BLOCKS.length, 3);
    assert.equal(countBlockServices(SERVICE_BLOCKS[0]), 21);
    assert.equal(countBlockServices(SERVICE_BLOCKS[1]), 5);
    assert.equal(countBlockServices(SERVICE_BLOCKS[2]), 51);
    for (const block of SERVICE_BLOCKS) {
      assert.equal(block.summaryBullets.length, 5);
    }
  });

  it('filters subgroups cleanly by id or all', () => {
    const printingGroups = SERVICE_BLOCKS[2].subgroups;
    assert.equal(filterBlockSubgroups(printingGroups, 'all').length, 4);
    const grandFormat = filterBlockSubgroups(printingGroups, 'impression-grand-format');
    assert.equal(grandFormat.length, 1);
    assert.equal(grandFormat[0].items.length, 11);
  });

  it('builds a WhatsApp order URL for a service on +243 835109601', () => {
    const url = buildServiceWhatsAppUrl('Web & Communication en Ligne');
    assert.ok(url.startsWith('https://wa.me/243835109601?text='));
    const decoded = decodeURIComponent(url.split('?text=')[1]);
    assert.match(decoded, /Web & Communication en Ligne/);
  });
});
