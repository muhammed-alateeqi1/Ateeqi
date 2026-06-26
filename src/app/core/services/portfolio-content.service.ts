import { Injectable, signal } from '@angular/core';
import { SERVICES, PROJECTS, PROCESS_STEPS, WHY_ITEMS, SKILL_GROUPS } from '../data/portfolio.data';
import { SITE_CONFIG } from '../data/site.config';
import { SocialLink } from '../models/social-link.model';

@Injectable({ providedIn: 'root' })
export class PortfolioContentService {
  readonly site = SITE_CONFIG;
  readonly services = signal(SERVICES).asReadonly();
  readonly projects = signal(PROJECTS).asReadonly();
  readonly processSteps = signal(PROCESS_STEPS).asReadonly();
  readonly whyItems = signal(WHY_ITEMS).asReadonly();
  readonly skillGroups = signal(SKILL_GROUPS).asReadonly();

  readonly socialLinks = signal<SocialLink[]>([
    { icon: 'telegram', label: 'تيليجرام', href: `https://t.me/${SITE_CONFIG.telegramUsername}` },
    {
      icon: 'instagram',
      label: 'إنستغرام',
      href: `https://www.instagram.com/${SITE_CONFIG.instagramUsername}/`,
    },
    { icon: 'facebook', label: 'فيسبوك', href: `https://www.facebook.com/${SITE_CONFIG.facebookUsername}/` },
    { icon: 'email', label: 'البريد الإلكتروني', href: `mailto:${SITE_CONFIG.email}` },
  ]).asReadonly();

  getProjectBySlug(slug: string) {
    return this.projects().find((project) => project.slug === slug);
  }
}
