const siteConfig = Object.freeze({
  contactEmail: 'boostiawebdevelopment@gmail.com',
  whatsappNumber: '212699779715',
  languageKey: 'boostia-language'
});

const translations = {
  fr: {
    title: 'Boostia — Sites web, design et développement au Maroc',
    description: 'Boostia conçoit des sites web clairs, soignés et utiles pour les entreprises ambitieuses au Maroc.',
    skipLink: 'Aller au contenu', navLabel: 'Navigation principale', navServices: 'Services', navApproach: 'Approche', navContact: 'Contact', menu: 'Menu',
    heroEyebrow: 'Studio web indépendant · Rabat, Maroc', heroTitle: 'Un site web qui', heroAccent: 'fait avancer vos idées.',
    heroText: 'Boostia imagine et développe des sites web sur mesure pour présenter votre activité avec clarté et donner à vos visiteurs une bonne raison de vous contacter.', heroImageAlt: 'Composition géométrique originale aux tons bleu nuit et turquoise',
    heroCta: 'Parlons de votre projet', heroSecondary: 'Découvrir les services', heroProof: 'Un échange direct, du premier brief à la mise en ligne', heroArtLabel: 'Composition graphique Boostia', previewLabel: 'EXPÉRIENCE EN LIGNE', cardKicker: 'STRATÉGIE · DESIGN · WEB', cardButton: 'Découvrir', cardBottomLeft: 'Pensé pour vos clients', floatingOne: 'Une offre lisible', floatingTwo: 'Une expérience soignée', heroBottom: 'DES IDÉES PLUS CLAIRES. DES SITES QUI LEUR RESSEMBLENT.',
    servicesEyebrow: '01 / Nos services', servicesTitle: 'Le bon site commence par la bonne question.', servicesIntro: 'Chaque projet part de votre activité, de vos clients et de l’action que vous souhaitez déclencher. Ensuite, nous construisons juste ce qu’il faut.',
    serviceOneTitle: 'Site vitrine', serviceOneText: 'Une présence en ligne claire et professionnelle qui explique votre offre et facilite la prise de contact.', serviceTwoTitle: 'Boutique en ligne', serviceTwoText: 'Un parcours d’achat organisé pour mettre vos produits en valeur et aider vos clients à passer commande.', serviceThreeTitle: 'Refonte stratégique', serviceThreeText: 'Nous simplifions le message et le parcours de votre site existant pour le rendre plus cohérent avec votre activité.', serviceFourTitle: 'Identité & design', serviceFourText: 'Une direction visuelle cohérente et des interfaces dessinées pour rendre votre marque reconnaissable.', serviceLink: 'Parler de ce besoin',
    statementEyebrow: 'Notre conviction', statementTitleFirst: 'Un beau site attire le regard.', statementTitleSecond: 'Un site bien pensé fait avancer l’activité.', statementText: 'La forme compte. Mais elle doit toujours servir le fond : votre positionnement, vos clients et la prochaine étape que vous voulez leur proposer.',
    approachEyebrow: '02 / Notre approche', approachTitle: 'De la première idée à la mise en ligne.', approachText: 'Un processus direct et lisible. Vous savez ce que nous faisons, pourquoi nous le faisons et ce qui vient ensuite.', stepOneTitle: 'Comprendre', stepOneText: 'Nous échangeons sur votre activité, vos objectifs, vos clients et le contenu dont vous disposez.', stepTwoTitle: 'Structurer', stepTwoText: 'Nous clarifions le message, les pages et le parcours avant de passer au design.', stepThreeTitle: 'Concevoir & développer', stepThreeText: 'Nous créons une expérience adaptée aux écrans mobiles et aux besoins de votre projet.', stepFourTitle: 'Finaliser', stepFourText: 'Nous vérifions les détails ensemble et préparons la mise en ligne du site.',
    ctaEyebrow: 'Une idée en tête ?', ctaTitle: 'Commençons par en parler.', ctaButton: 'Décrire mon projet', contactEyebrow: '03 / Contact', contactTitle: 'Parlons de votre prochain site.', contactText: 'Expliquez-nous ce que vous souhaitez construire. Nous vous répondrons pour discuter de la suite, sans engagement.', contactDetails: 'Coordonnées', location: 'Rabat, Maroc', whatsappButton: 'Écrire sur WhatsApp',
    formTitle: 'Parlez-nous de votre projet', formRequired: 'Les champs marqués d’un astérisque sont obligatoires.', nameLabel: 'Nom complet', namePlaceholder: 'Votre nom', emailLabel: 'Adresse e-mail', emailPlaceholder: 'vous@exemple.com', phoneLabel: 'Téléphone (facultatif)', phonePlaceholder: '+212 6 00 00 00 00', serviceLabel: 'Type de projet', servicePlaceholder: 'Choisir un service', serviceWeb: 'Site vitrine', serviceEcommerce: 'Boutique en ligne', serviceRedesign: 'Refonte de site', serviceBranding: 'Identité & design', serviceOther: 'Autre', budgetLabel: 'Budget estimé (facultatif)', budgetPlaceholder: 'Sélectionner une fourchette', budgetOne: 'Moins de 1 000 MAD', budgetTwo: '1 000 — 2 000 MAD', budgetThree: '2 000 — 4 000 MAD', budgetFour: 'Plus de 4 000 MAD', budgetUnknown: 'À définir ensemble', messageLabel: 'Votre projet', messagePlaceholder: 'Décrivez brièvement votre idée, vos objectifs ou vos questions…', submitButton: 'Envoyer ma demande', submittingButton: 'Envoi en cours…', formSuccess: 'Merci. Votre demande a bien été envoyée.', formError: 'L’envoi n’a pas abouti. Réessayez ou écrivez-nous directement par e-mail ou WhatsApp.', privacyIntro: 'Vos informations servent à traiter votre demande.', privacyLink: 'Politique de confidentialité',
    footerLine: 'Make it clear. Make it matter.', footerPrivacy: 'Politique de confidentialité', backTop: 'Retour en haut ↑'
  },
  ar: {
    title: 'Boostia — تصميم وتطوير مواقع إلكترونية في المغرب',
    description: 'تساعد Boostia الشركات الطموحة في المغرب على تصميم مواقع واضحة وأنيقة وعملية.',
    skipLink: 'انتقل إلى المحتوى', navLabel: 'التنقل الرئيسي', navServices: 'الخدمات', navApproach: 'منهجيتنا', navContact: 'تواصل معنا', menu: 'القائمة',
    heroEyebrow: 'استوديو ويب مستقل · الرباط، المغرب', heroTitle: 'موقع إلكتروني', heroAccent: 'يدفع أفكارك إلى الأمام.',
    heroText: 'تصمم Boostia مواقع إلكترونية مخصصة تعرض نشاطك بوضوح وتمنح الزوار سببًا وجيهًا للتواصل معك.', heroImageAlt: 'تكوين هندسي فني بألوان الأزرق الداكن والفيروزي',
    heroCta: 'لنتحدث عن مشروعك', heroSecondary: 'اكتشف خدماتنا', heroProof: 'تواصل مباشر من الفكرة الأولى إلى إطلاق الموقع', heroArtLabel: 'تكوين بصري من Boostia', previewLabel: 'تجربة على الإنترنت', cardKicker: 'استراتيجية · تصميم · ويب', cardButton: 'اكتشف', cardBottomLeft: 'مصمم لعملائك', floatingOne: 'عرض واضح', floatingTwo: 'تجربة متقنة', heroBottom: 'أفكار أوضح. مواقع تعكسها.',
    servicesEyebrow: '01 / خدماتنا', servicesTitle: 'الموقع المناسب يبدأ بالسؤال المناسب.', servicesIntro: 'ينطلق كل مشروع من نشاطك وعملائك والخطوة التي تريد منهم اتخاذها. بعدها نبني ما يحتاجه مشروعك فعلًا.',
    serviceOneTitle: 'موقع تعريفي', serviceOneText: 'حضور رقمي واضح واحترافي يشرح خدماتك ويسهّل على العملاء التواصل معك.', serviceTwoTitle: 'متجر إلكتروني', serviceTwoText: 'تجربة تسوق منظمة تعرض منتجاتك وتساعد عملاءك على إتمام الطلب.', serviceThreeTitle: 'إعادة تصميم استراتيجية', serviceThreeText: 'نبسّط الرسالة ومسار الاستخدام في موقعك الحالي ليتوافق بصورة أفضل مع نشاطك.', serviceFourTitle: 'الهوية والتصميم', serviceFourText: 'اتجاه بصري متناسق وواجهات تجعل علامتك التجارية أكثر وضوحًا وتميزًا.', serviceLink: 'لنتحدث عن الخدمة',
    statementEyebrow: 'ما نؤمن به', statementTitleFirst: 'الموقع الجميل يلفت النظر.', statementTitleSecond: 'والموقع المدروس يدفع العمل إلى الأمام.', statementText: 'التصميم مهم، لكنه يجب أن يخدم جوهر النشاط: موقعك في السوق، وعملاءك، والخطوة التالية التي تريد أن تقترحها عليهم.',
    approachEyebrow: '02 / منهجيتنا', approachTitle: 'من الفكرة الأولى إلى الإطلاق.', approachText: 'خطوات واضحة وتواصل مباشر؛ تعرف ما الذي نفعله ولماذا وما المرحلة التالية.', stepOneTitle: 'نفهم', stepOneText: 'نتحدث عن نشاطك وأهدافك وعملائك والمحتوى المتوفر لديك.', stepTwoTitle: 'نرتب', stepTwoText: 'نوضح الرسالة والصفحات ومسار الزائر قبل الانتقال إلى التصميم.', stepThreeTitle: 'نصمم ونطوّر', stepThreeText: 'نبني تجربة تناسب الهواتف واحتياجات مشروعك.', stepFourTitle: 'نراجع ونطلق', stepFourText: 'نتحقق من التفاصيل معك ونجهز الموقع للنشر.',
    ctaEyebrow: 'لديك فكرة؟', ctaTitle: 'لنبدأ بالحديث عنها.', ctaButton: 'اشرح مشروعك', contactEyebrow: '03 / التواصل', contactTitle: 'لنتحدث عن موقعك القادم.', contactText: 'أخبرنا بما تريد بناءه. سنرد عليك لمناقشة الخطوات التالية، دون أي التزام.', contactDetails: 'معلومات التواصل', location: 'الرباط، المغرب', whatsappButton: 'راسلنا عبر واتساب',
    formTitle: 'أخبرنا عن مشروعك', formRequired: 'الحقول المعلّمة بنجمة مطلوبة.', nameLabel: 'الاسم الكامل', namePlaceholder: 'اكتب اسمك', emailLabel: 'البريد الإلكتروني', emailPlaceholder: 'you@example.com', phoneLabel: 'الهاتف (اختياري)', phonePlaceholder: '+212 6 00 00 00 00', serviceLabel: 'نوع المشروع', servicePlaceholder: 'اختر الخدمة', serviceWeb: 'موقع تعريفي', serviceEcommerce: 'متجر إلكتروني', serviceRedesign: 'إعادة تصميم موقع', serviceBranding: 'الهوية والتصميم', serviceOther: 'خدمة أخرى', budgetLabel: 'الميزانية التقديرية (اختياري)', budgetPlaceholder: 'اختر نطاقًا تقريبيًا', budgetOne: 'أقل من 1,000 درهم', budgetTwo: '1,000 — 2,000 درهم', budgetThree: '2,000 — 4,000 درهم', budgetFour: 'أكثر من 4,000 درهم', budgetUnknown: 'نحددها معًا', messageLabel: 'مشروعك', messagePlaceholder: 'صف فكرتك أو أهدافك أو أسئلتك بإيجاز…', submitButton: 'إرسال الطلب', submittingButton: 'جارٍ الإرسال…', formSuccess: 'شكرًا، تم إرسال طلبك بنجاح.', formError: 'تعذر إرسال الطلب. حاول مجددًا أو راسلنا مباشرة عبر البريد أو واتساب.', privacyIntro: 'نستخدم معلوماتك لمعالجة طلبك.', privacyLink: 'سياسة الخصوصية',
    footerLine: 'وضوح في الفكرة. أثر في الواقع.', footerPrivacy: 'سياسة الخصوصية', backTop: 'العودة إلى الأعلى ↑'
  }
};

