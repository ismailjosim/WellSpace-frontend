import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import nextConfig from '../next.config';
import { getNavItemsByRole } from '../src/lib/navitems.config';
import { formatDateTime } from '../src/lib/formatters.ts';

describe('Phase 1 Frontend broken features (TDD)', () => {
  it('next.config.ts Permissions-Policy allows self camera and microphone for telehealth', async () => {
    const headerRules = await nextConfig.headers?.();
    const rootRule = headerRules?.find((r) => r.source === '/:path*');
    const permHeader = rootRule?.headers.find((h) => h.key === 'Permissions-Policy');

    assert.ok(permHeader, 'Expected Permissions-Policy header');
    assert.ok(
      permHeader.value.includes('camera=(self)'),
      `Expected camera=(self), got: ${permHeader.value}`
    );
    assert.ok(
      permHeader.value.includes('microphone=(self)'),
      `Expected microphone=(self), got: ${permHeader.value}`
    );
  });

  it('doctor/dashboard/page.tsx does not link to 404 my-appointments or my-prescriptions routes', () => {
    const pageSrc = fs.readFileSync(
      path.join(process.cwd(), 'src/app/(dashboardLayout)/doctor/dashboard/page.tsx'),
      'utf8'
    );
    assert.equal(pageSrc.includes('/doctor/dashboard/my-appointments'), false);
    assert.equal(pageSrc.includes('/doctor/dashboard/my-prescriptions'), false);
    assert.equal(pageSrc.includes('/doctor/dashboard/appointments'), true);
    assert.equal(pageSrc.includes('/doctor/dashboard/prescriptions'), true);
  });

  it('Shop nav items do not contain duplicate /shop/dashboard hrefs', () => {
    const sections = getNavItemsByRole('SHOP_MANAGER');
    const hrefs = sections.flatMap((s) => s.items.map((item) => item.href));
    const uniqueHrefs = new Set(hrefs);
    assert.equal(hrefs.length, uniqueHrefs.size, `Duplicate nav hrefs found: ${hrefs.join(', ')}`);
  });

  it('formatDateTime formats deterministically in UTC across SSR and client', () => {
    const formatted = formatDateTime('2026-11-15T18:30:00.000Z');
    // In UTC, 2026-11-15T18:30:00Z is Nov 15, 2026, 06:30 PM (never Nov 16 in UTC+6!)
    assert.ok(
      formatted.includes('Nov 15, 2026') && formatted.includes('06:30 PM'),
      `Expected UTC-consistent Nov 15, 2026 06:30 PM, got: ${formatted}`
    );
  });

  it('authService and registerPatient use seconds for cookie maxAge and env-aware secure flags', () => {
    const authServiceSrc = fs.readFileSync(
      path.join(process.cwd(), 'src/services/auth/authService.ts'),
      'utf8'
    );
    assert.equal(
      authServiceSrc.includes('1000 * 60 * 60'),
      false,
      'authService must use seconds, not milliseconds, for cookie maxAge'
    );

    const registerSrc = fs.readFileSync(
      path.join(process.cwd(), 'src/services/auth/registerPatient.ts'),
      'utf8'
    );
    assert.equal(
      registerSrc.includes('secure: true'),
      false,
      'registerPatient must use isProduction for secure cookie flag'
    );
  });

  it('PatientPrescriptionList links to /dashboard/my-prescriptions/[id] and ContactForm does not fake submit with setTimeout', () => {
    const rxListSrc = fs.readFileSync(
      path.join(
        process.cwd(),
        'src/components/modules/Patient/PatientPrescription/PatientPrescriptionList.tsx'
      ),
      'utf8'
    );
    assert.ok(
      rxListSrc.includes('/dashboard/my-prescriptions/${prescription.id}'),
      'PatientPrescriptionList must link each prescription card to its detail page'
    );

    const contactSrc = fs.readFileSync(
      path.join(process.cwd(), 'src/app/(commonLayout)/contact/contact-form.tsx'),
      'utf8'
    );
    assert.equal(
      contactSrc.includes('setTimeout'),
      false,
      'ContactForm must not simulate submission with setTimeout'
    );
  });

  it('DoctorProfileContent has appointment booking CTA and uses BDT (৳) instead of USD ($)', () => {
    const profileSrc = fs.readFileSync(
      path.join(process.cwd(), 'src/components/modules/DoctorDetails/DoctorProfileContent.tsx'),
      'utf8'
    );
    assert.ok(
      profileSrc.includes('BookAppointmentDialog'),
      'DoctorProfileContent should provide working booking CTA via BookAppointmentDialog'
    );
    assert.equal(profileSrc.includes('DollarSign'), false);
    assert.equal(profileSrc.includes('$${doctor.appointmentFee}'), false);
  });
});
