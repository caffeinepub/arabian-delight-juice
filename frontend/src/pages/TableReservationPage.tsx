import React, { useState } from 'react';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useMakeReservation, useReservationsByUser, useCancelReservation } from '../hooks/useQueries';
import { CalendarDays, Clock, Users, Phone, User, Lock, CheckCircle, XCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Skeleton } from '@/components/ui/skeleton';
import { toast } from 'sonner';
import type { Reservation } from '../backend';

function generateTimeSlots(): string[] {
  const slots: string[] = [];
  for (let hour = 11; hour <= 22; hour++) {
    for (const min of [0, 30]) {
      if (hour === 22 && min === 30) break;
      const h = hour > 12 ? hour - 12 : hour;
      const ampm = hour >= 12 ? 'PM' : 'AM';
      const m = min === 0 ? '00' : '30';
      slots.push(`${h}:${m} ${ampm}`);
    }
  }
  return slots;
}

const TIME_SLOTS = generateTimeSlots();

export default function TableReservationPage() {
  const { identity, login } = useInternetIdentity();
  const principal = identity?.getPrincipal();
  const makeReservation = useMakeReservation();
  const { data: reservations, isLoading } = useReservationsByUser(principal);
  const cancelReservation = useCancelReservation();

  const [form, setForm] = useState({
    name: '',
    phone: '',
    date: '',
    time: '',
    partySize: '2',
  });
  const [confirmedId, setConfirmedId] = useState<string | null>(null);

  if (!identity) {
    return (
      <main className="min-h-screen pt-24 pb-16 px-4 flex items-center justify-center">
        <div className="text-center max-w-sm">
          <div className="w-16 h-16 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-4">
            <Lock className="w-8 h-8 text-gold" />
          </div>
          <h2 className="font-serif text-2xl font-bold text-foreground mb-2">Sign In Required</h2>
          <p className="text-muted-foreground mb-6">Please sign in to make a table reservation.</p>
          <Button onClick={login} className="btn-gold border-0">Sign In</Button>
        </div>
      </main>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.date || !form.time || !form.partySize) {
      toast.error('Please fill in all fields');
      return;
    }
    if (!principal) return;

    const reservationId = `RES-${Date.now()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
    const reservation: Reservation = {
      reservationId,
      userId: principal,
      name: form.name,
      phone: form.phone,
      date: form.date,
      time: form.time,
      partySize: BigInt(parseInt(form.partySize)),
      status: 'Pending',
    };

    try {
      await makeReservation.mutateAsync(reservation);
      setConfirmedId(reservationId);
      setForm({ name: '', phone: '', date: '', time: '', partySize: '2' });
      toast.success('Table reserved successfully!');
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to make reservation';
      toast.error(message);
    }
  };

  const handleCancel = async (reservationId: string) => {
    try {
      await cancelReservation.mutateAsync(reservationId);
      toast.success('Reservation cancelled');
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to cancel reservation';
      toast.error(message);
    }
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <main className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="ornament justify-center mb-2">
            <span className="font-display text-xs tracking-widest text-gold uppercase">Reserve</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-foreground">
            Table <span className="gold-text">Reservation</span>
          </h1>
          <p className="text-muted-foreground mt-2 text-sm">
            Book your table at Arabian Delight Juice, Korutla
          </p>
        </div>

        {/* Confirmation Banner */}
        {confirmedId && (
          <div className="mb-6 p-4 rounded-2xl bg-green-500/10 border border-green-500/30 flex items-start gap-3">
            <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-green-400 text-sm">Reservation Confirmed!</p>
              <p className="text-xs text-muted-foreground mt-0.5">
                ID: <span className="font-mono text-gold">{confirmedId}</span>
              </p>
            </div>
          </div>
        )}

        {/* Form */}
        <div className="card-luxury rounded-2xl p-6 mb-8">
          <h2 className="font-serif text-lg font-semibold text-foreground mb-5 flex items-center gap-2">
            <CalendarDays className="w-5 h-5 text-gold" />
            Book a Table
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="res-name" className="text-foreground/80 flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-gold" /> Name *
                </Label>
                <Input
                  id="res-name"
                  value={form.name}
                  onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                  placeholder="Your full name"
                  required
                  className="bg-input border-gold/30 focus:border-gold"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="res-phone" className="text-foreground/80 flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-gold" /> Phone *
                </Label>
                <Input
                  id="res-phone"
                  value={form.phone}
                  onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                  placeholder="+91 XXXXX XXXXX"
                  required
                  className="bg-input border-gold/30 focus:border-gold"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="res-date" className="text-foreground/80 flex items-center gap-1.5">
                  <CalendarDays className="w-3.5 h-3.5 text-gold" /> Date *
                </Label>
                <Input
                  id="res-date"
                  type="date"
                  value={form.date}
                  min={today}
                  onChange={e => setForm(f => ({ ...f, date: e.target.value }))}
                  required
                  className="bg-input border-gold/30 focus:border-gold"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-foreground/80 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-gold" /> Time *
                </Label>
                <Select
                  value={form.time}
                  onValueChange={val => setForm(f => ({ ...f, time: val }))}
                  required
                >
                  <SelectTrigger className="bg-input border-gold/30 focus:border-gold">
                    <SelectValue placeholder="Select time" />
                  </SelectTrigger>
                  <SelectContent className="bg-card border-gold/30">
                    {TIME_SLOTS.map(slot => (
                      <SelectItem key={slot} value={slot}>{slot}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-foreground/80 flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-gold" /> Party Size *
              </Label>
              <Select
                value={form.partySize}
                onValueChange={val => setForm(f => ({ ...f, partySize: val }))}
              >
                <SelectTrigger className="bg-input border-gold/30 focus:border-gold">
                  <SelectValue placeholder="Number of guests" />
                </SelectTrigger>
                <SelectContent className="bg-card border-gold/30">
                  {Array.from({ length: 20 }, (_, i) => i + 1).map(n => (
                    <SelectItem key={n} value={String(n)}>
                      {n} {n === 1 ? 'Guest' : 'Guests'}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <Button
              type="submit"
              disabled={makeReservation.isPending}
              className="w-full btn-gold border-0 py-3 font-semibold mt-2"
            >
              {makeReservation.isPending ? 'Booking...' : 'Confirm Reservation'}
            </Button>
          </form>
        </div>

        {/* Existing Reservations */}
        <div>
          <h2 className="font-serif text-xl font-semibold text-foreground mb-4">
            My Reservations
          </h2>
          {isLoading ? (
            <div className="space-y-3">
              {[1, 2].map(i => <Skeleton key={i} className="h-24 rounded-2xl bg-card" />)}
            </div>
          ) : !reservations || reservations.length === 0 ? (
            <div className="text-center py-10 text-muted-foreground card-luxury rounded-2xl">
              <CalendarDays className="w-10 h-10 text-gold/30 mx-auto mb-2" />
              <p className="text-sm">No reservations yet</p>
            </div>
          ) : (
            <div className="space-y-4">
              {[...reservations].reverse().map(res => (
                <div key={res.reservationId} className="card-luxury rounded-2xl p-5">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="font-mono text-xs text-gold font-bold">{res.reservationId}</p>
                      <p className="font-semibold text-foreground mt-1">{res.name}</p>
                      <div className="flex flex-wrap gap-3 mt-2 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <CalendarDays className="w-3.5 h-3.5 text-gold" /> {res.date}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-gold" /> {res.time}
                        </span>
                        <span className="flex items-center gap-1">
                          <Users className="w-3.5 h-3.5 text-gold" /> {res.partySize.toString()} guests
                        </span>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <span className={`text-xs px-2 py-1 rounded-full border ${
                        res.status === 'Confirmed'
                          ? 'border-green-500/40 text-green-400 bg-green-500/10'
                          : res.status === 'Cancelled'
                          ? 'border-destructive/40 text-destructive bg-destructive/10'
                          : 'border-gold/40 text-gold bg-gold/10'
                      }`}>
                        {res.status}
                      </span>
                      {(res.status === 'Pending' || res.status === 'Confirmed') && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleCancel(res.reservationId)}
                          disabled={cancelReservation.isPending}
                          className="border-destructive/40 text-destructive hover:bg-destructive/10 text-xs h-7"
                        >
                          <XCircle className="w-3.5 h-3.5 mr-1" />
                          Cancel
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
