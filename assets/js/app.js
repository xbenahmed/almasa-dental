/* Al-Masa Dental demo. Static, no build step. Staff screens use sample data saved on this device only. */
(function () {
  'use strict';
  var C = window.CLINIC, root = document.documentElement;
  var $ = function (s, el) { return (el || document).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var get = function (k, d) { try { var v = localStorage.getItem('almasa-' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } };
  var set = function (k, v) { try { localStorage.setItem('almasa-' + k, JSON.stringify(v)); } catch (e) {} };
  var ar = function () { return root.lang !== 'en'; };
  var L = function (o, f) { f = f || ''; return o[(f || '') + (ar() ? 'Ar' : 'En')] || o[ar() ? 'ar' : 'en'] || ''; };
  var nd = function (n) { return ar() ? String(n).replace(/\d/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }) : String(n); };
  var nf = function (n) { return new Intl.NumberFormat(ar() ? 'ar-EG' : 'en-US').format(n); };
  var money = function (n) { return nf(n) + (ar() ? ' ج' : ' EGP'); };
  function tm(hhmm) { var p = hhmm.split(':'), h = +p[0], m = +p[1]; var d = new Date(2000, 0, 1, h, m); return d.toLocaleTimeString(ar() ? 'ar-EG' : 'en-US', { hour: 'numeric', minute: '2-digit' }); }
  var DAYS = { ar: ['الحد', 'الاتنين', 'التلات', 'الأربع', 'الخميس', 'الجمعة', 'السبت'], en: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] };
  var dayName = function (i) { return DAYS[ar() ? 'ar' : 'en'][i]; };
  var iso = function (d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  function dateLabel(s, long) { var d = new Date(s + 'T12:00'); return d.toLocaleDateString(ar() ? 'ar-EG' : 'en-GB', long ? { weekday: 'long', day: 'numeric', month: 'long' } : { day: 'numeric', month: 'short' }); }
  function hash(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }

  /* ---------- text ---------- */
  var T = {
    ar: {
      home: 'الرئيسية', services: 'الخدمات', book: 'احجز', appts: 'ملفي', team: 'العيادة', skip: 'تخطي', timeL: 'الساعة', all: 'الكل', sendReq: 'ابعت طلب الحجز', demoReq: 'نسخة عرض: الطلب بيظهر لشاشة الاستقبال على نفس الجهاز.', myReqs: 'طلباتي',
      loginH: 'ادخل ملفك', loginP: 'برقم موبايلك والكود المكتوب في روشتتك', loginP2: 'برقم موبايلك', codeL: 'كود الملف', login: 'ادخل', errLogin: 'الرقم أو الكود مش صح', noFile: 'مفيش ملف بالرقم ده لسه. أول زيارة بتعملك ملف.',
      demoLogin: 'للتجربة', hello: 'أهلاً', logout: 'خروج', nextAppt: 'ميعادك الجاي', myRx: 'روشتاتي', xrays: 'صور الأشعة', tipsH: 'نصايح لسنانك', docNotes: 'ملاحظات الدكتور', assess: 'التقييم والتشخيص',
      noVisits: 'لسه مفيش زيارات في ملفك.', openRx: 'افتح الروشتة', addXray: 'ارفع صورة أشعة', newReqs: 'طلبات جديدة من الموقع', noReqs: 'مفيش طلبات جديدة', reschedule: 'غيّر الميعاد', saveTime: 'احفظ وأكّد',
      repH: 'تقرير الاستقبال', allAppts: 'كل المواعيد', ledger: 'المصاريف والإيرادات', income: 'إيرادات', expense: 'مصاريف', net: 'الصافي', item: 'البند', amount: 'المبلغ', addEntry: 'ضيف',
      fromVisits: 'كشوفات خلصت', visitSaved: 'الزيارة اتحفظت في ملف المريض', prevVisits: 'زيارات سابقة', patientL: 'المريض', dateL: 'التاريخ', rxSite: 'ملفك على موقعنا', scanQr: 'امسح الكود أو ادخل من «ملفي»', signL: 'توقيع الدكتور', reqStatus: 'حالة الطلب', tel: 'موبايل',
      heroEy: 'أبنوب · بني محمد الشهابية', heroH: 'ابتسامتك <em>جوهرة</em>',
      heroP: 'د. محمد يحيى زكريا · جراحة الفم والأسنان',
      bookNow: 'احجز ميعادك', call: 'اتصل', pain: 'عندي ألم دلوقتي', fromP: 'كشف', sterile: 'تعقيم كامل لكل مريض', twoBranches: 'فرعين',
      openToday: 'فاتحين النهارده', closedToday: 'مقفول النهارده', nextSlots: 'أقرب ميعاد', planFirst: 'خطة علاج مكتوبة', planFirstS: 'بالسعر قبل أي خطوة',
      quickT: 'حجز سريع', branch: 'الفرع', service: 'الخدمة', go: 'شوف المواعيد',
      svcEy: 'الخدمات', svcH: 'كل اللي سنانك محتاجاه في مكان واحد', svcP: 'كل خدمة مكتوب جنبها سعرها المبدئي. السعر النهائي بيتحدد بعد الكشف ومكتوب في خطتك.',
      from: 'يبدأ من', fixed: 'السعر', samplePrices: 'الأسعار تجريبية.',
      firstEy: 'أول زيارة', firstH: 'هتدخل وانت عارف كل حاجة',
      f1: 'احجز من الموقع', f1p: 'تختار الفرع والخدمة والميعاد، والحجز يوصل العيادة على واتساب.',
      f2: 'املا تاريخك المرضي', f2p: 'من «مواعيدي» قبل ما تيجي، عشان الكشف ياخد وقته في سنانك مش في الورق.',
      f3: 'كشف وخطة مكتوبة', f3p: 'الدكتور يشرحلك بالأشعة، وتاخد خطة فيها كل جلسة وسعرها.',
      f4: 'متابعة بعدها', f4p: 'تعليمات مكتوبة بعد العلاج، وتذكير بميعادك الجاي على واتساب.',
      techEy: 'الأمان والدقة', techH: 'اللي مش بتشوفه بيفرق',
      t1: 'تعقيم كل أداة', t1p: 'أدوات مغلفة ومعقمة لكل مريض، وبتتفتح قدامك.',
      t2: 'أشعة رقمية', t2p: 'صورة أوضح وإشعاع أقل، والدكتور يشرحلك عليها.',
      t3: 'جراحة الفم تخصصنا', t3p: 'ضرس العقل والخلع الجراحي بإيد متخصص، وبراحة.',
      priceEy: 'الأسعار', priceH: 'السعر قبل ما تحجز', svcCol: 'الخدمة', priceCol: 'يبدأ من',
      docEy: 'الدكتور', photoSlot: 'مكان صورة الدكتور الحقيقية من جلسة التصوير',
      d1: 'أخصائي طب وجراحة الفم والأسنان', d2: 'بيشرح كل خطوة قبل ما يعملها', d3: 'خطة علاج مكتوبة بالسعر', d4: 'فرعين: أبنوب وبني محمد الشهابية',
      brEy: 'الفروع', brH: 'الفروع', dirs: 'الاتجاهات', bookHere: 'احجز هنا',
      faqEy: 'أسئلة بتتسأل كتير', faqH: 'قبل ما تيجي',
      q1: 'هل لازم أحجز قبلها؟', a1: 'الحجز بيوفر عليك الانتظار. لو عندك ألم شديد، ابعت على واتساب «ألم» وهنشوف أقرب ميعاد.',
      q2: 'الكشف بكام؟', a2: 'سعر الكشف مكتوب في جدول الأسعار، وبعد الكشف بتاخد خطة مكتوبة فيها سعر كل جلسة.',
      q3: 'هل بتكشفوا على الأطفال؟', a3: 'أيوه، فيه زيارة مخصوصة للأطفال بهدوء ومن غير خوف.',
      q4: 'أقدر أغيّر ميعادي؟', a4: 'من «مواعيدي» دوس تغيير الميعاد، وهتتبعت رسالة للعيادة على واتساب.',
      demo: 'نسخة عرض · الأسعار والمواعيد تجريبية',
      apptsH: 'مواعيدي', apptsP: 'حجوزاتك من الموبايل ده، وكل اللي تحتاجه قبل وبعد الزيارة.',
      noAppts: 'مفيش حجوزات لسه.', history: 'التاريخ المرضي', historyS: 'املاها مرة واحدة قبل أول زيارة', after: 'بعد العلاج', afterS: 'خلع، حشو، عصب، تبييض',
      urgent: 'عندي ألم', urgentS: 'كلّمنا أو ابعت «ألم» على واتساب',
      st_new: 'طلب جديد', st_conf: 'متأكد', st_wait: 'في الانتظار', st_in: 'مع الدكتور', st_done: 'خلصت', st_cancel: 'اتلغى',
      addCal: 'أضف للتقويم', change: 'تغيير الميعاد', cancel: 'إلغاء', ref: 'رقم الحجز',
      step: 'خطوة', of: 'من', chooseBranch: 'اختار الفرع', chooseService: 'اختار الخدمة', chooseTime: 'اليوم والساعة', yourData: 'بياناتك', review: 'المراجعة',
      notSure: 'مش متأكد؟ اختار «كشف واستشارة»', next: 'التالي', back: 'رجوع', name: 'الاسم', phone: 'موبايل (واتساب)', firstVisit: 'أول زيارة', noteL: 'ملاحظة (اختياري)',
      noteP: 'مثلاً: ألم في ضرس', errName: 'اكتب اسمك', errPhone: 'رقم موبايل مصري ١١ رقم', confirm: 'ابعت على واتساب',
      when: 'الميعاد', checkupFee: 'سعر الكشف', doneT: 'طلبك وصل للعيادة', doneP: 'الاستقبال هيكلمك يأكد الميعاد، وتقدر تتابع الطلب من «ملفي».', ok: 'تمام', openWa: 'افتح واتساب تاني',
      noSlots: 'مفيش مواعيد فاضية اليوم ده', closed: 'مقفول',
      settings: 'الإعدادات', lang: 'اللغة', look: 'الشكل', light: 'فاتح', dark: 'غامق', installL: 'التطبيق', installB: 'ثبّت الماسة على موبايلك',
      teamH: 'بوابة فريق العيادة', teamP: 'نسخة عرض ببيانات تجريبية.',
      rPatient: 'المريض', rPatientP: 'الحجز ومواعيده وتاريخه المرضي وتعليماته', rDesk: 'الاستقبال', rDeskP: 'حجوزات النهارده، التأكيد والتذكير، وصول المرضى والطابور',
      rDoc: 'الدكتور', rDocP: 'طابور الكشف، ملف المريض، خريطة الأسنان، الخطة والروشتة', rAdmin: 'الإدارة', rAdminP: 'الأسعار والمواعيد والفريق والتقارير',
      sampleData: 'بيانات تجريبية للعرض', today: 'النهارده', bookedToday: 'حجوزات النهارده', arrived: 'وصلوا', waiting: 'مستنيين', newPts: 'مرضى جداد',
      schedule: 'جدول اليوم', queue: 'طابور الانتظار', walkin: 'مريض من غير حجز', confirmB: 'أكّد', remind: 'فكّره', arriveB: 'وصل', enter: 'دخّل', allBranches: 'الكل',
      emptyQ: 'مفيش حد مستني دلوقتي', fromSite: 'من الموقع', msgPrev: 'رسالة للمريض', sendWa: 'ابعت على واتساب', sampleNum: 'رقم تجريبي: في النسخة الحقيقية الرسالة بتروح للمريض مباشرة.',
      copy: 'انسخ الرسالة', copied: 'اتنسخت', docQueue: 'الكشف دلوقتي', nextPt: 'دخّل اللي عليه الدور', openFile: 'افتح الملف', file: 'ملف المريض',
      alerts: 'تنبيهات طبية', chart: 'خريطة الأسنان', plan: 'خطة العلاج', notes: 'ملاحظات الزيارة', rx: 'الروشتة', rxP: 'الدكتور بيكتب الدوا والجرعة بنفسه', printRx: 'اطبع الروشتة',
      addItem: 'ضيف للخطة', total: 'الإجمالي', finish: 'خلّص الزيارة', sendAfter: 'ابعت تعليمات بعد العلاج', age: 'العمر', visits: 'زيارات',
      s_ok: 'سليمة', s_caries: 'تسوس', s_filled: 'حشو', s_rct: 'عصب', s_crown: 'تركيبة', s_missing: 'مخلوعة', s_implant: 'زرعة',
      month: 'الشهر ده', visitsM: 'زيارات', revenue: 'إيراد تقديري', show: 'نسبة الحضور', last14: 'الزيارات آخر ١٤ يوم', pricesT: 'الخدمات والأسعار', hoursT: 'مواعيد الفروع',
      staffT: 'الفريق', save: 'احفظ', saved: 'اتحفظ، والموقع اتحدث بالأسعار الجديدة', exportCsv: 'نزّل الحجوزات Excel', reset: 'رجّع البيانات التجريبية', topSvc: 'أكتر الخدمات طلبًا',
      waT: 'رسالة التذكير', remindTpl: 'أهلاً {name}، بنفكّرك بميعادك في عيادة الماسة بكرة {time} فرع {branch}. لو محتاج تغيّر الميعاد رد على الرسالة دي.',
      waSettings: 'رقم واتساب العيادة', demoWa: 'دلوقتي رقم المطوّر للعرض', hFrom: 'من', hTo: 'لحد', historySaved: 'اتحفظت على موبايلك', sendClinic: 'ابعتها للعيادة',
      hDiab: 'سكر', hBp: 'ضغط', hHeart: 'قلب', hBlood: 'سيولة أو أدوية سيولة', hPreg: 'حمل', hAllergy: 'حساسية من أدوية (اكتبها)', hMeds: 'أدوية بتاخدها بانتظام',
      callNow: 'اتصل دلوقتي', waPain: 'ابعت «ألم» على واتساب', back2: 'رجوع للأدوار', addVisit: 'ضيف', walkName: 'اسم المريض', paid: 'اتدفع'
    },
    en: {
      home: 'Home', services: 'Services', book: 'Book', appts: 'My file', team: 'Clinic', skip: 'Skip', timeL: 'Time', all: 'See all', sendReq: 'Send booking request', demoReq: 'Demo: the request shows on the reception screen on this same device.', myReqs: 'My requests',
      loginH: 'Open your file', loginP: 'With your mobile and the code on your prescription', loginP2: 'With your mobile number', codeL: 'File code', login: 'Open', errLogin: 'Wrong number or code', noFile: 'No file for this number yet. Your first visit creates one.',
      demoLogin: 'Try', hello: 'Hi', logout: 'Log out', nextAppt: 'Your next visit', myRx: 'My prescriptions', xrays: 'X-rays', tipsH: 'Tips for your teeth', docNotes: 'Doctor\'s notes', assess: 'Assessment & diagnosis',
      noVisits: 'No visits in your file yet.', openRx: 'Open prescription', addXray: 'Upload X-ray', newReqs: 'New requests from the site', noReqs: 'No new requests', reschedule: 'Change time', saveTime: 'Save & confirm',
      repH: 'Reception report', allAppts: 'All appointments', ledger: 'Expenses & income', income: 'Income', expense: 'Expenses', net: 'Net', item: 'Item', amount: 'Amount', addEntry: 'Add',
      fromVisits: 'Finished visits', visitSaved: 'Visit saved to the patient file', prevVisits: 'Past visits', patientL: 'Patient', dateL: 'Date', rxSite: 'Your file online', scanQr: 'Scan the code or open “My file”', signL: 'Signature', reqStatus: 'Request status', tel: 'Mobile',
      heroEy: 'Abnoub · Bani Mohamed El-Shehabia', heroH: 'Your smile is a <em>jewel</em>',
      heroP: 'Dr. Mohamed Yehia Zakaria · Oral & dental surgery',
      bookNow: 'Book a visit', call: 'Call', pain: 'I am in pain now', fromP: 'Check-up', sterile: 'Full sterilisation per patient', twoBranches: 'Two branches',
      openToday: 'Open today', closedToday: 'Closed today', nextSlots: 'Next free', planFirst: 'Written treatment plan', planFirstS: 'with prices before any step',
      quickT: 'Quick booking', branch: 'Branch', service: 'Service', go: 'See times',
      svcEy: 'Services', svcH: 'Everything your teeth need, in one place', svcP: 'Every service shows its starting price. The final price is set after the check-up and written in your plan.',
      from: 'From', fixed: 'Price', samplePrices: 'Sample prices.',
      firstEy: 'First visit', firstH: 'Walk in knowing everything',
      f1: 'Book online', f1p: 'Pick a branch, service and time; the booking reaches the clinic on WhatsApp.',
      f2: 'Fill your medical history', f2p: 'From “My visits” before you come, so the visit is about your teeth, not paperwork.',
      f3: 'Check-up and written plan', f3p: 'The doctor explains on the X-ray and you get a plan with every session and its price.',
      f4: 'Follow-up', f4p: 'Written aftercare, and a WhatsApp reminder of your next visit.',
      techEy: 'Safety & precision', techH: 'What you don\'t see matters',
      t1: 'Every tool sterilised', t1p: 'Sealed, sterilised instruments for each patient, opened in front of you.',
      t2: 'Digital X-ray', t2p: 'A clearer image with less radiation, explained to you on screen.',
      t3: 'Oral surgery is our specialty', t3p: 'Wisdom teeth and surgical extractions by a specialist, gently.',
      priceEy: 'Prices', priceH: 'Know the price before you book', svcCol: 'Service', priceCol: 'From',
      docEy: 'The doctor', photoSlot: 'Space for the doctor\'s real photo from the shoot',
      d1: 'Oral & dental surgery specialist', d2: 'Explains every step before doing it', d3: 'Written treatment plan with prices', d4: 'Two branches: Abnoub and El-Shehabia',
      brEy: 'Branches', brH: 'Branches', dirs: 'Directions', bookHere: 'Book here',
      faqEy: 'FAQ', faqH: 'Before you come',
      q1: 'Do I need to book?', a1: 'Booking saves you the wait. In severe pain, send “pain” on WhatsApp and we will find the nearest slot.',
      q2: 'How much is a check-up?', a2: 'The check-up price is in the price table, and after it you get a written plan with every session priced.',
      q3: 'Do you treat children?', a3: 'Yes, there is a calm visit designed for children.',
      q4: 'Can I change my appointment?', a4: 'In “My visits” tap Change, and a WhatsApp message goes to the clinic.',
      demo: 'Demo · sample prices and hours',
      apptsH: 'My visits', apptsP: 'Your bookings on this phone, and everything you need before and after a visit.',
      noAppts: 'No bookings yet.', history: 'Medical history', historyS: 'Fill it once before your first visit', after: 'Aftercare', afterS: 'Extraction, filling, root canal, whitening',
      urgent: 'In pain', urgentS: 'Call us or send “pain” on WhatsApp',
      st_new: 'New request', st_conf: 'Confirmed', st_wait: 'In the waiting room', st_in: 'With the doctor', st_done: 'Done', st_cancel: 'Cancelled',
      addCal: 'Add to calendar', change: 'Change time', cancel: 'Cancel', ref: 'Booking no.',
      step: 'Step', of: 'of', chooseBranch: 'Choose a branch', chooseService: 'Choose a service', chooseTime: 'Day and time', yourData: 'Your details', review: 'Review',
      notSure: 'Not sure? Choose “Check-up & consultation”', next: 'Next', back: 'Back', name: 'Name', phone: 'Mobile (WhatsApp)', firstVisit: 'First visit', noteL: 'Note (optional)',
      noteP: 'e.g. molar pain', errName: 'Enter your name', errPhone: 'Valid Egyptian mobile, 11 digits', confirm: 'Send on WhatsApp',
      when: 'Time', checkupFee: 'Check-up fee', doneT: 'Request sent', doneP: 'Reception will call to confirm. Follow the request in “My file”.', ok: 'Done', openWa: 'Open WhatsApp again',
      noSlots: 'No free times that day', closed: 'Closed',
      settings: 'Settings', lang: 'Language', look: 'Look', light: 'Light', dark: 'Dark', installL: 'App', installB: 'Install Al-Masa on your phone',
      teamH: 'Clinic team portal', teamP: 'Demo with sample data.',
      rPatient: 'Patient', rPatientP: 'Booking, visits, medical history and aftercare', rDesk: 'Reception', rDeskP: 'Today\'s bookings, confirmations, reminders, arrivals and queue',
      rDoc: 'Doctor', rDocP: 'Exam queue, patient file, tooth chart, plan and prescription', rAdmin: 'Admin', rAdminP: 'Prices, hours, team and reports',
      sampleData: 'Sample data for the demo', today: 'Today', bookedToday: 'Booked today', arrived: 'Arrived', waiting: 'Waiting', newPts: 'New patients',
      schedule: 'Today\'s schedule', queue: 'Waiting queue', walkin: 'Walk-in patient', confirmB: 'Confirm', remind: 'Remind', arriveB: 'Arrived', enter: 'Send in', allBranches: 'All',
      emptyQ: 'Nobody is waiting now', fromSite: 'From the site', msgPrev: 'Message to the patient', sendWa: 'Send on WhatsApp', sampleNum: 'Sample number: in the real system the message goes straight to the patient.',
      copy: 'Copy message', copied: 'Copied', docQueue: 'In the chair', nextPt: 'Send in the next patient', openFile: 'Open file', file: 'Patient file',
      alerts: 'Medical alerts', chart: 'Tooth chart', plan: 'Treatment plan', notes: 'Visit notes', rx: 'Prescription', rxP: 'The doctor writes the medicine and dose himself', printRx: 'Print prescription',
      addItem: 'Add to plan', total: 'Total', finish: 'Finish visit', sendAfter: 'Send aftercare', age: 'Age', visits: 'visits',
      s_ok: 'Healthy', s_caries: 'Caries', s_filled: 'Filled', s_rct: 'Root canal', s_crown: 'Crown', s_missing: 'Missing', s_implant: 'Implant',
      month: 'This month', visitsM: 'Visits', revenue: 'Estimated revenue', show: 'Show-up rate', last14: 'Visits, last 14 days', pricesT: 'Services & prices', hoursT: 'Branch hours',
      staffT: 'Team', save: 'Save', saved: 'Saved; the site now shows the new prices', exportCsv: 'Download bookings (Excel)', reset: 'Restore sample data', topSvc: 'Most requested services',
      waT: 'Reminder message', remindTpl: 'Hi {name}, a reminder of your visit at Al-Masa Dental tomorrow at {time}, {branch} branch. Reply here to change it.',
      waSettings: 'Clinic WhatsApp number', demoWa: 'Developer\'s number for the demo', hFrom: 'From', hTo: 'To', historySaved: 'Saved on your phone', sendClinic: 'Send to the clinic',
      hDiab: 'Diabetes', hBp: 'Blood pressure', hHeart: 'Heart condition', hBlood: 'Blood thinners', hPreg: 'Pregnancy', hAllergy: 'Drug allergies (write them)', hMeds: 'Regular medicines',
      callNow: 'Call now', waPain: 'Send “pain” on WhatsApp', back2: 'Back to roles', addVisit: 'Add', walkName: 'Patient name', paid: 'Paid'
    }
  };
  var t = function (k) { return T[ar() ? 'ar' : 'en'][k] || k; };

  /* ---------- icons ---------- */
  var I = function (d, extra) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"' + (extra || '') + '>' + d + '</svg>'; };
  var ICON = {
    home: I('<path d="M4 11 12 4l8 7"/><path d="M6 10v9a1 1 0 0 0 1 1h3v-5h4v5h3a1 1 0 0 0 1-1v-9"/>'),
    services: I('<path d="M7 3c-2 0-3.5 1.6-3.5 4 0 3 1.5 4.5 2 8 .3 2.5 1 6 2.3 6 1.4 0 1.4-4 2.2-6 .4-1 1.6-1 2 0 .8 2 .8 6 2.2 6 1.3 0 2-3.5 2.3-6 .5-3.5 2-5 2-8 0-2.4-1.5-4-3.5-4-2 0-3 1-5 1S9 3 7 3Z"/>'),
    book: I('<path d="M12 3 4 10l8 11 8-11-8-7Z"/><path d="M4 10h16M9 10l3 11 3-11M8.5 6.5 9 10M15.5 6.5 15 10"/>'),
    appts: I('<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M8 3v4M16 3v4M3.5 10h17M8 14h3M8 17h6"/>'),
    team: I('<circle cx="9" cy="8" r="3.2"/><path d="M3.5 19.5c.6-3.3 2.8-5 5.5-5s4.9 1.7 5.5 5"/><circle cx="17" cy="9" r="2.4"/><path d="M15.5 14.6c2.5-.2 4.4 1.3 5 4.4"/>'),
    sun: I('<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>'),
    moon: I('<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z"/>'),
    gear: I('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z"/>'),
    x: I('<path d="M6 6l12 12M18 6 6 18"/>'),
    wa: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.6 0-3.1-.4-4.4-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1 2.7c.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2l-.4-.2Z"/></svg>',
    phone: I('<path d="M5 3.5h3.2l1.6 4-2 1.3a11 11 0 0 0 5.4 5.4l1.3-2 4 1.6V17a2.5 2.5 0 0 1-2.7 2.5A15.5 15.5 0 0 1 2.5 6.2 2.5 2.5 0 0 1 5 3.5Z"/>'),
    pin: I('<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/>'),
    clock: I('<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>'),
    shield: I('<path d="M12 3 5 6v6c0 4.5 3 7.7 7 9 4-1.3 7-4.5 7-9V6l-7-3Z"/><path d="m9 12 2 2 4-4"/>'),
    xray: I('<rect x="3.5" y="4" width="17" height="16" rx="3"/><path d="M9 8c-1.2 0-2 1-2 2.3 0 2 1 2.7 1.3 5 .2 1 .5 2 1 2s.7-1.5 1-2.3c.2-.6.9-.6 1.1 0 .3.8.5 2.3 1 2.3s.8-1 1-2c.3-2.3 1.3-3 1.3-5C14.7 9 14 8 12.8 8c-1 0-1.4.5-1.9.5S10 8 9 8Z"/>'),
    scalpel: I('<path d="M14 4 4 14l3 3 3-1 9-9a2.1 2.1 0 0 0-3-3Z"/><path d="M4 14l-1 6 6-1"/>'),
    file: I('<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>'),
    care: I('<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"/>'),
    alert: I('<path d="M12 4 2.5 20h19L12 4Z"/><path d="M12 10v4M12 17h.01"/>'),
    plus: I('<path d="M12 5v14M5 12h14"/>'),
    check: I('<path d="m5 12.5 4.5 4.5L19 7.5"/>'),
    bell: I('<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15L6 16Z"/><path d="M10 20a2 2 0 0 0 4 0"/>'),
    chart: I('<path d="M4 20V10M10 20V4M16 20v-7M21 20H3"/>'),
    print: I('<path d="M7 9V3.5h10V9"/><rect x="3.5" y="9" width="17" height="8" rx="2"/><path d="M7 14h10v6.5H7z"/>'),
    door: I('<path d="M5 21V4a1 1 0 0 1 1-1h9l4 2v16"/><path d="M3 21h18M12 12h.01"/>'),
    dl: I('<path d="M12 3v12m0 0-4-4m4 4 4-4"/><path d="M4 17v1a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-1"/>'),
    svc: {
      consult: I('<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.3-4.3M8.5 11h5M11 8.5v5"/>'),
      filling: I('<path d="M7 3.5c-2 0-3.5 1.6-3.5 4 0 3 1.5 4.5 2 8 .3 2.5 1 6 2.3 6 1.4 0 1.4-4 2.2-6 .4-1 1.6-1 2 0 .8 2 .8 6 2.2 6 1.3 0 2-3.5 2.3-6 .5-3.5 2-5 2-8 0-2.4-1.5-4-3.5-4-2 0-3 1-5 1s-2.7-1-4.7-1Z"/><circle cx="12" cy="8.5" r="2" fill="currentColor"/>'),
      root: I('<path d="M7 3.5c-2 0-3.5 1.6-3.5 4 0 3 1.5 4.5 2 8 .3 2.5 1 6 2.3 6 1.4 0 1.4-4 2.2-6 .4-1 1.6-1 2 0 .8 2 .8 6 2.2 6 1.3 0 2-3.5 2.3-6 .5-3.5 2-5 2-8 0-2.4-1.5-4-3.5-4-2 0-3 1-5 1s-2.7-1-4.7-1Z"/><path d="M9.5 8.5 8.5 18M14.5 8.5l1 9.5"/>'),
      surgery: I('<path d="M14 4 4 14l3 3 3-1 9-9a2.1 2.1 0 0 0-3-3Z"/><path d="M4 14l-1 6 6-1"/>'),
      clean: I('<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>'),
      white: I('<path d="M12 3 9.5 9.5 3 12l6.5 2.5L12 21l2.5-6.5L21 12l-6.5-2.5L12 3Z"/>'),
      crown: I('<path d="M4 8l4 4 4-7 4 7 4-4-1.5 10h-13L4 8Z"/><path d="M6 21h12"/>'),
      implant: I('<path d="M8 3.5h8l-1 5H9l-1-5Z"/><path d="M9.5 8.5h5M10 11h4M10.5 13.5h3M11 16h2M11.5 18.5h1"/>'),
      kids: I('<circle cx="12" cy="12" r="8.5"/><path d="M8.5 14.5c.9 1.2 2.1 1.8 3.5 1.8s2.6-.6 3.5-1.8M9 9.5h.01M15 9.5h.01"/>')
    }
  };

  /* ---------- data helpers ---------- */
  function services() { var o = get('prices', {}); return C.services.map(function (s) { var c = Object.assign({}, s); if (o[s.id]) c.price = o[s.id]; return c; }); }
  function svc(id) { return services().filter(function (s) { return s.id === id; })[0] || services()[0]; }
  function branches() { var o = get('hours', {}); return C.branches.map(function (b) { var c = Object.assign({}, b); if (o[b.id]) Object.assign(c, o[b.id]); return c; }); }
  function br(id) { return branches().filter(function (b) { return b.id === id; })[0] || branches()[0]; }
  function waNum() { return get('wa', C.whatsapp); }
  function waLink(num, text) { return 'https://wa.me/' + num + '?text=' + encodeURIComponent(text); }
  function bookings() { return get('bookings', []); }
  function saveBookings(b) { set('bookings', b); paintCount(); }
  function slots(b) { var out = [], f = b.from.split(':'), e = b.to.split(':'), m = +f[0] * 60 + +f[1], end = +e[0] * 60 + +e[1]; for (; m + 30 <= end; m += 30) out.push(String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0')); return out; }
  function taken(bid, date) {
    var all = slots(br(bid)), out = {};
    all.forEach(function (s) { if (hash(bid + date + s) % 100 < 38) out[s] = 1; });
    bookings().forEach(function (k) { if (k.branch === bid && k.date === date && k.status !== 'cancel') out[k.time] = 1; });
    var now = new Date(); if (date === iso(now) && bid === (branches().filter(openToday)[0] || branches()[0]).id) all.slice(0, NAMES.length).forEach(function (s) { out[s] = 1; });
    if (date === iso(now)) all.forEach(function (s) { var p = s.split(':'); if (+p[0] * 60 + +p[1] <= now.getHours() * 60 + now.getMinutes() + 30) out[s] = 1; });
    return out;
  }
  function openToday(b) { return b.days.indexOf(new Date().getDay()) > -1; }
  function nextFree(b) {
    for (var i = 0; i < 14; i++) { var d = new Date(); d.setDate(d.getDate() + i); if (b.days.indexOf(d.getDay()) < 0) continue; var ds = iso(d), tk = taken(b.id, ds), fr = slots(b).filter(function (s) { return !tk[s]; }); if (fr.length) return { date: ds, times: fr.slice(0, 3) }; }
    return null;
  }

  /* ---------- toast & sheet ---------- */
  var toastT;
  function toast(m) { var el = $('#toast'); el.textContent = m; el.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(function () { el.classList.remove('show'); }, 2600); }
  var lastFocus;
  var shH = null;
  function openSheet(title, body, foot) {
    shH = null; $('#shT').dataset.k = ''; if (!$('#sheet').classList.contains('show')) { lastFocus = document.activeElement; if (!(history.state && history.state.sheet)) history.pushState({ sheet: 1 }, ''); }
    $('#shT').textContent = title; $('#shB').innerHTML = body; var f = $('#shF'); f.innerHTML = foot || ''; f.hidden = !foot;
    $('#shB').scrollTop = 0; var s = $('#sheet'); s.inert = false; s.classList.add('show'); $('#scrim').classList.add('show'); document.body.style.overflow = 'hidden';
    setTimeout(function () { $('#shX').focus({ preventScroll: true }); }, 50);
  }
  function closeSheet() { shH = null; $('#shT').dataset.k = ''; var s = $('#sheet'); s.classList.remove('show'); s.inert = true; $('#scrim').classList.remove('show'); document.body.style.overflow = ''; if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true }); }
  $('#scrim').addEventListener('click', function () { closeSheet(); }); $('#shX').addEventListener('click', function () { closeSheet(); });
  $('#shB').addEventListener('click', function (e) { if (shH) shH(e); });
  (function () { var sh = $('#sheet'), y0 = 0, dy = 0, on = false;
    sh.addEventListener('touchstart', function (e) { if (innerWidth > 899 || !e.target.closest('.grab,.sh-h') || e.target.closest('button')) return; on = true; y0 = e.touches[0].clientY; dy = 0; sh.style.transition = 'none'; }, { passive: true });
    sh.addEventListener('touchmove', function (e) { if (!on) return; dy = Math.max(0, e.touches[0].clientY - y0); sh.style.transform = 'translate(-50%,' + dy + 'px)'; }, { passive: true });
    sh.addEventListener('touchend', function () { if (!on) return; on = false; sh.style.transition = ''; sh.style.transform = ''; if (dy > 90) closeSheet(); });
  })();
  addEventListener('popstate', function () { if ($('#sheet').classList.contains('show')) closeSheet(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && $('#sheet').classList.contains('show')) closeSheet(); });

  /* ---------- gem svg ---------- */
  var FILL = ['url(#gt)', '#2E9FD6', '#5FCDE4', 'url(#gl)', 'url(#gr)'];
  function gem(cls) { return '<svg class="' + (cls || '') + '" viewBox="0 0 1200 1250" aria-hidden="true">' + window.GEM.map(function (d, i) { return '<path fill="' + FILL[i] + '" d="' + d + '"/>'; }).join('') + '</svg>'; }

  /* ---------- HOME ---------- */
  function photo(id, w) { return C.imgBase + id + '?auto=format&fit=crop&w=' + (w || 600) + '&q=70'; }
  function renderHome() {
    var bs = branches(), sv = services(), open = bs.filter(openToday)[0], nb = bs.map(nextFree).filter(Boolean).sort(function (a, b) { return (a.date + a.times[0]) < (b.date + b.times[0]) ? -1 : 1; })[0];
    var h = '<section class="hero wrap"><h1 class="rv">' + t('heroH') + '</h1><p class="lead rv">' + t('heroP') + '</p>' +
      '<div class="hcard rv"><img src="' + photo(C.hero, 1200) + '" alt="" fetchpriority="high">' +
      '<div class="hpills"><span class="pill glass"><span class="dot"' + (open ? '' : ' style="background:var(--mute);box-shadow:none"') + '></span>' + (open ? t('openToday') + ' · ' + esc(L(open)) : t('closedToday')) + '</span></div>' +
      '<div class="feature glass"><div class="t"><small>' + t('nextSlots') + '</small><b>' + (nb ? dateLabel(nb.date, true) + ' · ' + tm(nb.times[0]) : '—') + '</b></div><button class="btn btn-pri btn-sm" data-book>' + t('book') + '</button></div></div>' +
      '<div class="cta rv"><button class="btn btn-pri" data-book>' + ICON.book + t('bookNow') + '</button><a class="btn btn-ghost" href="tel:' + C.phone + '">' + ICON.phone + t('call') + '</a></div></section>';
    h += '<section class="sec wrap"><div class="sec-h"><h2>' + t('services') + '</h2><button class="lnk" data-go="services">' + t('all') + '</button></div><div class="grid">' + sv.slice(0, 4).map(svcCard).join('') + '</div></section>';
    h += '<section class="sec wrap"><div class="sec-h"><h2>' + t('brH') + '</h2></div><div class="branches">' + bs.map(branchCard).join('') + '</div></section>';
    h += footer();
    $('#v-home').innerHTML = h;
  }
  function svcCard(s) {
    return '<button class="card svc rv" data-book-svc="' + s.id + '"><span class="ph"><img src="' + photo(s.img) + '" alt="" loading="lazy"></span><span class="tx"><b>' + esc(L(s)) + '</b><span class="pr">' + (s.fixed ? '' : t('from') + ' ') + '<em>' + money(s.price) + '</em></span></span></button>';
  }
  function priceTable() { return '<table class="ptable rv"><thead><tr><th>' + t('svcCol') + '</th><th>' + t('priceCol') + '</th></tr></thead><tbody>' + services().map(function (s) { return '<tr><td>' + esc(L(s)) + '</td><td>' + money(s.price) + '</td></tr>'; }).join('') + '</tbody></table>'; }
  function branchCard(b) {
    var o = openToday(b);
    return '<div class="card branch rv"><div class="bh"><h3>' + esc(L(b)) + '</h3><span class="open ' + (o ? 'y' : 'n') + '">' + (o ? t('openToday') : t('closedToday')) + '</span></div>' +
      '<p class="mute">' + b.days.map(dayName).join('، ') + ' · ' + tm(b.from) + ' – ' + tm(b.to) + '</p>' +
      '<div class="row"><button class="btn btn-pri btn-sm" data-book-br="' + b.id + '">' + t('bookHere') + '</button><a class="btn btn-ghost btn-sm" href="' + b.map + '" target="_blank" rel="noopener">' + ICON.pin + t('dirs') + '</a></div></div>';
  }
  function footer() {
    return '<footer class="foot"><div class="wrap"><img class="lt-only" src="assets/img/logo-vertical' + (root.dataset.mode === 'dark' ? '-dark' : '') + '.svg" alt="عيادة الماسة لطب الأسنان">' +
      '<div>' + L(C.doctor) + '</div><div class="demo">' + t('demo') + '</div></div></footer>';
  }

  /* ---------- SERVICES ---------- */
  function renderServices() {
    $('#v-services').innerHTML = '<section class="sec wrap phead"><div class="sec-h"><h2>' + t('services') + '</h2></div><div class="grid">' + services().map(svcCard).join('') + '</div><p class="note">' + t('samplePrices') + '</p></section>' + footer();
  }

  /* ---------- BOOKING ---------- */
  var BK = null;
  function startBooking(o) { BK = Object.assign({ step: 1, branch: null, service: null, date: null, time: null, name: get('me', {}).name || '', phone: get('me', {}).phone || '', first: true, note: '' }, o || {}); drawBooking(); }
  function drawBooking() {
    var s = BK.step, body = '<div class="prog">' + [1, 2, 3, 4, 5].map(function (i) { return '<i class="' + (i <= s ? 'on' : '') + '"></i>'; }).join('') + '</div>', title, foot = '', ok = true;
    if (s === 1) {
      title = t('chooseBranch');
      body += '<div class="opts">' + branches().map(function (b) { return '<button class="opt' + (BK.branch === b.id ? ' on' : '') + '" data-k="branch" data-v="' + b.id + '">' + ICON.pin.replace('<svg', '<svg style="width:24px;height:24px;color:var(--pri)"') + '<span class="t"><b>' + esc(L(b)) + '</b><small>' + b.days.map(dayName).join('، ') + ' · ' + tm(b.from) + '</small></span></button>'; }).join('') + '</div>';
      ok = !!BK.branch;
    } else if (s === 2) {
      title = t('chooseService');
      body += '<div class="opts">' + services().map(function (x) { return '<button class="opt' + (BK.service === x.id ? ' on' : '') + '" data-k="service" data-v="' + x.id + '"><img class="oimg" src="' + photo(x.img, 160) + '" alt=""><span class="t"><b>' + esc(L(x)) + '</b><small>' + (x.fixed ? t('fixed') : t('from')) + ' ' + money(x.price) + '</small></span></button>'; }).join('') + '</div>';
      ok = !!BK.service;
    } else if (s === 3) {
      title = t('chooseTime'); var b = br(BK.branch), days = '';
      for (var i = 0; i < 14; i++) { var d = new Date(); d.setDate(d.getDate() + i); var ds = iso(d), on = b.days.indexOf(d.getDay()) > -1; if (!BK.date && on && slots(b).some(function (x) { return !taken(b.id, ds)[x]; })) BK.date = ds;
        days += '<button class="day' + (BK.date === ds ? ' on' : '') + '" data-k="date" data-v="' + ds + '"' + (on ? '' : ' disabled') + '><span>' + dayName(d.getDay()) + '</span><b>' + nf(d.getDate()) + '</b><span>' + (on ? '' : t('closed')) + '</span></button>'; }
      body += '<div class="days">' + days + '</div>';
      if (BK.date) { var tk = taken(b.id, BK.date), sl = slots(b); body += '<div class="times">' + sl.map(function (x) { return '<button class="time' + (BK.time === x ? ' on' : '') + '" data-k="time" data-v="' + x + '"' + (tk[x] ? ' disabled' : '') + '>' + tm(x) + '</button>'; }).join('') + '</div>'; if (sl.every(function (x) { return tk[x]; })) body += '<p class="mute">' + t('noSlots') + '</p>'; }
      ok = !!(BK.date && BK.time);
    } else if (s === 4) {
      title = t('yourData');
      body += '<div style="display:grid;gap:12px"><div class="field" id="fN"><label for="bN">' + t('name') + '</label><input id="bN" autocomplete="name" value="' + esc(BK.name) + '"><span class="err"></span></div>' +
        '<div class="field" id="fP"><label for="bP">' + t('phone') + '</label><input id="bP" inputmode="tel" autocomplete="tel" dir="ltr" placeholder="01xxxxxxxxx" value="' + esc(BK.phone) + '"><span class="err"></span></div>' +
        '<label class="check"><input type="checkbox" id="bF"' + (BK.first ? ' checked' : '') + '>' + t('firstVisit') + '</label>' +
        '<div class="field"><label for="bT">' + t('noteL') + '</label><textarea id="bT" placeholder="' + t('noteP') + '">' + esc(BK.note) + '</textarea></div></div>';
    } else if (s === 5) {
      title = t('review'); var x = svc(BK.service);
      body += '<div class="sum"><div><span>' + t('branch') + '</span><b>' + esc(L(br(BK.branch))) + '</b></div><div><span>' + t('service') + '</span><b>' + esc(L(x)) + '</b></div>' +
        '<div><span>' + t('when') + '</span><b>' + dateLabel(BK.date, true) + ' · ' + tm(BK.time) + '</b></div><div><span>' + t('name') + '</span><b>' + esc(BK.name) + '</b></div>' +
        '<div><span>' + t('phone') + '</span><b dir="ltr">' + esc(BK.phone) + '</b></div><div><span>' + (x.fixed ? t('fixed') : t('from')) + '</span><b>' + money(x.price) + '</b></div></div><p class="note">' + t('samplePrices') + '</p>';
    }
    if (s === 6) {
      title = t('doneT');
      body = '<div class="done"><img src="assets/img/icon.svg" alt=""><small class="mute">' + t('ref') + '</small><div class="ref">' + nd(BK.ref) + '</div><p>' + t('doneP') + '</p><p class="note">' + t('demoReq') + '</p></div>';
      foot = '<button class="btn btn-pri" id="bDone">' + t('ok') + '</button>';
    } else {
      foot = (s > 1 ? '<button class="btn btn-ghost" id="bBack">' + t('back') + '</button>' : '') + '<button class="btn btn-pri" id="bNext"' + (ok ? '' : ' disabled') + '>' + (s === 5 ? ICON.check + t('sendReq') : t('next')) + '</button>';
    }
    var chg = BK._s !== s; BK._s = s;
    var head = s <= 5 ? t('step') + ' ' + nf(s) + ' ' + t('of') + ' ' + nf(5) + ' · ' + title : title;
    if ($('#sheet').classList.contains('show') && $('#shT').dataset.k === 'book') { $('#shT').textContent = head; $('#shB').innerHTML = body; $('#shF').innerHTML = foot; $('#shF').hidden = false; if (chg) $('#shB').scrollTop = 0; }
    else { openSheet(head, body, foot); $('#shT').dataset.k = 'book'; }
  }
  function normPhone(v) { var ph = String(v || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }).replace(/\D/g, ''); if (/^20\d{10}$/.test(ph)) ph = '0' + ph.slice(2); if (/^1\d{9}$/.test(ph)) ph = '0' + ph; return ph; }
  function readDetails() { BK.name = $('#bN').value.trim(); BK.phone = normPhone($('#bP').value); BK.first = $('#bF').checked; BK.note = $('#bT').value.trim(); }
  $('#shB').addEventListener('input', function (e) { var f = e.target.closest('.field.bad'); if (f) { f.classList.remove('bad'); var er = f.querySelector('.err'); if (er) er.textContent = ''; } });
  function validDetails() {
    readDetails(); var good = true;
    var n = $('#fN'), p = $('#fP');
    n.classList.toggle('bad', !BK.name); n.querySelector('.err').textContent = BK.name ? '' : t('errName'); if (!BK.name) good = false;
    var pv = /^01[0125]\d{8}$/.test(BK.phone); p.classList.toggle('bad', !pv); p.querySelector('.err').textContent = pv ? '' : t('errPhone'); if (!pv) good = false;
    return good;
  }
  function submitBooking() {
    var ref = String(1000 + (hash(BK.phone + BK.date + BK.time + Date.now()) % 9000));
    var list = bookings(); list.push({ ref: ref, name: BK.name, phone: BK.phone, service: BK.service, branch: BK.branch, date: BK.date, time: BK.time, first: BK.first, note: BK.note, status: 'new', src: 'web', at: Date.now() });
    saveBookings(list); set('me', { name: BK.name, phone: BK.phone });
    BK.ref = ref; BK.step = 6; drawBooking(); paintCount();
  }
  $('#sheet').addEventListener('click', function (e) {
    if ($('#shT').dataset.k !== 'book' || !BK) return;
    var o = e.target.closest('#shB [data-k]');
    if (o) { BK[o.dataset.k] = o.dataset.v; if (o.dataset.k === 'date') BK.time = null; if (o.dataset.k === 'branch') { BK.date = null; BK.time = null; }
      if (o.dataset.k === 'branch') { BK.step = BK.service ? 3 : 2; } if (o.dataset.k === 'service') { BK.step = 3; } drawBooking(); return; }
    if (e.target.closest('#bBack')) { if (BK.step === 4) readDetails(); BK.step--; drawBooking(); }
    else if (e.target.closest('#bNext')) { if (BK.step === 4 && !validDetails()) return; if (BK.step === 5) { submitBooking(); return; } BK.step++; drawBooking(); }
    else if (e.target.closest('#bDone')) { closeSheet(); go('appts'); }
  });

  /* ---------- PATIENT FILES (demo: saved on this device) ---------- */
  function pts() { return get('pts', {}); }
  function codeOf(phone) { return String(1000 + hash(phone + '-almasa') % 9000); }
  function ptOf(phone, name) { var o = pts(); if (!o[phone]) { o[phone] = { name: name || '', phone: phone, code: codeOf(phone), visits: [] }; set('pts', o); } return o[phone]; }
  function savePt(p) { var o = pts(); o[p.phone] = p; set('pts', o); }
  function img(ref, w) { return /^https?:/.test(ref) ? ref + (ref.indexOf('?') < 0 ? '?auto=format&fit=crop&w=' + (w || 600) + '&q=70' : '') : get('xr-' + ref, ''); }
  function seedDemo() {
    if (pts()['01000000002']) return;
    var d = new Date(); d.setDate(d.getDate() - 12); var p = ptOf('01000000002', ar() ? NAMES[2][0] : NAMES[2][1]);
    p.visits = [{ date: iso(d), service: 'consult', assess: ar() ? 'تسوس عميق في ضرس ٣٦ محتاج علاج عصب، وضرس العقل ٤٨ مدفون جزئيًا ومحتاج خلع جراحي.' : 'Deep caries on 36 needs a root canal; wisdom tooth 48 partly impacted, needs surgical extraction.',
      plan: [{ s: 'rootcanal', tooth: 36 }, { s: 'surgery', tooth: 48 }], rx: ar() ? '(نموذج للعرض)\nمسكن بعد الأكل عند اللزوم\nغسول فم مرتين في اليوم' : '(Demo sample)\nPainkiller after meals if needed\nMouthwash twice a day',
      notes: ar() ? 'الجلسة الجاية علاج العصب. بلاش مضغ على الناحية الشمال لحد الجلسة.' : 'Next session: root canal. Avoid chewing on the left until then.', xrays: [C.imgBase + '1777445374290-eedda5be8e5b'] }];
    var n = new Date(); n.setDate(n.getDate() + 5); p.next = { date: iso(n), time: '18:00', branch: 'abnoub', service: 'rootcanal' }; savePt(p);
  }
  var RXCSS = '.rxpad{background:#fff;color:#0E2A47;border-radius:18px;padding:22px 20px 16px;font-family:Plex,system-ui,sans-serif;position:relative;overflow:hidden;box-shadow:0 2px 14px rgba(14,58,102,.12)}' +
    '.rxpad::before{content:"";position:absolute;inset:0 0 auto 0;height:6px;background:linear-gradient(90deg,#2F9BEA,#15A89C,#7B6CF0)}' +
    '.rxpad .rh{display:flex;justify-content:space-between;align-items:center;gap:12px;padding-bottom:12px;border-bottom:1px solid #D9E8EF}.rxpad .rh img{height:54px}.rxpad .rh b{display:block;font-size:16px}.rxpad .rh small{color:#5B7085;font-size:12px}' +
    '.rxpad .rp{display:grid;grid-template-columns:1fr auto;gap:2px 12px;margin:12px 0 4px;font-size:13.5px}.rxpad .rp span{color:#5B7085}.rxpad .rx{font-family:Georgia,serif;font-size:34px;color:#1667B7;line-height:1;margin:10px 0 4px}' +
    '.rxpad .rb{white-space:pre-wrap;min-height:110px;font-size:15px;line-height:2;background:repeating-linear-gradient(transparent 0 29px,#E7F2F7 29px 30px);padding-top:2px}' +
    '.rxpad .rn{margin-top:10px;font-size:13px;background:#EEF8FB;border-radius:12px;padding:8px 12px}.rxpad .rn b{display:block;font-size:12px;color:#15A89C}' +
    '.rxpad .rf{display:flex;justify-content:space-between;align-items:flex-end;gap:12px;margin-top:14px;padding-top:10px;border-top:1px solid #D9E8EF;font-size:11.5px;color:#5B7085}.rxpad .rf .q{display:flex;gap:8px;align-items:center}.rxpad .rf svg{width:64px;height:64px;flex:none}.rxpad .rf .code{font-size:15px;color:#0E2A47;font-weight:600;letter-spacing:.12em}' +
    '.rxpad .sig{margin-top:16px;text-align:end;font-size:12px;color:#5B7085}.rxpad .sig i{display:inline-block;width:110px;border-bottom:1px solid #9FB4C4;margin-inline-start:8px}';
  function siteUrl() { return location.href.split('#')[0].split('?')[0]; }
  function qrSvg(text) { try { var q = qrcode(0, 'M'); q.addData(text); q.make(); return q.createSvgTag(3, 0); } catch (e) { return ''; } }
  function rxDoc(v, p) {
    var base = siteUrl().replace(/[^/]*$/, '');
    return '<div class="rxpad"><div class="rh"><div><b>' + esc(L(C.doctor)) + '</b><small>' + esc(L(C.doctor, 'title')) + '</small></div><img src="' + base + 'assets/img/logo-horizontal.svg" alt=""></div>' +
      '<div class="rp"><span>' + t('patientL') + '</span><span>' + t('dateL') + '</span><b>' + esc(p.name) + '</b><b>' + dateLabel(v.date) + '</b></div>' +
      (v.assess ? '<div class="rn"><b>' + t('assess') + '</b>' + esc(v.assess) + '</div>' : '') +
      '<div class="rx">℞</div><div class="rb">' + esc(v.rx || '') + '</div>' +
      (v.notes ? '<div class="rn"><b>' + t('docNotes') + '</b>' + esc(v.notes) + '</div>' : '') +
      '<div class="sig">' + t('signL') + '<i></i></div>' +
      '<div class="rf"><div>' + branches().map(function (b) { return esc(L(b) + ': ' + L(b, 'addr')); }).join('<br>') + '<br><span dir="ltr">' + esc(C.phone) + '</span></div>' +
      '<div class="q"><div><div>' + t('rxSite') + '</div><div>' + t('codeL') + '</div><div class="code">' + p.code + '</div></div>' + qrSvg(base + '#appts') + '</div></div></div>';
  }
  function rxSheet(v, p) { openSheet(t('myRx'), rxDoc(v, p), '<button class="btn btn-ghost" id="rxP">' + ICON.print + t('printRx') + '</button>'); $('#rxP').onclick = function () { printRx(v, p); }; }
  function imgSheet(src) { openSheet(t('xrays'), '<img src="' + esc(src) + '" alt="" style="width:100%;border-radius:16px;background:#000">'); }
  var TIPS = { ar: ['اغسل سنانك مرتين في اليوم دقيقتين كل مرة', 'استخدم خيط الأسنان مرة كل يوم', 'قلل السكريات والمشروبات الغازية بين الوجبات', 'غيّر الفرشة كل ٣ شهور', 'زور العيادة كل ٦ شهور للكشف والتنظيف'],
    en: ['Brush twice a day for two minutes', 'Floss once a day', 'Cut down on sugar and fizzy drinks between meals', 'Change your brush every 3 months', 'Visit for a check-up and cleaning every 6 months'] };

  /* ---------- MY FILE (patient) ---------- */
  var ST = { new: 'new', conf: 'ok', wait: 'wait', in: 'in', done: '', cancel: 'bad' };
  function apptCard(b) {
    var x = svc(b.service), past = b.date < iso(new Date());
    return '<div class="card"><div class="h"><b>' + esc(L(x)) + '</b><span class="badge ' + ST[b.status] + '">' + t('st_' + b.status) + '</span></div>' +
      '<div class="mute" style="font-size:14.5px">' + dateLabel(b.date, true) + ' · ' + tm(b.time) + ' · ' + esc(L(br(b.branch))) + '</div><small class="mute">' + t('ref') + ' ' + nd(b.ref) + '</small>' +
      (b.status === 'cancel' || b.status === 'done' || past ? '' : '<div class="acts"><button class="mini" data-ics="' + b.ref + '">' + ICON.appts + t('addCal') + '</button><button class="mini" data-chg="' + b.ref + '">' + ICON.wa + t('change') + '</button><button class="mini" data-cxl="' + b.ref + '">' + t('cancel') + '</button><a class="mini" href="' + br(b.branch).map + '" target="_blank" rel="noopener">' + ICON.pin + t('dirs') + '</a></div>') + '</div>';
  }
  function renderAppts() {
    var sess = get('sess', null), p = sess ? pts()[sess] : null;
    var mine = bookings().filter(function (b) { return b.src === 'web' && (p ? b.phone === p.phone : true); }).sort(function (a, b) { return (a.date + a.time) < (b.date + b.time) ? -1 : 1; });
    var h = '<div class="wrap phead"><div class="sec-h"><h2>' + (p ? t('hello') + ' ' + esc(p.name.split(' ')[0]) : t('appts')) + '</h2>' + (p ? '<button class="lnk" id="logout">' + t('logout') + '</button>' : '') + '</div>';
    h += '<div class="qacts"><button id="tHist">' + ICON.file + '<span>' + t('history') + '</span></button><button id="tAfter">' + ICON.care + '<span>' + t('after') + '</span></button><button id="tPain">' + ICON.alert + '<span>' + t('urgent') + '</span></button></div>';
    if (p) {
      var today = iso(new Date()), nx = mine.filter(function (b) { return b.date >= today && (b.status === 'new' || b.status === 'conf'); })[0] || (p.next && p.next.date >= today ? p.next : null);
      if (nx) h += '<div class="card nextc"><small>' + t('nextAppt') + '</small><b>' + dateLabel(nx.date, true) + ' · ' + tm(nx.time) + '</b><span class="mute">' + esc(L(svc(nx.service))) + ' · ' + esc(L(br(nx.branch))) + '</span></div>';
      var vs = (p.visits || []).slice().reverse();
      h += '<div class="sec-h" style="margin-top:20px"><h3>' + t('myRx') + '</h3></div>';
      h += vs.length ? '<div class="rxlist">' + vs.map(function (v, i) { return '<button class="rxitem" data-rxv="' + (vs.length - 1 - i) + '"><span class="ic">℞</span><span class="t"><b>' + esc(L(svc(v.service))) + '</b><small>' + dateLabel(v.date, true) + '</small></span><span class="lnk">' + t('openRx') + '</span></button>'; }).join('') + '</div>' : '<p class="mute">' + t('noVisits') + '</p>';
      var xs = []; (p.visits || []).forEach(function (v) { (v.xrays || []).forEach(function (r) { xs.push(r); }); });
      if (xs.length) h += '<div class="sec-h" style="margin-top:20px"><h3>' + t('xrays') + '</h3></div><div class="xgrid">' + xs.map(function (r) { return '<button data-xr="' + esc(r) + '"><img src="' + esc(img(r, 400)) + '" alt=""></button>'; }).join('') + '</div>';
      h += '<div class="sec-h" style="margin-top:20px"><h3>' + t('tipsH') + '</h3></div><ul class="tips">' + TIPS[ar() ? 'ar' : 'en'].map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>';
    } else {
      var need = C.loginNeedsCode !== false;
      h += '<div class="card login"><h3>' + t('loginH') + '</h3><p class="mute">' + t(need ? 'loginP' : 'loginP2') + '</p><div class="field" id="lgF"><input id="lgP" inputmode="tel" dir="ltr" placeholder="01xxxxxxxxx" autocomplete="tel">' +
        (need ? '<input id="lgC" inputmode="numeric" dir="ltr" maxlength="4" placeholder="' + t('codeL') + '" style="margin-top:8px">' : '') + '<span class="err"></span></div>' +
        '<button class="btn btn-pri btn-block" id="lgGo" style="margin-top:10px">' + t('login') + '</button><p class="note">' + t('demoLogin') + ': <span dir="ltr">01000000002</span>' + (need ? ' · ' + t('codeL') + ' <span dir="ltr">' + codeOf('01000000002') + '</span>' : '') + '</p></div>';
    }
    if (mine.length || !p) h += '<div class="sec-h" style="margin-top:20px"><h3>' + t('myReqs') + '</h3></div><div class="appt">' + (mine.length ? mine.map(apptCard).join('') : '<div class="card empty"><img src="assets/img/icon.svg" alt=""><p>' + t('noAppts') + '</p><button class="btn btn-pri" data-book>' + t('bookNow') + '</button></div>') + '</div>';
    h += '</div>' + footer();
    $('#v-appts').innerHTML = h;
  }
  function ics(b) {
    var x = svc(b.service), d = b.date.replace(/-/g, ''), s = b.time.replace(':', '') + '00', p = b.time.split(':'), e = new Date(2000, 0, 1, +p[0], +p[1] + (x.min || 30)), es = String(e.getHours()).padStart(2, '0') + String(e.getMinutes()).padStart(2, '0') + '00';
    var txt = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//AlMasa//Demo//AR', 'BEGIN:VEVENT', 'UID:' + b.ref + '@almasa', 'DTSTAMP:' + d + 'T000000', 'DTSTART;TZID=Africa/Cairo:' + d + 'T' + s, 'DTEND;TZID=Africa/Cairo:' + d + 'T' + es,
      'SUMMARY:' + (ar() ? 'عيادة الماسة: ' : 'Al-Masa Dental: ') + L(x), 'LOCATION:' + L(br(b.branch), 'addr'), 'BEGIN:VALARM', 'TRIGGER:-PT3H', 'ACTION:DISPLAY', 'DESCRIPTION:Reminder', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([txt], { type: 'text/calendar' })); a.download = 'almasa-' + b.ref + '.ics'; a.click();
  }
  function historyForm() {
    var hst = get('history', {}), keys = ['hDiab', 'hBp', 'hHeart', 'hBlood', 'hPreg'];
    openSheet(t('history'), '<div style="display:grid;gap:4px">' + keys.map(function (k) { return '<label class="check"><input type="checkbox" data-h="' + k + '"' + (hst[k] ? ' checked' : '') + '>' + t(k) + '</label>'; }).join('') +
      '<div class="field" style="margin-top:8px"><label for="hA">' + t('hAllergy') + '</label><input id="hA" value="' + esc(hst.allergy || '') + '"></div><div class="field"><label for="hM">' + t('hMeds') + '</label><input id="hM" value="' + esc(hst.meds || '') + '"></div></div>',
      '<button class="btn btn-ghost" id="hSave">' + t('save') + '</button><button class="btn btn-pri" id="hSend">' + ICON.wa + t('sendClinic') + '</button>');
    function read() { var o = {}; $$('[data-h]').forEach(function (c) { if (c.checked) o[c.dataset.h] = 1; }); o.allergy = $('#hA').value.trim(); o.meds = $('#hM').value.trim(); set('history', o); return o; }
    $('#hSave').onclick = function () { read(); toast(t('historySaved')); closeSheet(); };
    $('#hSend').onclick = function () { var o = read(), me = get('me', {}); var lines = keys.filter(function (k) { return o[k]; }).map(t); if (o.allergy) lines.push(t('hAllergy') + ': ' + o.allergy); if (o.meds) lines.push(t('hMeds') + ': ' + o.meds);
      window.open(waLink(waNum(), t('history') + (me.name ? ' · ' + me.name : '') + '\n' + (lines.join('\n') || '—')), '_blank', 'noopener'); closeSheet(); };
  }
  function aftercare(sel) {
    var A = C.aftercare, cur = sel || A[0].id;
    var draw = function () { var a = A.filter(function (x) { return x.id === cur; })[0];
      return '<div class="seg" style="flex-wrap:wrap">' + A.map(function (x) { return '<button data-ac="' + x.id + '" class="' + (x.id === cur ? 'on' : '') + '">' + esc(L(x)) + '</button>'; }).join('') + '</div>' +
        '<ol class="inst-steps">' + (ar() ? a.stepsAr : a.stepsEn).map(function (s, i) { return '<li><span class="inst-n">' + nf(i + 1) + '</span><span>' + esc(s) + '</span></li>'; }).join('') + '</ol><p class="note">' + (ar() ? 'تعليمات عامة. اتبع كلام الدكتور في حالتك.' : 'General guidance. Follow the doctor\'s advice for your case.') + '</p>'; };
    openSheet(t('after'), '<div id="acB">' + draw() + '</div>');
    $('#acB').addEventListener('click', function (e) { var b = e.target.closest('[data-ac]'); if (b) { cur = b.dataset.ac; $('#acB').innerHTML = draw(); } });
  }

  function moveSheet(ref) {
    var list = bookings(), b = list.filter(function (z) { return z.ref === ref; })[0]; if (!b) return; var bb = br(b.branch), days = [];
    for (var i = 0; i < 21 && days.length < 10; i++) { var d = new Date(); d.setDate(d.getDate() + i); if (bb.days.indexOf(d.getDay()) > -1) days.push(iso(d)); }
    openSheet(t('reschedule') + ' · ' + esc(b.name), '<div class="field"><label for="mvD">' + t('when') + '</label><select id="mvD">' + days.map(function (d) { return '<option value="' + d + '"' + (d === b.date ? ' selected' : '') + '>' + dateLabel(d, true) + '</option>'; }).join('') + '</select></div>' +
      '<div class="field" style="margin-top:10px"><label for="mvT">' + t('timeL') + '</label><select id="mvT">' + slots(bb).map(function (x) { return '<option value="' + x + '"' + (x === b.time ? ' selected' : '') + '>' + tm(x) + '</option>'; }).join('') + '</select></div>',
      '<button class="btn btn-pri" id="mvGo">' + ICON.check + t('saveTime') + '</button>');
    $('#mvGo').onclick = function () { var l = bookings(); l.forEach(function (z) { if (z.ref === ref) { z.date = $('#mvD').value; z.time = $('#mvT').value; z.status = 'conf'; } }); saveBookings(l); closeSheet(); renderTeam(); toast(ar() ? 'الميعاد اتغير واتأكد' : 'Time changed and confirmed'); };
  }
  function ledger() {
    var l = get('ledger', null); if (l) return l;
    var d = function (n) { var x = new Date(); x.setDate(x.getDate() - n); return iso(x); };
    l = ar() ? [{ k: 'out', d: 'خامات حشو وبنج (تجريبي)', a: 1800, at: d(2) }, { k: 'out', d: 'فاتورة الكهربا (تجريبي)', a: 650, at: d(5) }, { k: 'out', d: 'إيجار فرع أبنوب (تجريبي)', a: 3000, at: d(9) }, { k: 'in', d: 'كشوفات الأسبوع (تجريبي)', a: 5250, at: d(1) }]
      : [{ k: 'out', d: 'Filling materials (sample)', a: 1800, at: d(2) }, { k: 'out', d: 'Electricity bill (sample)', a: 650, at: d(5) }, { k: 'out', d: 'Abnoub rent (sample)', a: 3000, at: d(9) }, { k: 'in', d: 'Week\'s check-ups (sample)', a: 5250, at: d(1) }];
    set('ledger', l); return l;
  }

  /* ---------- TEAM PORTAL ---------- */
  var ROLE = 'pick', DESK_BR = 'all';
  var NAMES = [['أحمد عبد الرحيم', 'Ahmed Abdelrahim', 34], ['منى سيد', 'Mona Sayed', 28], ['محمود حسن', 'Mahmoud Hassan', 45], ['فاطمة علي', 'Fatma Ali', 52], ['يوسف جمال', 'Youssef Gamal', 9], ['سارة محمد', 'Sara Mohamed', 23], ['عمر خالد', 'Omar Khaled', 38], ['هبة إبراهيم', 'Heba Ibrahim', 31], ['كريم عادل', 'Karim Adel', 41]];
  var SVC_SEQ = ['consult', 'rootcanal', 'surgery', 'filling', 'kids', 'cleaning', 'crowns', 'consult', 'implant'];
  var ST0 = ['done', 'done', 'in', 'wait', 'wait', 'conf', 'conf', 'new', 'conf'];
  function deskList() {
    var today = iso(new Date()), open = branches().filter(openToday)[0] || branches()[0], saved = get('desk-' + today, {}), times = slots(open);
    var list = NAMES.map(function (n, i) {
      var id = 'S' + i, s = saved[id] || {};
      return { id: id, name: ar() ? n[0] : n[1], age: n[2], phone: '0100000000' + i, sample: true, service: SVC_SEQ[i], branch: open.id, time: times[Math.min(i, times.length - 1)] || '17:00', status: s.status || ST0[i], first: i % 3 === 1 };
    });
    (saved._walk || []).forEach(function (w) { list.push(Object.assign({ sample: true, phone: '—', branch: open.id }, w, { status: (saved[w.id] || {}).status || w.status })); });
    bookings().filter(function (b) { return b.date === today; }).forEach(function (b) { list.push({ id: 'W' + b.ref, ref: b.ref, name: b.name, phone: b.phone, service: b.service, branch: b.branch, time: b.time, status: (saved['W' + b.ref] || {}).status || b.status, first: b.first, web: true }); });
    return list.sort(function (a, b) { return a.time < b.time ? -1 : 1; });
  }
  function setStatus(id, st) {
    var today = iso(new Date()), saved = get('desk-' + today, {}); saved[id] = Object.assign(saved[id] || {}, { status: st }); set('desk-' + today, saved);
    if (id.charAt(0) === 'W') { var list = bookings(); list.forEach(function (b) { if ('W' + b.ref === id) b.status = st; }); saveBookings(list); }
  }
  function renderTeam() {
    var v = $('#v-team');
    if (ROLE === 'pick') {
      v.innerHTML = '<div class="wrap phead"><div class="eyebrow">' + t('team') + '</div><h2>' + t('teamH') + '</h2><p class="lead">' + t('teamP') + '</p><div class="roles">' +
        [['patient', 'care', 'rPatient', ['bookNow', 'history', 'after']], ['desk', 'bell', 'rDesk', ['confirmB', 'remind', 'queue']], ['doc', 'file', 'rDoc', ['chart', 'plan', 'rx']], ['admin', 'chart', 'rAdmin', ['pricesT', 'hoursT', 'last14']]].map(function (r) {
          return '<button class="role" data-role="' + r[0] + '"><span class="ic">' + ICON[r[1]] + '</span><h3>' + t(r[2]) + '</h3><p>' + t(r[2] + 'P') + '</p><ul>' + r[3].map(function (k) { return '<li>' + t(k) + '</li>'; }).join('') + '</ul></button>';
        }).join('') + '</div><div class="demo-bar">' + t('sampleData') + '</div></div>';
      return;
    }
    var head = function (title) { return '<div class="wrap"><div class="dash-h"><div><button class="mini" data-role="pick">' + t('back2') + '</button><h2 style="margin-top:10px">' + title + '</h2><div class="mute">' + dateLabel(iso(new Date()), true) + '</div></div>'; };
    if (ROLE === 'desk') {
      var list = deskList().filter(function (x) { return DESK_BR === 'all' || x.branch === DESK_BR; }), act = list.filter(function (x) { return x.status !== 'cancel'; });
      var h = head(t('rDesk')) + '<div class="seg">' + [['all', t('allBranches')]].concat(branches().map(function (b) { return [b.id, L(b)]; })).map(function (b) { return '<button data-dbr="' + b[0] + '" class="' + (DESK_BR === b[0] ? 'on' : '') + '">' + esc(b[1]) + '</button>'; }).join('') + '</div></div>';
      var reqs = bookings().filter(function (b) { return b.status === 'new'; }).sort(function (a, b) { return (a.date + a.time) < (b.date + b.time) ? -1 : 1; });
      h += '<div class="panel reqs"><h3>' + t('newReqs') + ' <span class="badge new">' + nf(reqs.length) + '</span></h3>' + (reqs.length ? reqs.map(function (b) {
        return '<div class="req"><div class="who"><b>' + esc(b.name) + '</b><small>' + esc(L(svc(b.service))) + ' · ' + esc(L(br(b.branch))) + '</small><small>' + dateLabel(b.date, true) + ' · ' + tm(b.time) + ' · <span dir="ltr">' + esc(b.phone) + '</span></small></div>' +
          '<div class="acts"><button class="mini pri" data-rq-ok="' + b.ref + '">' + ICON.check + t('confirmB') + '</button><button class="mini" data-rq-mv="' + b.ref + '">' + ICON.clock + t('reschedule') + '</button><a class="mini" href="tel:' + esc(b.phone) + '">' + ICON.phone + '</a><a class="mini" target="_blank" rel="noopener" href="' + waLink('2' + b.phone, (ar() ? 'أهلاً ' : 'Hi ') + b.name + (ar() ? '، معاك عيادة الماسة بخصوص طلب الحجز رقم ' : ', Al-Masa Dental about booking no. ') + b.ref) + '">' + ICON.wa + '</a><button class="mini" data-rq-x="' + b.ref + '" aria-label="' + t('cancel') + '">' + ICON.x + '</button></div></div>';
      }).join('') : '<p class="mute">' + t('noReqs') + '</p>') + '</div>';
      h += '<div class="kpis">' + [[t('bookedToday'), act.length], [t('arrived'), act.filter(function (x) { return /wait|in|done/.test(x.status); }).length], [t('waiting'), act.filter(function (x) { return x.status === 'wait'; }).length], [t('newPts'), act.filter(function (x) { return x.first; }).length]].map(function (k) { return '<div class="kpi"><small>' + k[0] + '</small><b>' + nf(k[1]) + '</b></div>'; }).join('') + '</div>';
      h += '<div class="cols"><div class="panel"><h3>' + t('schedule') + '<button class="mini" id="walk">' + ICON.plus + t('walkin') + '</button></h3>' + list.map(function (x) {
        var acts = '';
        if (x.status === 'new') acts = '<button class="mini pri" data-msg="conf" data-id="' + x.id + '">' + t('confirmB') + '</button>';
        if (x.status === 'conf') acts = '<button class="mini" data-msg="remind" data-id="' + x.id + '">' + ICON.bell + t('remind') + '</button><button class="mini pri" data-st="wait" data-id="' + x.id + '">' + t('arriveB') + '</button>';
        if (x.status === 'new' || x.status === 'conf') acts += '<button class="mini" data-st="cancel" data-id="' + x.id + '" aria-label="' + t('cancel') + '">' + ICON.x + '</button>';
        return '<div class="rowi"><span class="tm">' + tm(x.time) + '</span><span class="who"><b>' + esc(x.name) + (x.web ? ' <span class="badge in">' + t('fromSite') + '</span>' : '') + '</b><small>' + esc(L(svc(x.service))) + ' · ' + esc(L(br(x.branch))) + (x.first ? ' · ' + t('newPts') : '') + '</small></span><span class="ra"><span class="badge ' + ST[x.status] + '">' + t('st_' + x.status) + '</span>' + acts + '</span></div>';
      }).join('') + '</div>';
      var q = list.filter(function (x) { return x.status === 'wait' || x.status === 'in'; }).sort(function (a, b) { return a.status === 'in' ? -1 : b.status === 'in' ? 1 : 0; });
      h += '<div class="panel"><h3>' + t('queue') + '</h3><div class="queue">' + (q.length ? q.map(function (x, i) { return '<div class="qi' + (x.status === 'in' ? ' now' : '') + '"><span class="n">' + nf(i + 1) + '</span><span style="flex:1"><b>' + esc(x.name) + '</b><br><small class="mute">' + esc(L(svc(x.service))) + '</small></span><span class="badge ' + ST[x.status] + '">' + t('st_' + x.status) + '</span></div>'; }).join('') : '<p class="mute">' + t('emptyQ') + '</p>') + '</div>' +
        '<div class="demo-bar">' + t('sampleData') + '</div></div></div></div>';
      v.innerHTML = h; return;
    }
    if (ROLE === 'doc') {
      var all = deskList(), inn = all.filter(function (x) { return x.status === 'in'; })[0], wait = all.filter(function (x) { return x.status === 'wait'; });
      var h2 = head(t('rDoc')) + '</div><div class="cols"><div class="panel"><h3>' + t('docQueue') + '</h3>' +
        (inn ? '<div class="qi now"><span class="n">' + ICON.check.replace('<svg', '<svg style="width:18px;height:18px"') + '</span><span style="flex:1"><b>' + esc(inn.name) + '</b><br><small class="mute">' + esc(L(svc(inn.service))) + (inn.age ? ' · ' + t('age') + ' ' + nf(inn.age) : '') + '</small></span><button class="mini pri" data-file="' + inn.id + '">' + t('openFile') + '</button></div>' : '<p class="mute">' + t('emptyQ') + '</p>') +
        '<h3 style="margin-top:18px">' + t('queue') + ' (' + nf(wait.length) + ')</h3><div class="queue">' + wait.map(function (x, i) { return '<div class="qi"><span class="n">' + nf(i + 1) + '</span><span style="flex:1"><b>' + esc(x.name) + '</b><br><small class="mute">' + esc(L(svc(x.service))) + ' · ' + tm(x.time) + '</small></span><button class="mini" data-file="' + x.id + '">' + t('file') + '</button></div>'; }).join('') + '</div>' +
        (wait.length ? '<button class="btn btn-pri btn-block" style="margin-top:14px" id="nextPt">' + t('nextPt') + '</button>' : '') + '</div>' +
        '<div class="panel"><h3>' + t('today') + '</h3>' + all.filter(function (x) { return x.status === 'done'; }).map(function (x) { return '<div class="rowi"><span class="tm">' + tm(x.time) + '</span><span class="who"><b>' + esc(x.name) + '</b><small>' + esc(L(svc(x.service))) + '</small></span><span class="badge">' + t('st_done') + '</span></div>'; }).join('') +
        '<div class="demo-bar">' + t('sampleData') + '</div></div></div></div>';
      v.innerHTML = h2; return;
    }
    if (ROLE === 'admin') {
      var sv = services(), days = [], tot = 0;
      for (var i = 13; i >= 0; i--) { var d = new Date(); d.setDate(d.getDate() - i); var n = d.getDay() === 5 ? 0 : 6 + hash(iso(d)) % 9; days.push([d, n]); tot += n; }
      var month = 0; for (var j = 0; j < 30; j++) { var dd = new Date(); dd.setDate(dd.getDate() - j); month += dd.getDay() === 5 ? 0 : 6 + hash(iso(dd)) % 9; }
      var max = Math.max.apply(null, days.map(function (x) { return x[1]; }));
      var h3 = head(t('rAdmin')) + '</div><div class="kpis">' + [[t('visitsM') + ' · ' + t('month'), nf(month)], [t('revenue'), money(month * 520)], [t('show'), nf(91) + '٪'.replace('٪', ar() ? '٪' : '%')], [t('newPts'), nf(Math.round(month * .27))]].map(function (k) { return '<div class="kpi"><small>' + k[0] + '</small><b>' + k[1] + '</b></div>'; }).join('') + '</div>';
      h3 += '<div class="cols"><div class="panel"><h3>' + t('last14') + '</h3><div class="chart" style="direction:ltr;margin-bottom:26px">' + days.map(function (x) { return '<div style="height:' + (x[1] / max * 100) + '%" title="' + x[1] + '"><span>' + x[0].getDate() + '</span></div>'; }).join('') + '</div>' +
        '<h3 style="margin-top:8px">' + t('topSvc') + '</h3>' + ['consult', 'filling', 'rootcanal', 'surgery'].map(function (id, i) { var p = [34, 22, 17, 12][i]; return '<div class="rowi" style="grid-template-columns:1fr auto"><span>' + esc(L(svc(id))) + '<div style="height:6px;border-radius:3px;background:var(--soft);margin-top:6px"><div style="height:6px;border-radius:3px;width:' + p * 2.5 + '%;background:var(--aqua)"></div></div></span><b>' + nf(p) + (ar() ? '٪' : '%') + '</b></div>'; }).join('') + '</div>';
      h3 += '<div class="panel"><h3>' + t('pricesT') + '</h3><div id="prEd">' + sv.map(function (s) { return '<div class="edit-row"><span>' + esc(L(s)) + '</span><input type="number" inputmode="numeric" min="0" step="50" data-pr="' + s.id + '" value="' + s.price + '"></div>'; }).join('') + '</div><button class="btn btn-pri btn-block" style="margin-top:12px" id="prSave">' + t('save') + '</button></div></div>';
      h3 += '<div class="cols"><div class="panel"><h3>' + t('hoursT') + '</h3>' + branches().map(function (b) { return '<div style="padding:10px 0;border-top:1px solid var(--line)"><b>' + esc(L(b)) + '</b><div class="legend">' + [6, 0, 1, 2, 3, 4, 5].map(function (d) { return '<button data-hd="' + b.id + ':' + d + '" class="' + (b.days.indexOf(d) > -1 ? 'on' : '') + '">' + dayName(d) + '</button>'; }).join('') + '</div>' +
        '<div style="display:flex;gap:10px;margin-top:10px"><label class="field" style="flex:1"><span class="mute" style="font-size:13px">' + t('hFrom') + '</span><input type="time" data-hf="' + b.id + '" value="' + b.from + '"></label><label class="field" style="flex:1"><span class="mute" style="font-size:13px">' + t('hTo') + '</span><input type="time" data-ht="' + b.id + '" value="' + b.to + '"></label></div></div>'; }).join('') +
        '<button class="btn btn-pri btn-block" id="hrSave">' + t('save') + '</button></div>';
      h3 += '<div class="panel"><h3>' + t('staffT') + '</h3>' + C.staff.map(function (s) { return '<div class="rowi" style="grid-template-columns:auto 1fr auto"><span class="ic" style="width:38px;height:38px;border-radius:12px;background:var(--soft);display:flex;align-items:center;justify-content:center;color:var(--pri)">' + ICON.team.replace('<svg', '<svg style="width:20px;height:20px"') + '</span><span class="who"><b>' + esc(L(s)) + '</b><small>' + esc(s.branch === 'all' ? t('allBranches') : L(br(s.branch))) + '</small></span><span class="badge">' + esc(L(s, 'role')) + '</span></div>'; }).join('') +
        '<h3 style="margin-top:18px">' + t('waSettings') + '</h3><div class="field"><input id="waIn" dir="ltr" value="' + esc(waNum()) + '"><small class="mute">' + t('demoWa') + '</small></div>' +
        '<h3 style="margin-top:14px">' + t('waT') + '</h3><div class="field"><textarea id="tplIn">' + esc(get('tpl', '') || t('remindTpl')) + '</textarea></div>' +
        '<div class="acts" style="margin-top:12px"><button class="btn btn-pri btn-sm" id="setSave">' + t('save') + '</button><button class="btn btn-ghost btn-sm" id="csv">' + ICON.dl + t('exportCsv') + '</button><button class="btn btn-ghost btn-sm" id="rst">' + t('reset') + '</button></div><div class="demo-bar">' + t('sampleData') + '</div></div></div></div>';
      var bk = bookings(), cnt = function (st) { return bk.filter(function (b) { return b.status === st; }).length; }, doneRev = bk.filter(function (b) { return b.status === 'done'; }).reduce(function (a, b) { return a + svc(b.service).price; }, 0);
      var lg = ledger(), inc = lg.filter(function (x) { return x.k === 'in'; }).reduce(function (a, x) { return a + x.a; }, 0) + doneRev, out = lg.filter(function (x) { return x.k === 'out'; }).reduce(function (a, x) { return a + x.a; }, 0);
      h3 += '<div class="cols"><div class="panel"><h3>' + t('repH') + '</h3><div class="rep">' + [['new', t('st_new')], ['conf', t('st_conf')], ['done', t('st_done')], ['cancel', t('st_cancel')]].map(function (r) { return '<div class="r ' + r[0] + '"><b>' + nf(cnt(r[0])) + '</b><span>' + r[1] + '</span></div>'; }).join('') + '</div>' +
        '<div class="rowi" style="grid-template-columns:1fr auto"><span>' + t('fromVisits') + '</span><b>' + money(doneRev) + '</b></div>' +
        '<h3 style="margin-top:16px">' + t('allAppts') + '</h3>' + (bk.length ? bk.slice().sort(function (a, b) { return (a.date + a.time) < (b.date + b.time) ? 1 : -1; }).slice(0, 12).map(function (b) { return '<div class="rowi"><span class="tm">' + dateLabel(b.date) + '<br>' + tm(b.time) + '</span><span class="who"><b>' + esc(b.name) + '</b><small>' + esc(L(svc(b.service))) + ' · ' + esc(L(br(b.branch))) + '</small></span><span class="badge ' + ST[b.status] + '">' + t('st_' + b.status) + '</span></div>'; }).join('') : '<p class="mute">' + t('noReqs') + '</p>') + '</div>';
      h3 += '<div class="panel"><h3>' + t('ledger') + '</h3><div class="led3"><div class="in"><small>' + t('income') + '</small><b>' + money(inc) + '</b></div><div class="out"><small>' + t('expense') + '</small><b>' + money(out) + '</b></div><div class="net"><small>' + t('net') + '</small><b>' + money(inc - out) + '</b></div></div>' +
        '<div class="ledf"><select id="lgK"><option value="out">' + t('expense') + '</option><option value="in">' + t('income') + '</option></select><input id="lgD" placeholder="' + t('item') + '"><input id="lgA" inputmode="numeric" placeholder="' + t('amount') + '"><button class="btn btn-pri btn-sm" id="lgAdd">' + ICON.plus + t('addEntry') + '</button></div>' +
        lg.map(function (x, i) { return '<div class="rowi led"><span class="tm">' + dateLabel(x.at) + '</span><span class="who"><b>' + esc(x.d) + '</b></span><span class="amt ' + x.k + '">' + (x.k === 'in' ? '+' : '−') + money(x.a) + ' <button class="mini" data-lg-rm="' + i + '" aria-label="x" style="height:28px;padding:0 8px">' + ICON.x.replace('<svg', '<svg style="width:14px;height:14px"') + '</button></span></div>'; }).join('') + '</div></div>';
      v.innerHTML = h3; return;
    }
    if (ROLE === 'patient') { ROLE = 'pick'; go('appts'); }
  }
  function patientMsg(kind, x) {
    var tpl = kind === 'remind' ? (get('tpl', '') || t('remindTpl')) : (ar() ? 'أهلاً {name}، حجزك في عيادة الماسة متأكد {time} فرع {branch}. مستنيينك.' : 'Hi {name}, your Al-Masa Dental visit is confirmed for {time} at the {branch} branch. See you then.');
    return tpl.replace('{name}', x.name).replace('{time}', tm(x.time)).replace('{branch}', L(br(x.branch)));
  }
  function msgSheet(kind, x) {
    var m = patientMsg(kind, x), phone = x.sample ? '' : '2' + x.phone;
    openSheet(t('msgPrev'), '<div class="card" style="white-space:pre-wrap">' + esc(m) + '</div>' + (x.sample ? '<p class="note">' + t('sampleNum') + '</p>' : ''),
      '<button class="btn btn-ghost" id="mCopy">' + t('copy') + '</button>' + (phone ? '<a class="btn btn-pri" target="_blank" rel="noopener" href="' + waLink(phone, m) + '" id="mSend">' + ICON.wa + t('sendWa') + '</a>' : '<button class="btn btn-pri" id="mSend">' + ICON.check + t('ok') + '</button>'));
    $('#mCopy').onclick = function () { if (navigator.clipboard) navigator.clipboard.writeText(m).then(function () { toast(t('copied')); }); };
    $('#mSend').addEventListener('click', function () { if (kind === 'conf') setStatus(x.id, 'conf'); closeSheet(); renderTeam(); });
  }
  var TS = ['ok', 'caries', 'filled', 'rct', 'crown', 'missing', 'implant'];
  function fileSheet(x) {
    var key = 'chart-' + x.id, ch = get(key, null);
    if (!ch) { ch = { teeth: {}, plan: [], notes: '', rx: '' }; var hsh = hash(x.id); [16, 26, 36, 46, 37, 47, 24, 15].forEach(function (n, i) { var r = (hsh >> i) % 7; if (r > 1 && r < 7) ch.teeth[n] = TS[[1, 2, 3, 4, 2, 1][r - 1] || 1]; }); ch.plan = [{ s: x.service, tooth: 36 }]; }
    var alertsTxt = hash(x.id) % 3 === 0 ? (ar() ? 'حساسية من البنسلين (بيانات تجريبية)' : 'Penicillin allergy (sample data)') : (hash(x.id) % 3 === 1 ? (ar() ? 'سكر، منتظم على العلاج (بيانات تجريبية)' : 'Diabetes, controlled (sample data)') : '');
    var tool = 'caries', selTooth = null;
    var row = function (arr, lo) { return '<div class="teeth">' + arr.map(function (n) { return '<button class="tooth' + (lo ? ' lo' : '') + '" data-tooth="' + n + '" data-s="' + (ch.teeth[n] || 'ok') + '">' + n + '</button>'; }).join('') + '</div>'; };
    var up = [18, 17, 16, 15, 14, 13, 12, 11, 21, 22, 23, 24, 25, 26, 27, 28], lo = [48, 47, 46, 45, 44, 43, 42, 41, 31, 32, 33, 34, 35, 36, 37, 38];
    var planHtml = function () { var tot = 0; return ch.plan.map(function (p, i) { var s = svc(p.s); tot += s.price; return '<div class="li"><span>' + esc(L(s)) + (p.tooth ? ' · #' + p.tooth : '') + '</span><span>' + money(s.price) + ' <button class="mini" data-rm="' + i + '" aria-label="x" style="height:28px;padding:0 8px">' + ICON.x.replace('<svg', '<svg style="width:14px;height:14px"') + '</button></span></div>'; }).join('') + '<div class="li"><b>' + t('total') + '</b><b>' + money(tot) + '</b></div>'; };
    var pkey = /^01\d{9}$/.test(x.phone || '') ? x.phone : null, pt = pkey ? ptOf(pkey, x.name) : null; ch.xrays = ch.xrays || []; ch.assess = ch.assess || '';
    var xrHtml = function () { return ch.xrays.map(function (r, i) { return '<span class="xth"><img src="' + esc(img(r, 300)) + '" alt="" data-xr="' + esc(r) + '"><button data-xrm="' + i + '" aria-label="x">' + ICON.x + '</button></span>'; }).join('') + '<label class="xadd">' + ICON.plus + '<span>' + t('addXray') + '</span><input type="file" accept="image/*" id="xrIn" hidden></label>'; };
    var body = '<div style="display:grid;gap:14px"><div class="mute">' + esc(x.name) + (x.age ? ' · ' + t('age') + ' ' + nf(x.age) : '') + ' · ' + esc(L(svc(x.service))) + (pt ? ' · ' + t('codeL') + ' <b dir="ltr">' + pt.code + '</b>' : '') + (pt && pt.visits.length ? ' · ' + t('prevVisits') + ' ' + nf(pt.visits.length) : '') + '</div>' +
      (alertsTxt ? '<div class="alert">' + ICON.alert.replace('<svg', '<svg style="width:18px;height:18px"') + esc(alertsTxt) + '</div>' : '') +
      '<div class="panel"><h3>' + t('chart') + '</h3>' + row(up) + row(lo, 1) + '<div class="legend" id="tools">' + TS.map(function (s) { return '<button data-tool="' + s + '" class="' + (s === tool ? 'on' : '') + '"><i class="tooth" data-s="' + s + '" style="aspect-ratio:1;padding:0"></i>' + t('s_' + s) + '</button>'; }).join('') + '</div></div>' +
      '<div class="panel plan"><h3>' + t('plan') + '</h3><div id="planL">' + planHtml() + '</div><div style="display:flex;gap:8px;margin-top:10px"><select id="planS" class="mini" style="flex:1;height:42px">' + services().map(function (s) { return '<option value="' + s.id + '">' + esc(L(s)) + '</option>'; }).join('') + '</select><button class="mini pri" id="planAdd" style="height:42px">' + ICON.plus + t('addItem') + '</button></div></div>' +
      '<div class="field"><label for="fAs">' + t('assess') + '</label><textarea id="fAs">' + esc(ch.assess) + '</textarea></div>' +
      '<div class="panel"><h3>' + t('xrays') + '</h3><div class="xrow" id="xrL">' + xrHtml() + '</div></div>' +
      '<div class="field"><label for="fNotes">' + t('notes') + '</label><textarea id="fNotes">' + esc(ch.notes) + '</textarea></div>' +
      '<div class="field"><label for="fRx">' + t('rx') + ' <small class="mute">(' + t('rxP') + ')</small></label><textarea id="fRx" style="min-height:110px">' + esc(ch.rx) + '</textarea></div>' +
      '<div class="acts"><button class="mini" id="rxPrint">' + ICON.print + t('printRx') + '</button><button class="mini" id="acSend">' + ICON.care + t('sendAfter') + '</button></div></div>';
    openSheet(t('file'), body, '<button class="btn btn-ghost" id="fSave">' + t('save') + '</button>' + (x.status === 'in' ? '<button class="btn btn-pri" id="fDone">' + ICON.check + t('finish') + '</button>' : ''));
    var save = function () { ch.notes = $('#fNotes').value; ch.rx = $('#fRx').value; ch.assess = $('#fAs').value; try { set(key, ch); } catch (e) {} };
    var visit = function () { return { date: iso(new Date()), service: x.service, assess: ch.assess, plan: ch.plan.slice(), rx: ch.rx, notes: ch.notes, xrays: ch.xrays.slice() }; };
    var onXrIn = function (e) { var f = e.target.files && e.target.files[0]; if (!f) return; var rd = new FileReader(); rd.onload = function () { var im = new Image(); im.onload = function () {
      var k = Math.min(1, 900 / Math.max(im.width, im.height)), cv = document.createElement('canvas'); cv.width = Math.round(im.width * k); cv.height = Math.round(im.height * k); cv.getContext('2d').drawImage(im, 0, 0, cv.width, cv.height);
      var id = 'x' + Date.now(); try { localStorage.setItem('almasa-xr-' + id, JSON.stringify(cv.toDataURL('image/jpeg', .72))); ch.xrays.push(id); save(); $('#xrL').innerHTML = xrHtml(); $('#xrIn').addEventListener('change', onXrIn); } catch (er) { toast(ar() ? 'مساحة الجهاز مش كفاية لصور أكتر في نسخة العرض' : 'Not enough space for more images in the demo'); } }; im.src = rd.result; }; rd.readAsDataURL(f); }; $('#xrIn').addEventListener('change', onXrIn);
    shH = function (e) {
      var tb = e.target.closest('[data-tool]'); if (tb) { tool = tb.dataset.tool; $$('#tools button').forEach(function (b) { b.classList.toggle('on', b === tb); }); return; }
      var th = e.target.closest('[data-tooth]'); if (th) { var n = th.dataset.tooth; ch.teeth[n] = ch.teeth[n] === tool ? 'ok' : tool; th.dataset.s = ch.teeth[n]; selTooth = n; $$('.tooth.sel').forEach(function (z) { z.classList.remove('sel'); }); th.classList.add('sel'); return; }
      var rm = e.target.closest('[data-rm]'); if (rm) { ch.plan.splice(+rm.dataset.rm, 1); $('#planL').innerHTML = planHtml(); return; }
      if (e.target.closest('#planAdd')) { ch.plan.push({ s: $('#planS').value, tooth: selTooth ? +selTooth : null }); $('#planL').innerHTML = planHtml(); return; }
      var xm = e.target.closest('[data-xrm]'); if (xm) { ch.xrays.splice(+xm.dataset.xrm, 1); save(); $('#xrL').innerHTML = xrHtml(); $('#xrIn').addEventListener('change', onXrIn); return; }
      var xv = e.target.closest('img[data-xr]'); if (xv) { imgSheetBack(img(xv.dataset.xr, 1200)); return; }
      if (e.target.closest('#rxPrint')) { save(); printRx(visit(), pt || { name: x.name, code: '—' }); return; }
      if (e.target.closest('#acSend')) { save(); aftercare(svc(x.service).id === 'surgery' ? 'surgery' : x.service === 'filling' ? 'filling' : x.service === 'rootcanal' ? 'rootcanal' : x.service === 'whitening' ? 'whitening' : null); }
    };
    $('#fSave').onclick = function () { save(); toast(t('saved').split('،')[0].split(';')[0]); };
    if ($('#fDone')) $('#fDone').onclick = function () { save(); if (pt) { pt = pts()[pkey] || pt; pt.visits.push(visit()); savePt(pt); } setStatus(x.id, 'done'); closeSheet(); renderTeam(); toast(t('visitSaved') + (pt ? ' · ' + t('codeL') + ' ' + pt.code : '')); };
    var imgSheetBack = function (src) { var w = window.open('', '_blank'); if (w) { w.document.write('<title>X-ray</title><body style="margin:0;background:#000;display:flex;align-items:center;justify-content:center;min-height:100vh"><img src="' + src + '" style="max-width:100%;max-height:100vh">'); w.document.close(); } };
  }
  function printRx(v, p) {
    var w = window.open('', '_blank'); if (!w) return;
    w.document.write('<!doctype html><html lang="' + root.lang + '" dir="' + root.dir + '"><head><meta charset="utf-8"><title>Rx · ' + esc(p.name) + '</title><link rel="stylesheet" href="' + siteUrl().replace(/[^/]*$/, '') + 'assets/css/style.css"><style>' + RXCSS +
      '@page{size:A5;margin:8mm}body{margin:0;background:#fff}.rxpad{box-shadow:none;border-radius:0;min-height:190mm;display:flex;flex-direction:column}.rxpad .rb{flex:1}</style></head><body>' + rxDoc(v, p) +
      '<script>window.onload=function(){setTimeout(function(){print()},400)}<\/script></body></html>');
    w.document.close();
  }

  document.addEventListener('click', function (e) {
    var el;
    if ((el = e.target.closest('[data-book]'))) { startBooking(); return; }
    if ((el = e.target.closest('[data-book-svc]'))) { startBooking({ service: el.dataset.bookSvc }); return; }
    if ((el = e.target.closest('[data-book-br]'))) { startBooking({ branch: el.dataset.bookBr, step: 2 }); return; }
    if ((el = e.target.closest('[data-go]'))) { go(el.dataset.go); return; }
    if ((el = e.target.closest('[data-role]'))) { ROLE = el.dataset.role; history.replaceState(null, '', '#team' + (ROLE !== 'pick' ? '/' + ROLE : '')); renderTeam(); scrollTo(0, 0); return; }
    if ((el = e.target.closest('[data-dbr]'))) { DESK_BR = el.dataset.dbr; renderTeam(); return; }
    if ((el = e.target.closest('[data-st]'))) { setStatus(el.dataset.id, el.dataset.st); renderTeam(); return; }
    if ((el = e.target.closest('[data-msg]'))) { var x = deskList().filter(function (y) { return y.id === el.dataset.id; })[0]; if (x) msgSheet(el.dataset.msg, x); return; }
    if ((el = e.target.closest('[data-file]'))) { var f = deskList().filter(function (y) { return y.id === el.dataset.file; })[0]; if (f) fileSheet(f); return; }
    if (e.target.closest('#nextPt')) { var all = deskList(); all.filter(function (y) { return y.status === 'in'; }).forEach(function (y) { setStatus(y.id, 'done'); }); var n = all.filter(function (y) { return y.status === 'wait'; })[0]; if (n) setStatus(n.id, 'in'); renderTeam(); return; }
    if (e.target.closest('#walk')) {
      openSheet(t('walkin'), '<div class="field"><label for="wN">' + t('walkName') + '</label><input id="wN"></div><div class="field" style="margin-top:10px"><label for="wS">' + t('service') + '</label><select id="wS">' + services().map(function (s) { return '<option value="' + s.id + '">' + esc(L(s)) + '</option>'; }).join('') + '</select></div>', '<button class="btn btn-pri" id="wAdd">' + t('addVisit') + '</button>');
      $('#wAdd').onclick = function () { var nm = $('#wN').value.trim(); if (!nm) return; var today = iso(new Date()), sv2 = get('desk-' + today, {}), now = new Date(); sv2._walk = sv2._walk || []; sv2._walk.push({ id: 'K' + Date.now(), name: nm, service: $('#wS').value, time: String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0'), status: 'wait', first: true }); set('desk-' + today, sv2); closeSheet(); renderTeam(); };
      return;
    }
    if (e.target.closest('#prSave')) { var o = {}; $$('[data-pr]').forEach(function (i) { var v = parseInt(i.value, 10); if (v >= 0) o[i.dataset.pr] = v; }); set('prices', o); toast(t('saved')); renderHome(); renderServices(); return; }
    if ((el = e.target.closest('[data-hd]'))) { el.classList.toggle('on'); return; }
    if (e.target.closest('#hrSave')) { var hrs = {}; branches().forEach(function (b) { hrs[b.id] = { days: $$('[data-hd^="' + b.id + ':"].on').map(function (z) { return +z.dataset.hd.split(':')[1]; }), from: $('[data-hf="' + b.id + '"]').value || b.from, to: $('[data-ht="' + b.id + '"]').value || b.to }; }); set('hours', hrs); toast(t('saved').split('،')[0].split(';')[0]); renderHome(); return; }
    if (e.target.closest('#setSave')) { var wn = $('#waIn').value.replace(/\D/g, ''); if (wn) set('wa', wn); set('tpl', $('#tplIn').value); toast(t('saved').split('،')[0].split(';')[0]); return; }
    if (e.target.closest('#csv')) { var rows = [['ref', 'name', 'phone', 'service', 'branch', 'date', 'time', 'status']].concat(bookings().map(function (b) { return [b.ref, b.name, b.phone, L(svc(b.service)), L(br(b.branch)), b.date, b.time, t('st_' + b.status)]; }));
      var csv = '\ufeff' + rows.map(function (r) { return r.map(function (c) { return '"' + String(c).replace(/"/g, '""') + '"'; }).join(','); }).join('\r\n'); var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' })); a.download = 'almasa-bookings.csv'; a.click(); return; }
    if (e.target.closest('#rst')) { Object.keys(localStorage).filter(function (k) { return /^almasa-(desk-|chart-|prices|hours|tpl|wa)/.test(k); }).forEach(function (k) { localStorage.removeItem(k); }); renderAll(); return; }
    if ((el = e.target.closest('[data-ics]'))) { var b1 = bookings().filter(function (b) { return b.ref === el.dataset.ics; })[0]; if (b1) ics(b1); return; }
    if ((el = e.target.closest('[data-chg]'))) { var b2 = bookings().filter(function (b) { return b.ref === el.dataset.chg; })[0]; if (b2) window.open(waLink(waNum(), (ar() ? 'محتاج أغيّر ميعاد الحجز رقم ' : 'I need to change booking no. ') + b2.ref + ' (' + dateLabel(b2.date) + ' ' + tm(b2.time) + ')'), '_blank', 'noopener'); return; }
    if ((el = e.target.closest('[data-cxl]'))) { var list = bookings(), b3 = list.filter(function (b) { return b.ref === el.dataset.cxl; })[0]; if (!b3) return; b3.status = 'cancel'; saveBookings(list); window.open(waLink(waNum(), (ar() ? 'محتاج ألغي الحجز رقم ' : 'Please cancel booking no. ') + b3.ref), '_blank', 'noopener'); renderAppts(); return; }
    if ((el = e.target.closest('[data-rq-ok]'))) { var l1 = bookings(); l1.forEach(function (b) { if (b.ref === el.dataset.rqOk) b.status = 'conf'; }); saveBookings(l1); renderTeam(); toast(ar() ? 'الحجز اتأكد' : 'Booking confirmed'); return; }
    if ((el = e.target.closest('[data-rq-x]'))) { var l2 = bookings(); l2.forEach(function (b) { if (b.ref === el.dataset.rqX) b.status = 'cancel'; }); saveBookings(l2); renderTeam(); return; }
    if ((el = e.target.closest('[data-rq-mv]'))) { moveSheet(el.dataset.rqMv); return; }
    if ((el = e.target.closest('[data-rxv]'))) { var pp = pts()[get('sess', '')]; if (pp) rxSheet(pp.visits[+el.dataset.rxv], pp); return; }
    if ((el = e.target.closest('#v-appts [data-xr]'))) { imgSheet(img(el.dataset.xr, 1200)); return; }
    if (e.target.closest('#logout')) { set('sess', null); renderAppts(); return; }
    if (e.target.closest('#lgGo')) { var ph = normPhone($('#lgP').value), cd = $('#lgC') ? normPhone($('#lgC').value) : '', all = pts(), pz = all[ph], f = $('#lgF');
      if (!pz && bookings().some(function (b) { return b.phone === ph; })) pz = null;
      var ok = pz && (C.loginNeedsCode === false || cd === pz.code);
      if (!ok) { f.classList.add('bad'); f.querySelector('.err').textContent = pz || C.loginNeedsCode !== false ? t('errLogin') : t('noFile'); return; }
      set('sess', ph); renderAppts(); scrollTo(0, 0); return; }
    if ((el = e.target.closest('[data-lg-rm]'))) { var lg = ledger(); lg.splice(+el.dataset.lgRm, 1); set('ledger', lg); renderTeam(); return; }
    if (e.target.closest('#lgAdd')) { var amt = parseInt(normPhone($('#lgA').value), 10), ds = $('#lgD').value.trim(); if (!ds || !(amt > 0)) return; var lg2 = ledger(); lg2.unshift({ k: $('#lgK').value, d: ds, a: amt, at: iso(new Date()) }); set('ledger', lg2); renderTeam(); return; }
    if (e.target.closest('#tHist')) { historyForm(); return; }
    if (e.target.closest('#tAfter')) { aftercare(); return; }
    if (e.target.closest('#tPain')) { openSheet(t('urgent'), '<p class="mute" style="margin-top:0">' + t('urgentS') + '</p>', '<a class="btn btn-ghost" href="tel:' + C.phone + '">' + ICON.phone + t('callNow') + '</a><a class="btn btn-pri" target="_blank" rel="noopener" href="' + waLink(waNum(), ar() ? 'ألم: محتاج أقرب ميعاد' : 'Pain: I need the earliest appointment') + '">' + ICON.wa + t('waPain') + '</a>'); return; }
  });

  /* ---------- nav ---------- */
  var VIEWS = ['home', 'services', 'book', 'appts', 'team'], cur = 'home';
  function paintNav() {
    $('#tabs').innerHTML = VIEWS.map(function (v) { return '<button class="tab' + (v === cur ? ' on' : '') + '" data-tab="' + v + '"' + (v === cur ? ' aria-current="page"' : '') + '>' + ICON[v] + '<span>' + t(v) + '</span>' + (v === 'appts' ? '<i class="cnt"></i>' : '') + '</button>'; }).join('');
    $('#deskNav').innerHTML = VIEWS.map(function (v) { return v === 'book' ? '<button class="btn btn-pri btn-sm" data-book style="margin-inline:6px">' + t('bookNow') + '</button>' : '<button data-tab="' + v + '" class="' + (v === cur ? 'on' : '') + '">' + t(v) + '</button>'; }).join('');
    moveLens(); paintCount();
  }
  function moveLens() { var i = VIEWS.indexOf(cur); $('#lens').style.width = 'calc((100% - 12px)/5)'; $('#lens').style.transform = 'translate3d(' + (root.dir === 'ltr' ? 1 : -1) * i * 100 + '%,0,0)'; }
  function paintCount() { var n = bookings().filter(function (b) { return b.src === 'web' && (b.status === 'new' || b.status === 'conf') && b.date >= iso(new Date()); }).length; var c = $('#tabs .cnt'); if (c) { c.textContent = nf(n); c.classList.toggle('show', n > 0); } }
  function go(v, noScroll) {
    if (v === 'book') { if (!$('.view.on')) go('home', true); startBooking(); return; }
    if (VIEWS.indexOf(v) < 0) v = 'home';
    var dirn = VIEWS.indexOf(v) >= VIEWS.indexOf(cur) ? 'f' : 'b'; root.dataset.nav = dirn; var lz = $('#lens'); if (lz && v !== cur) { lz.classList.remove('squish'); void lz.offsetWidth; lz.classList.add('squish'); }
    cur = v; $$('.view').forEach(function (el) { el.classList.toggle('on', el.id === 'v-' + v); });
    if (v === 'appts') renderAppts(); if (v === 'team') renderTeam();
    var hsh = '#' + v + (v === 'team' && ROLE !== 'pick' ? '/' + ROLE : ''); if (location.hash !== hsh) history.replaceState(null, '', v === 'home' ? location.pathname : hsh);
    paintNav(); if (!noScroll) scrollTo({ top: 0, behavior: 'instant' in document.documentElement.style ? 'instant' : 'auto' }); reveal();
  }
  document.addEventListener('click', function (e) { var b = e.target.closest('[data-tab]'); if (b) go(b.dataset.tab); });
  addEventListener('hashchange', function () { var h = location.hash.replace('#', '').split('/'); if (h[0] === 'team') ROLE = h[1] || 'pick'; if (h[0] === 'book') { startBooking(); return; } if ($('#sheet').classList.contains('show')) closeSheet(); go(h[0] || 'home'); });
  var lastY = 0, tick = false;
  addEventListener('scroll', function () { if (tick) return; tick = true; requestAnimationFrame(function () { var y = scrollY; $('#top').classList.toggle('scrolled', y > 8); var d = $('#dock'); if (y > lastY + 8 && y > 240) d.classList.add('compact'); else if (y < lastY - 8) d.classList.remove('compact'); lastY = y; tick = false; }); }, { passive: true });

  /* ---------- reveal ---------- */
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px' }) : null;
  function reveal() { setTimeout(function () { var hgt = innerHeight; $$('.view.on .rv:not(.in)').forEach(function (el) { var r = el.getBoundingClientRect(); if (!io || (r.top < hgt && r.bottom > 0)) el.classList.add('in'); else io.observe(el); }); }, 30); }
  addEventListener('scroll', function () { if (reveal._t) return; reveal._t = setTimeout(function () { reveal._t = 0; var hgt = innerHeight; $$('.view.on .rv:not(.in)').forEach(function (el) { var r = el.getBoundingClientRect(); if (r.top < hgt && r.bottom > 0) el.classList.add('in'); }); }, 250); }, { passive: true });

  /* ---------- settings, mode, language ---------- */
  function paintMode() { var dk = root.dataset.mode === 'dark'; $('#modeBtn').innerHTML = dk ? ICON.sun : ICON.moon; $('meta[name=theme-color]').content = dk ? '#0A1A2B' : '#F4FAFC'; }
  function setMode(m) { root.dataset.mode = m; set('mode', m); try { localStorage.setItem('almasa-mode', m); } catch (e) {} paintMode(); renderAll(); }
  $('#modeBtn').addEventListener('click', function () { setMode(root.dataset.mode === 'dark' ? 'light' : 'dark'); });
  function setLang(l) { root.lang = l; root.dir = l === 'en' ? 'ltr' : 'rtl'; try { localStorage.setItem('almasa-lang', l); } catch (e) {} document.title = l === 'en' ? 'Al-Masa Dental | Dr. Mohamed Yehia Zakaria' : 'عيادة الماسة لطب الأسنان | د. محمد يحيى زكريا'; renderAll(); }
  function settings() {
    var inst = window.AlmasaInstall && !window.AlmasaInstall.installed();
    openSheet(t('settings'), '<div class="st-grp"><small>' + t('lang') + '</small><div class="seg"><button data-lang="ar" class="' + (ar() ? 'on' : '') + '">العربية</button><button data-lang="en" class="' + (ar() ? '' : 'on') + '">English</button></div></div>' +
      '<div class="st-grp"><small>' + t('look') + '</small><div class="seg"><button data-mode="light" class="' + (root.dataset.mode !== 'dark' ? 'on' : '') + '">' + t('light') + '</button><button data-mode="dark" class="' + (root.dataset.mode === 'dark' ? 'on' : '') + '">' + t('dark') + '</button></div></div>' +
      (inst ? '<div class="st-grp"><small>' + t('installL') + '</small><button class="btn btn-aqua btn-block" data-install>' + ICON.dl + t('installB') + '</button></div>' : '') +
      '<div class="st-grp"><small>' + t('team') + '</small><button class="btn btn-ghost btn-block" data-go-team>' + ICON.team + t('teamH') + '</button></div>');
  }
  $('#setBtn').addEventListener('click', settings);
  $('#sheet').addEventListener('click', function (e) {
    var l = e.target.closest('#shB button[data-lang]'); if (l) { closeSheet(); setLang(l.dataset.lang); return; }
    var m = e.target.closest('#shB button[data-mode]'); if (m) { closeSheet(); setMode(m.dataset.mode); return; }
    if (e.target.closest('[data-go-team]')) { closeSheet(); ROLE = 'pick'; go('team'); }
  });

  function renderAll() { renderHome(); renderServices(); if (cur === 'appts') renderAppts(); if (cur === 'team') renderTeam(); paintNav(); $('#skip').textContent = t('skip'); $$('.rv').forEach(function (el) { el.classList.add('in'); }); }

  /* ---------- intro ---------- */
  function intro(done) {
    var el = $('#intro'), seen; try { seen = sessionStorage.getItem('almasa-intro'); } catch (e) {}
    if (seen || matchMedia('(prefers-reduced-motion: reduce)').matches || location.hash) { el.remove(); done(); return; }
    $('#introGem').innerHTML = window.GEM.map(function (d, i) { return '<path fill="' + FILL[i] + '" d="' + d + '"/>'; }).join('');
    $('.i-lat', el).innerHTML = 'AL-MASA'.split('').map(function (c, i) { return '<span style="animation-delay:' + (2.9 + i * .08).toFixed(2) + 's">' + c + '</span>'; }).join('');
    el.hidden = false; var fin = false;
    var end = function () { if (fin) return; fin = true; try { sessionStorage.setItem('almasa-intro', '1'); } catch (e) {} el.classList.add('out'); setTimeout(function () { el.remove(); }, 800); done(); };
    $('#skip').onclick = end; setTimeout(end, 4500);
  }

  /* ---------- boot ---------- */
  window.AlmasaUI = { toast: toast, openSheet: openSheet, closeSheet: function () { closeSheet(); }, online: true };
  paintMode(); $('#setBtn').innerHTML = ICON.gear; $('#shX').innerHTML = ICON.x;
  var h0 = location.hash.replace('#', '').split('/'); if (h0[0] === 'team' && h0[1]) ROLE = h0[1];
  seedDemo(); var rxs = document.createElement('style'); rxs.textContent = RXCSS; document.head.appendChild(rxs);
  renderHome(); renderServices(); $('#skip').textContent = t('skip');
  go(h0[0] || 'home', true);
  intro(function () { reveal(); });
})();
