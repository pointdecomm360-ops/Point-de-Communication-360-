import React, { useEffect, useState } from 'react';
import { Calendar, CheckCircle2, ExternalLink, MapPin, MessageCircle, Trash2, X } from 'lucide-react';
import { EventItem, WHATSAPP_NUMBER } from '../data/p360Data';
import {
  buildReservationWhatsAppUrl,
  EventReservation,
  generateReferenceCode,
  validateReservationForm,
} from '../utils/p360Logic';

interface ReservationModalProps {
  event: EventItem | null;
  existingReservation?: EventReservation | null;
  onClose: () => void;
  onBooked: (reservation: EventReservation) => void;
  onCancelled: (eventId: string) => void;
}

export const ReservationModal: React.FC<ReservationModalProps> = ({
  event,
  existingReservation,
  onClose,
  onBooked,
  onCancelled,
}) => {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [seats, setSeats] = useState('1');
  const [note, setNote] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [confirmedReservation, setConfirmedReservation] = useState<EventReservation | null>(null);

  useEffect(() => {
    if (!event) {
      setError(null);
      setConfirmedReservation(null);
      return;
    }

    if (existingReservation) {
      setFullName(existingReservation.fullName);
      setPhone(existingReservation.phone);
      setSeats(existingReservation.seats);
      setNote(existingReservation.note);
      setConfirmedReservation(null);
      setError(null);
    } else {
      setFullName('');
      setPhone('');
      setSeats('1');
      setNote('');
      setConfirmedReservation(null);
      setError(null);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [event?.id]);

  if (!event) return null;

  const handleClose = () => {
    setError(null);
    setConfirmedReservation(null);
    onClose();
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationError = validateReservationForm(fullName, phone);
    if (validationError) {
      setError(validationError);
      return;
    }

    const reservation: EventReservation = {
      eventId: event.id,
      reference: existingReservation?.reference || generateReferenceCode('RES'),
      fullName: fullName.trim(),
      phone: phone.trim(),
      seats,
      note: note.trim(),
      updatedAt: new Date().toISOString(),
    };

    setConfirmedReservation(reservation);
    setError(null);
    onBooked(reservation);
  };

  const activeDetails = confirmedReservation || {
    reference: existingReservation?.reference || 'Événement',
    fullName,
    phone,
    seats,
    note,
  };

  const whatsappUrl = buildReservationWhatsAppUrl(event, activeDetails, WHATSAPP_NUMBER);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/75 backdrop-blur-sm p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reservation-modal-title"
      onClick={handleClose}
    >
      <div
        className="w-full sm:max-w-md rounded-t-2xl sm:rounded-2xl bg-dark-surface-container border border-dark-outline-variant p-5 sm:p-6 space-y-4 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-10 h-1 rounded-full bg-dark-outline-variant mx-auto sm:hidden" />
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="font-label text-xs font-semibold text-dark-primary block">
              {existingReservation ? `Réservation ${existingReservation.reference}` : 'Réservation P360°'}
            </span>
            <h3
              id="reservation-modal-title"
              className="font-headline text-lg font-bold text-dark-on-surface mt-0.5"
            >
              {event.title}
            </h3>
            <p className="text-xs text-dark-on-surface-variant mt-1 flex flex-wrap items-center gap-x-2 gap-y-1">
              <span className="inline-flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-dark-primary" aria-hidden="true" />
                {event.dateLabel}
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-dark-primary" aria-hidden="true" />
                {event.location}
              </span>
            </p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Fermer la réservation"
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg text-dark-on-surface-variant hover:text-dark-on-surface hover:bg-dark-surface-container-high transition-colors shrink-0"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {!confirmedReservation ? (
          <form onSubmit={handleSubmit} noValidate className="space-y-3">
            <div>
              <label
                htmlFor="res-name"
                className="block font-label text-xs font-semibold text-dark-on-surface-variant mb-1"
              >
                Nom complet *
              </label>
              <input
                id="res-name"
                type="text"
                required
                value={fullName}
                onChange={(e) => {
                  setFullName(e.target.value);
                  if (error) setError(null);
                }}
                placeholder="Ex: Jean-Luc Kabongo"
                className="w-full min-h-[44px] bg-p360-black border border-dark-outline-variant rounded-md px-3 py-2 text-sm text-dark-on-surface placeholder:text-dark-outline focus:border-dark-primary focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label
                  htmlFor="res-phone"
                  className="block font-label text-xs font-semibold text-dark-on-surface-variant mb-1"
                >
                  Téléphone / WhatsApp *
                </label>
                <input
                  id="res-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="+243..."
                  className="w-full min-h-[44px] bg-p360-black border border-dark-outline-variant rounded-md px-3 py-2 text-sm text-dark-on-surface placeholder:text-dark-outline focus:border-dark-primary focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="res-seats"
                  className="block font-label text-xs font-semibold text-dark-on-surface-variant mb-1"
                >
                  Places
                </label>
                <select
                  id="res-seats"
                  value={seats}
                  onChange={(e) => setSeats(e.target.value)}
                  className="w-full min-h-[44px] bg-p360-black border border-dark-outline-variant rounded-md px-3 py-2 text-sm text-dark-on-surface focus:border-dark-primary focus:outline-none"
                >
                  <option value="1">1 place</option>
                  <option value="2">2 places</option>
                  <option value="3">3 places</option>
                  <option value="5+">5+ places (Groupe)</option>
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="res-note"
                className="block font-label text-xs font-semibold text-dark-on-surface-variant mb-1"
              >
                Précision (optionnel)
              </label>
              <input
                id="res-note"
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Entreprise, artiste, demande..."
                className="w-full min-h-[44px] bg-p360-black border border-dark-outline-variant rounded-md px-3 py-2 text-sm text-dark-on-surface placeholder:text-dark-outline focus:border-dark-primary focus:outline-none"
              />
            </div>

            {error && (
              <p
                role="alert"
                className="text-xs font-medium text-dark-primary bg-p360-red/15 border border-p360-red/40 rounded-lg px-3 py-2"
              >
                {error}
              </p>
            )}

            <div className="flex flex-col gap-2 pt-1">
              <button
                type="submit"
                className="w-full min-h-[46px] py-2.5 px-5 rounded-full bg-p360-red text-dark-on-primary-container font-label text-sm font-bold hover:brightness-110 transition"
              >
                {existingReservation ? 'Mettre à jour la réservation' : 'Confirmer la réservation'}
              </button>

              {existingReservation && (
                <button
                  type="button"
                  onClick={() => {
                    onCancelled(event.id);
                    handleClose();
                  }}
                  className="w-full min-h-[44px] py-2 px-4 rounded-full border border-dark-outline-variant text-dark-on-surface-variant hover:text-dark-primary hover:border-dark-primary/50 font-label text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition"
                >
                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Annuler cette réservation</span>
                </button>
              )}
            </div>
          </form>
        ) : (
          <div className="bg-dark-surface-container-low border border-p360-red rounded-xl p-5 text-center space-y-3">
            <CheckCircle2 className="w-9 h-9 text-dark-primary mx-auto" aria-hidden="true" />
            <div className="space-y-1">
              <h4 className="font-title text-base font-bold text-dark-on-surface">
                Place réservée !
              </h4>
              <p className="text-xs text-dark-on-surface-variant">
                Référence <span className="font-mono text-dark-on-surface">{confirmedReservation.reference}</span> pour {seats} {seats === '1' ? 'place' : 'places'}. Finalisez sur WhatsApp P360°.
              </p>
            </div>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 min-h-[44px] py-2.5 px-5 rounded-full bg-p360-red text-dark-on-primary-container font-label text-sm font-bold hover:brightness-110 transition"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Valider sur WhatsApp P360°</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        )}
      </div>
    </div>
  );
};