const languageButtons = document.querySelectorAll('.language-button');
const pageTitle = document.querySelector('title');
const descriptionMeta = document.querySelector('meta[name="description"]');
const openGraphTitle = document.querySelector('meta[property="og:title"]');
const openGraphDescription = document.querySelector('meta[property="og:description"]');
const openGraphUrl = document.querySelector('meta[property="og:url"]');
const canonicalLink = document.querySelector('link[rel="canonical"]');

function safelyReadLanguage() {
  try {
    return localStorage.getItem(siteConfig.languageKey);
  } catch (error) {
    return null;
  }
}

function safelySaveLanguage(language) {
  try {
    localStorage.setItem(siteConfig.languageKey, language);
  } catch (error) {
    // Language switching continues to work when storage is unavailable.
  }
}

function setLanguage(language, { updateUrl = true, save = true } = {}) {
  const currentLanguage = translations[language] ? language : 'fr';
  const dictionary = translations[currentLanguage];
  const isArabic = currentLanguage === 'ar';

  document.documentElement.lang = currentLanguage;
  document.documentElement.dir = isArabic ? 'rtl' : 'ltr';
  document.body.classList.toggle('is-arabic', isArabic);

  document.querySelectorAll('[data-i18n]').forEach((element) => {
    const value = dictionary[element.dataset.i18n];
    if (typeof value === 'string') element.textContent = value;
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach((element) => {
    const value = dictionary[element.dataset.i18nPlaceholder];
    if (typeof value === 'string') element.setAttribute('placeholder', value);
  });
  document.querySelectorAll('[data-i18n-alt]').forEach((element) => {
    const value = dictionary[element.dataset.i18nAlt];
    if (typeof value === 'string') element.setAttribute('alt', value);
  });
  document.querySelectorAll('[data-i18n-aria]').forEach((element) => {
    const value = dictionary[element.dataset.i18nAria];
    if (typeof value === 'string') element.setAttribute('aria-label', value);
  });
  languageButtons.forEach((button) => {
    const selected = button.dataset.lang === currentLanguage;
    button.classList.toggle('is-active', selected);
    button.setAttribute('aria-pressed', String(selected));
  });

  document.title = dictionary.title;
  if (descriptionMeta) descriptionMeta.setAttribute('content', dictionary.description);
  if (openGraphTitle) openGraphTitle.setAttribute('content', dictionary.title);
  if (openGraphDescription) openGraphDescription.setAttribute('content', dictionary.description);

  const pageUrl = new URL(window.location.href);
  pageUrl.searchParams.delete('lang');
  if (isArabic) pageUrl.searchParams.set('lang', 'ar');
  pageUrl.hash = '';
  if (canonicalLink) canonicalLink.href = pageUrl.href;
  if (openGraphUrl) openGraphUrl.setAttribute('content', pageUrl.href);
  if (updateUrl && window.history && typeof window.history.replaceState === 'function') {
    const nextUrl = new URL(window.location.href);
    if (isArabic) nextUrl.searchParams.set('lang', 'ar');
    else nextUrl.searchParams.delete('lang');
    window.history.replaceState(null, '', nextUrl.pathname + nextUrl.search + nextUrl.hash);
  }
  if (save) safelySaveLanguage(currentLanguage);
}

languageButtons.forEach((button) => {
  button.addEventListener('click', () => setLanguage(button.dataset.lang));
});

const requestedLanguage = new URLSearchParams(window.location.search).get('lang');
const storedLanguage = safelyReadLanguage();
const initialLanguage = requestedLanguage === 'ar' || (!requestedLanguage && storedLanguage === 'ar') ? 'ar' : 'fr';
setLanguage(initialLanguage, { updateUrl: requestedLanguage === 'ar' || storedLanguage === 'ar' });

const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('#main-nav');
function closeMenu() {
  if (!menuToggle || !mainNav) return;
  mainNav.classList.remove('is-open');
  menuToggle.setAttribute('aria-expanded', 'false');
}
if (menuToggle && mainNav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });
  mainNav.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeMenu();
  });
  document.addEventListener('click', (event) => {
    if (mainNav.classList.contains('is-open') && !mainNav.contains(event.target) && !menuToggle.contains(event.target)) closeMenu();
  });
}

