# Al-Masa Dental demo site

Static site, no build step: open `index.html`. Works on GitHub Pages and installs as an app (PWA).

- Clinic data in `assets/js/data.js`: doctor, two branches (Abnoub, Bani Mohamed El-Shehabia), 9 services with sample "from" prices, aftercare guides, team.
- WhatsApp bookings and calls go to 201021248809 during the demo. Switch `whatsapp` and `phone` to the clinic's number before going live.
- Prices, branch hours and the doctor's details are samples until the clinic confirms them. No reviews are shown until real ones exist.
- Logo: the molar cut as a diamond, redrawn as clean vector from the first brand board, in medical blue and aqua. Files in `assets/img/`.
- Patient side: 5-step booking that ends in a ready WhatsApp message, "My visits" with add-to-calendar, change and cancel, medical history form, aftercare guides, urgent pain button.
- Team portal (`#team`): reception (today's schedule, confirm, remind, arrivals, queue, walk-ins), doctor (queue, patient file with tooth chart, treatment plan, notes, printable prescription), admin (KPIs, 14-day chart, prices and hours editors that update the site, team, WhatsApp template, CSV export). Demo data, saved on the device only.
- Light and dark mode, Arabic and English, floating liquid-glass bottom bar, logo intro once per session.

Release rule: change the cache name in `sw.js` and the `?v=` numbers in `index.html` on every release.
