import { jsPDF } from 'jspdf';
import { WHATSAPP_NUMBER } from '../data/p360Data';
import {
  buildSubscriptionWhatsAppUrl,
  calculateTicketEstimate,
  generateReferenceCode,
  sanitizeFilenameEntity,
  SubscriptionFormData,
} from './p360Logic';

export type { SubscriptionFormData };

export interface GeneratedSubscriptionResult {
  reference: string;
  createdAt: string;
  filename: string;
  whatsappUrl: string;
  estimatedTickets: number;
  formData: SubscriptionFormData;
}

export function buildWhatsAppUrl(data: SubscriptionFormData, reference: string): string {
  return buildSubscriptionWhatsAppUrl(data, reference, WHATSAPP_NUMBER);
}

export function generateSubscriptionPDF(
  data: SubscriptionFormData,
  existingReference?: string
): GeneratedSubscriptionResult {
  const reference = existingReference || generateReferenceCode('P360');
  const createdAt = new Date().toLocaleDateString('fr-FR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });
  const estimate = calculateTicketEstimate(data.budget, data.packageName);

  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  // Header P360° Red Banner
  doc.setFillColor(225, 6, 0);
  doc.rect(0, 0, 210, 34, 'F');

  doc.setTextColor(255, 242, 240);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  doc.text('P360° — Souscription Professionnelle', 14, 16);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.text("Réseau POINT D'ACCÈS • Agence de Communication 360°", 14, 24);
  doc.text(`Réf : ${reference}  |  Date : ${createdAt}`, 14, 30);

  // Dark accent strip
  doc.setFillColor(11, 11, 11);
  doc.rect(0, 34, 210, 8, 'F');
  doc.setTextColor(255, 180, 168);
  doc.setFontSize(9);
  doc.text('DOSSIER OFFICIEL TICKETS DE SERVICES P360°', 14, 39.5);

  // Body Fields
  let y = 54;
  const rows: Array<[string, string]> = [
    ['Type de souscripteur', data.subscriberType],
    ['Package souhaité', data.packageName],
    ["Nom de l'entité", data.entityName],
    ['Responsable', data.managerName],
    ['Téléphone', data.phone],
    ['Ville', data.city],
    ['E-mail', data.email],
    ["Secteur d'activité", data.sector],
    ['Objectifs', data.objectives],
    [
      'Budget envisagé',
      estimate.tickets > 0
        ? `${data.budget} (~${estimate.tickets} Tickets P360° · ${estimate.tierLabel})`
        : data.budget,
    ],
  ];

  rows.forEach(([label, value], index) => {
    if (index % 2 === 0) {
      doc.setFillColor(246, 243, 242);
      doc.rect(14, y - 5, 182, 9, 'F');
    }

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(94, 63, 58);
    doc.text(label, 18, y + 1);

    doc.setFont('helvetica', 'normal');
    doc.setTextColor(28, 27, 27);
    const wrapped = doc.splitTextToSize(value || '—', 112);
    doc.text(wrapped, 80, y + 1);
    y += Math.max(9, wrapped.length * 5 + 4);
  });

  if (data.message.trim()) {
    y += 4;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(94, 63, 58);
    doc.text('Message libre / Précisions', 14, y);
    y += 6;
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(28, 27, 27);
    const wrappedMsg = doc.splitTextToSize(data.message.trim(), 182);
    doc.text(wrappedMsg, 14, y);
  }

  // Footer note
  doc.setDrawColor(233, 188, 181);
  doc.line(14, 272, 196, 272);
  doc.setFontSize(8.5);
  doc.setTextColor(120, 100, 96);
  doc.text(
    'Document généré via P360° PWA • À transmettre sur WhatsApp P360° (+243 835 109 601) pour activation des Tickets.',
    14,
    279
  );

  const safeEntity = sanitizeFilenameEntity(data.entityName);
  const filename = `Souscription_P360_${safeEntity}.pdf`;

  doc.save(filename);

  return {
    reference,
    createdAt,
    filename,
    whatsappUrl: buildWhatsAppUrl(data, reference),
    estimatedTickets: estimate.tickets,
    formData: data,
  };
}