const year = document.querySelector('#current-year');
if (year) year.textContent = String(new Date().getFullYear());

const requestForm = document.querySelector('#request-form');
const formStatus = document.querySelector('#form-status');
if (requestForm && formStatus) {
  requestForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!requestForm.reportValidity()) return;

    const language = document.documentElement.lang === 'ar' ? 'ar' : 'fr';
    const submitButton = requestForm.querySelector('button[type="submit"]');
    const originalButtonText = translations[language].submitButton;
    const buttonLabel = submitButton?.querySelector('[data-i18n="submitButton"]');
    if (submitButton) {
      submitButton.disabled = true;
      submitButton.setAttribute('aria-busy', 'true');
    }
    if (buttonLabel) buttonLabel.textContent = translations[language].submittingButton;
    formStatus.textContent = '';
    formStatus.classList.remove('is-error');

    try {
      const formData = Object.fromEntries(new FormData(requestForm).entries());
      const response = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(siteConfig.contactEmail)}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(formData)
      });
      const result = await response.json();
      const succeeded = result.success === true || result.success === 'true';
      if (!response.ok || !succeeded) throw new Error('FormSubmit request failed');
      formStatus.textContent = translations[language].formSuccess;
      requestForm.reset();
    } catch (error) {
      formStatus.textContent = translations[language].formError;
      formStatus.classList.add('is-error');
    } finally {
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.removeAttribute('aria-busy');
      }
      if (buttonLabel) buttonLabel.textContent = originalButtonText;
    }
  });
}
