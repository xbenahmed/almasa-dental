/* Clinic data. Everything marked sample must be confirmed by the clinic before launch. */
window.CLINIC = {
  // Demo: WhatsApp and calls go to the developer's number. Switch to the clinic's number before going live.
  whatsapp: '201021248809',
  phone: '+201021248809',
  // Sample photos (Unsplash License), teeth and clinic only. Replace with the clinic's own photos.
  // Patient file login: true = mobile + 4-digit code printed on the prescription; false = mobile only.
  loginNeedsCode: true,
  imgBase: 'https://images.unsplash.com/photo-',
  hero: '1629909613654-28e377c37b09',
  room: '1598256989800-fe5f95da9787',
  doctor: {
    ar: 'د. محمد يحيى زكريا', en: 'Dr. Mohamed Yehia Zakaria',
    titleAr: 'أخصائي طب وجراحة الفم والأسنان', titleEn: 'Oral & Dental Surgery Specialist'
  },
  branches: [
    { id: 'abnoub', ar: 'أبنوب', en: 'Abnoub',
      addrAr: 'الموقف، أمام كشري أبو حنفي، فوق مطبعة الطاير', addrEn: 'Al-Mawqef, opposite Koshary Abu Hanafy, above Al-Tayer Press',
      days: [6, 1, 3, 4], from: '17:00', to: '22:30', map: 'https://www.google.com/maps/search/?api=1&query=Abnoub+Assiut' },
    { id: 'shehabia', ar: 'بني محمد الشهابية', en: 'Bani Mohamed El-Shehabia',
      addrAr: 'شارع المعهد، بجوار أسواق الهدى', addrEn: 'Al-Maahad St., next to Al-Hoda Markets',
      days: [0, 2], from: '17:00', to: '21:30', map: 'https://www.google.com/maps/search/?api=1&query=Bani+Mohamed+El+Shehabia+Assiut' }
  ],
  // Sample prices in EGP ("from"). Final price after the check-up.
  services: [
    { id: 'consult', img: '1698749778813-ad5f2814e50f', ic: 'consult', ar: 'كشف واستشارة', en: 'Check-up & consultation', price: 150, fixed: true, min: 20,
      dAr: 'فحص كامل للفم وخطة علاج مكتوبة بالسعر قبل ما تبدأ.', dEn: 'A full mouth exam and a written treatment plan with prices before you start.' },
    { id: 'filling', img: '1777793389944-f7165259a05c', ic: 'filling', ar: 'حشو تجميلي', en: 'Tooth-coloured filling', price: 400, min: 40,
      dAr: 'حشو بلون السنة، جلسة واحدة غالبًا.', dEn: 'A filling that matches your tooth, usually one visit.' },
    { id: 'rootcanal', img: '1777445374290-eedda5be8e5b', ic: 'root', ar: 'علاج عصب', en: 'Root canal treatment', price: 900, min: 60,
      dAr: 'علاج العصب بأدوات دوّارة وأشعة رقمية، من جلسة لـ ٣ جلسات.', dEn: 'Rotary files and digital X-ray, one to three visits.' },
    { id: 'surgery', img: '1771442873038-dda05b6ca447', ic: 'surgery', ar: 'خلع جراحي وضرس العقل', en: 'Surgical extraction & wisdom teeth', price: 700, min: 45,
      dAr: 'تخصص الدكتور الأساسي: خلع مريح بتخدير موضعي وتعليمات مكتوبة بعدها.', dEn: "The doctor's main specialty: a calm extraction under local anaesthesia, with written aftercare." },
    { id: 'cleaning', img: '1606811856475-5e6fcdc6e509', ic: 'clean', ar: 'تنظيف وتلميع', en: 'Scaling & polishing', price: 300, min: 30,
      dAr: 'إزالة الجير والتصبغات بالموجات فوق الصوتية.', dEn: 'Ultrasonic removal of tartar and stains.' },
    { id: 'whitening', img: '1763048819607-ea55217cff34', ic: 'white', ar: 'تبييض الأسنان', en: 'Teeth whitening', price: 1500, min: 60,
      dAr: 'تبييض في العيادة تحت إشراف الدكتور.', dEn: 'In-clinic whitening supervised by the doctor.' },
    { id: 'crowns', img: '1771442873035-474765b40ac6', ic: 'crown', ar: 'تركيبات وكراون', en: 'Crowns & bridges', price: 1200, min: 45,
      dAr: 'زيركون وبورسلين، بمقاس دقيق ولون طبيعي.', dEn: 'Zirconia and porcelain, precise fit and natural shade.' },
    { id: 'implant', img: '1593022356769-11f762e25ed9', ic: 'implant', ar: 'زراعة الأسنان', en: 'Dental implants', price: 9000, min: 60,
      dAr: 'زرعة ثابتة بدل السنة المفقودة، بعد أشعة وخطة كاملة.', dEn: 'A fixed replacement for a missing tooth, after X-rays and a full plan.' },
    { id: 'kids', img: '1777446523856-e7acffa844a7', ic: 'kids', ar: 'أسنان الأطفال', en: "Children's dentistry", price: 200, min: 30,
      dAr: 'زيارة هادية للطفل، وقاية وفلورايد وحشو لبني.', dEn: 'A calm visit for your child: prevention, fluoride and milk-tooth fillings.' }
  ],
  aftercare: [
    { id: 'surgery', ar: 'بعد الخلع', en: 'After an extraction', stepsAr: ['اعضّ على الشاش ٣٠ دقيقة ومتتفّش', 'مفيش مضمضة ولا شفاطة أول ٢٤ ساعة', 'كمادات تلج على الخد أول يوم', 'أكل طري وبارد، وبعيد عن الناحية دي', 'لو النزيف مكمّل أو الورم بيزيد، كلّم العيادة'],
      stepsEn: ['Bite on the gauze for 30 minutes, do not spit', 'No rinsing or straws for 24 hours', 'Cold packs on the cheek on day one', 'Soft, cool food on the other side', 'Call the clinic if bleeding continues or swelling grows'] },
    { id: 'filling', ar: 'بعد الحشو', en: 'After a filling', stepsAr: ['استنى لحد ما البنج يروح قبل الأكل', 'حساسية خفيفة يومين طبيعية', 'لو العضّة عالية، ارجع العيادة تتظبط'],
      stepsEn: ['Wait until the numbness wears off before eating', 'Mild sensitivity for two days is normal', 'If the bite feels high, come back for an adjustment'] },
    { id: 'rootcanal', ar: 'بعد علاج العصب', en: 'After a root canal', stepsAr: ['متاكلش على السنة لحد التركيبة النهائية', 'ألم خفيف يومين ممكن، الدكتور هيقولك تعمل إيه', 'متأخرش ميعاد الجلسة الجاية'],
      stepsEn: ['Avoid chewing on the tooth until the final restoration', 'Mild pain for two days can happen; follow the doctor\'s advice', 'Keep your next appointment'] },
    { id: 'whitening', ar: 'بعد التبييض', en: 'After whitening', stepsAr: ['٤٨ ساعة من غير شاي وقهوة ومشروبات ملونة', 'بلاش تدخين', 'معجون للأسنان الحساسة لو حسيت بحساسية'],
      stepsEn: ['48 hours without tea, coffee or coloured drinks', 'No smoking', 'Use a sensitivity toothpaste if needed'] }
  ],
  staff: [
    { ar: 'د. محمد يحيى زكريا', en: 'Dr. Mohamed Yehia Zakaria', roleAr: 'الدكتور', roleEn: 'Dentist', branch: 'all' },
    { ar: 'استقبال أبنوب', en: 'Abnoub reception', roleAr: 'استقبال', roleEn: 'Reception', branch: 'abnoub' },
    { ar: 'استقبال الشهابية', en: 'Shehabia reception', roleAr: 'استقبال', roleEn: 'Reception', branch: 'shehabia' },
    { ar: 'مساعدة الدكتور', en: 'Dental assistant', roleAr: 'مساعدة', roleEn: 'Assistant', branch: 'all' }
  ]
};
