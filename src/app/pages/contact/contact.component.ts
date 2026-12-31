import { Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { DomSanitizer } from '@angular/platform-browser';
import { SITE } from '../../core/data/site.data';
import { PHOTO } from '../../core/data/home.data';
import { Icon } from '../../shared/components/icon/icon.component';
import { PageHero } from '../../shared/components/page-hero/page-hero.component';

@Component({
  selector: 'app-contact',
  imports: [PageHero, ReactiveFormsModule, Icon],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss',
})
export class Contact {
  readonly site = SITE;
readonly image = '/assets/images/gallery-04-1779231837-0.webp';
  readonly map = inject(DomSanitizer).bypassSecurityTrustResourceUrl(SITE.map);
  readonly reasons = [
    'General inquiry',
    'Rate quote',
    'Group or long stay',
    'Lost & found',
    'Privacy data request',
  ];
  readonly busy = signal(false);
  readonly status = signal('');
  readonly form = inject(NonNullableFormBuilder).group({
    first: ['', Validators.required],
    last: [''],
    email: ['', [Validators.required, Validators.email]],
    phone: [''],
    reason: ['General inquiry'],
    message: ['', Validators.required],
    sms: [false],
  });

  async send() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.status.set('Please add your first name, a valid email and a message.');
      return;
    }
    const v = this.form.getRawValue();
    if (!SITE.formEndpoint) {
      const body = `Name: ${v.first} ${v.last}\nEmail: ${v.email}\nPhone: ${v.phone}\nText messages OK: ${v.sms ? 'yes' : 'no'}\n\n${v.message}`;
      location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(v.reason)}&body=${encodeURIComponent(body)}`;
      this.status.set(
        `Your email app should open with the message ready. Press send there, or call ${SITE.phone}.`,
      );
      return;
    }
    this.busy.set(true);
    try {
      const res = await fetch(SITE.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(v),
      });
      if (!res.ok) throw new Error(String(res.status));
      this.form.reset();
      this.status.set('Thank you. Your message was sent.');
    } catch {
      this.status.set(`Sorry, the message did not send. Please call ${SITE.phone}.`);
    } finally {
      this.busy.set(false);
    }
  }
}
