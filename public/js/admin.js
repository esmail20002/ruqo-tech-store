(() => {
  const adminScriptUrl = document.currentScript?.src || window.location.href;
  const defaultLightLogoUrl = new URL("../images/new/li.png", adminScriptUrl).href;
  const defaultDarkLogoUrl = new URL("../images/new/dark.png", adminScriptUrl).href;
  const config = window.RUQO_SUPABASE_CONFIG;
  const clientFactory = window.supabase?.createClient;
  const isLocalDevHost = ["localhost", "127.0.0.1"].includes(window.location.hostname);
  const isLocalDevMode = isLocalDevHost && new URLSearchParams(window.location.search).get("dev") === "1";
  let localDevCredentials = null;
  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => [...document.querySelectorAll(selector)];
  const languages = ["en", "fr", "es", "zh", "ar"];
  const productQuickFactIcons = [
    { value: "ruler", label: "Dimensions & weight" },
    { value: "monitor", label: "Display" },
    { value: "camera", label: "Camera" },
    { value: "plug-zap", label: "Ports & connectivity" },
    { value: "cpu", label: "Processor" },
    { value: "battery-charging", label: "Battery" },
    { value: "hard-drive", label: "Storage" },
    { value: "audio-lines", label: "Audio" },
    { value: "sparkles", label: "General highlight" },
  ];
  const productBoxItemIcons = [
    { value: "laptop", label: "Laptop / Main device" },
    { value: "smartphone", label: "Smartphone" },
    { value: "tablet", label: "Tablet" },
    { value: "watch", label: "Smartwatch" },
    { value: "headphones", label: "Headphones / Audio" },
    { value: "zap", label: "Power adapter / Charger" },
    { value: "cable", label: "Cable" },
    { value: "shield-check", label: "Warranty card" },
    { value: "book-open", label: "User manual / Guide" },
    { value: "package", label: "Accessory / Box" },
    { value: "battery-charging", label: "Battery / Charging case" },
    { value: "sparkles", label: "Special item" },
  ];
  const defaultProductPerformanceConfig = {
    headings: {
      en: { eyebrow: "PERFORMANCE & EFFICIENCY", title: "Real-world capability index" },
      ar: { eyebrow: "الأداء والكفاءة", title: "مؤشر الكفاءة والأداء الفعلي" },
      fr: { eyebrow: "PERFORMANCES ET EFFICACITÉ", title: "Indice de performance réelle" },
      es: { eyebrow: "RENDIMIENTO Y EFICIENCIA", title: "Índice de capacidad real" },
      zh: { eyebrow: "性能与效率", title: "综合性能指数" },
    },
    meters: [
      {
        score: 96,
        translations: {
          en: { label: "Multi-Core Compute", note: "96% faster than previous generation" },
          ar: { label: "قوة المعالجة المتعددة", note: "أسرع بنسبة 96% مقارنة بالجيل السابق" },
          fr: { label: "Puissance de calcul", note: "96 % plus rapide que la génération précédente" },
          es: { label: "Potencia multinúcleo", note: "96 % más rápido que la generación anterior" },
          zh: { label: "多核计算性能", note: "相比上一代提升 96%" },
        },
      },
      {
        score: 99,
        translations: {
          en: { label: "Display Color Accuracy", note: "100% P3 wide color · Factory calibrated" },
          ar: { label: "دقة الألوان وسطوع الشاشة", note: "تغطية 100% لطيف P3 مع معايرة مصنعية" },
          fr: { label: "Précision des couleurs", note: "Gamme P3 complète calibrée en usine" },
          es: { label: "Precisión de color", note: "100 % gama P3 calibrada de fábrica" },
          zh: { label: "色彩精准度与亮度", note: "100% P3 广色域 · 出厂校色" },
        },
      },
      {
        score: 94,
        translations: {
          en: { label: "Power Efficiency", note: "All-day battery with 50% fast charge in 30 min" },
          ar: { label: "كفاءة الطاقة والبطارية", note: "شحن سريع يصل إلى 50% خلال 30 دقيقة" },
          fr: { label: "Efficacité énergétique", note: "Charge rapide à 50 % en 30 minutes" },
          es: { label: "Eficiencia energética", note: "Carga rápida al 50 % en 30 minutos" },
          zh: { label: "能效与快充表现", note: "30 分钟可充至 50% 电量" },
        },
      },
    ],
  };
  const defaultProductBoxConfig = {
    headings: {
      en: { title: "What’s in the box", subtitle: "Everything you need to start right away." },
      ar: { title: "ماذا يوجد في العلبة؟", subtitle: "كل ما تحتاجه للانطلاق فور فتح الصندوق." },
      fr: { title: "Contenu du coffret", subtitle: "Tout le nécessaire dès l’ouverture." },
      es: { title: "Contenido de la caja", subtitle: "Todo listo para empezar desde el primer minuto." },
      zh: { title: "包装盒内容", subtitle: "开箱即享完整配件。" },
    },
    items: [
      {
        icon: "laptop",
        translations: {
          en: { name: "Main Device", detail: "Factory sealed with protective wrap" },
          ar: { name: "الجهاز الرئيسي", detail: "مغلف مصنعياً بغلاف الحماية الأصلي" },
          fr: { name: "Appareil principal", detail: "Scellé en usine avec protection" },
          es: { name: "Dispositivo principal", detail: "Sellado de fábrica con protección" },
          zh: { name: "主机设备", detail: "原厂密封包装" },
        },
      },
      {
        icon: "zap",
        translations: {
          en: { name: "Fast Power Adapter", detail: "High-efficiency USB-C GaN charger" },
          ar: { name: "محول طاقة فائق السرعة", detail: "شاحن USB-C عالي الكفاءة" },
          fr: { name: "Adaptateur secteur rapide", detail: "Chargeur USB-C haute efficacité" },
          es: { name: "Adaptador de carga rápida", detail: "Cargador USB-C de alta eficiencia" },
          zh: { name: "快速电源适配器", detail: "高效 USB-C 充电器" },
        },
      },
      {
        icon: "cable",
        translations: {
          en: { name: "Braided Charge Cable", detail: "2m magnetic / USB-C woven cable" },
          ar: { name: "كابل شحن مضفور", detail: "كابل متين بطول 2 متر مقاوم للتشابك" },
          fr: { name: "Câble tressé", detail: "Câble haute résistance de 2 m" },
          es: { name: "Cable trenzado", detail: "Cable resistente de 2 metros" },
          zh: { name: "编织充电线", detail: "2 米耐用编织线材" },
        },
      },
      {
        icon: "shield-check",
        translations: {
          en: { name: "2-Year Warranty Card", detail: "Official WEEXEY coverage & guide" },
          ar: { name: "بطاقة ضمان لمدة سنتين", detail: "ضمان WEEXEY الرسمي ودليل البدء السريع" },
          fr: { name: "Garantie 2 ans", detail: "Couverture officielle WEEXEY" },
          es: { name: "Garantía de 2 años", detail: "Cobertura oficial WEEXEY" },
          zh: { name: "2 年官方保修卡", detail: "WEEXEY 官方质保与指南" },
        },
      },
    ],
  };
  const defaultProductFaqConfig = {
    headings: {
      en: { title: "Frequently Asked Questions" },
      ar: { title: "الأسئلة الشائعة حول المنتج" },
      fr: { title: "Questions fréquentes" },
      es: { title: "Preguntas frecuentes" },
      zh: { title: "常见问题解答" },
    },
    items: [
      {
        translations: {
          en: { q: "Is this product covered by an official warranty?", a: "Yes. Every device includes a full 2-year WEEXEY warranty covering manufacturing defects and hardware support." },
          ar: { q: "هل يشمل المنتج ضماناً رسمياً؟", a: "نعم، يأتي كل جهاز مع ضمان WEEXEY الرسمي لمدة سنتين يشمل عيوب التصنيع والدعم الفني." },
          fr: { q: "Ce produit bénéficie-t-il d’une garantie officielle ?", a: "Oui, chaque appareil inclut une garantie officielle WEEXEY de 2 ans." },
          es: { q: "¿Incluye garantía oficial?", a: "Sí, todos los productos cuentan con 2 años de garantía oficial WEEXEY." },
          zh: { q: "该产品包含官方保修吗？", a: "是的，每台设备均享有 WEEXEY 2 年官方质保。" },
        },
      },
      {
        translations: {
          en: { q: "How fast is delivery and can I track my order?", a: "Orders dispatch within 24 hours and arrive in 1–2 business days with live SMS and account tracking." },
          ar: { q: "كم يستغرق التوصيل وكيف أتابع طلبي؟", a: "يتم شحن الطلبات خلال 24 ساعة وتصل خلال 1–2 يوم عمل مع تتبع فوري." },
          fr: { q: "Quels sont les délais de livraison ?", a: "Expédition sous 24 h et livraison en 1 à 2 jours ouvrés avec suivi." },
          es: { q: "¿Cuánto tarda el envío?", a: "Entrega rápida en 1–2 días laborables con seguimiento en tiempo real." },
          zh: { q: "配送速度如何？可以追踪订单吗？", a: "订单将在 24 小时内发出，1-2 个工作日送达并支持实时追踪。" },
        },
      },
      {
        translations: {
          en: { q: "Can I return or exchange the device if I change my mind?", a: "Absolutely. You have a 7-day return window for sealed or like-new items with all original accessories." },
          ar: { q: "هل يمكنني استرجاع أو استبدال المنتج؟", a: "بالتأكيد، لديك 7 أيام للاسترجاع أو الاستبدال بشرط بقاء المنتج بحالته الأصلية مع جميع ملحقاته." },
          fr: { q: "Puis-je retourner ou échanger le produit ?", a: "Oui, vous disposez de 7 jours pour retourner un article dans son état d’origine." },
          es: { q: "¿Puedo devolver el producto?", a: "Sí, dispones de 7 días para devoluciones con todos los accesorios originales." },
          zh: { q: "支持退换货吗？", a: "支持 7 天无理由退换，需保持包装与配件完好。" },
        },
      },
    ],
  };
  const footerTextFields = [
    { key: "footer.copy", label: "Store description", multiline: true },
    { key: "footer.location", label: "Store location" },
    { key: "footer.rights", label: "Copyright notice", multiline: true },
  ];
  const footerContactFields = [
    { key: "support_phone", label: "Support phone", type: "tel", maxLength: 60 },
    { key: "support_email", label: "Support email", type: "email", maxLength: 254 },
  ];
  const defaultFooterTexts = {
    en: {
      "footer.copy": "A premium electronics store combining performance, design, and trust in every order.",
      "footer.linksTitle": "Quick links",
      "footer.link1": "New arrivals",
      "footer.link2": "Categories",
      "footer.link3": "Offers",
      "footer.about": "About us",
      "footer.supportTitle": "Support",
      "footer.support1": "Secure payment",
      "footer.support2": "Fast shipping",
      "footer.support3": "Contact us",
      "footer.contactTitle": "Contact",
      "footer.location": "Riyadh - Kingdom of Saudi Arabia",
      "footer.legalTitle": "Legal information",
      "footer.policy1": "Terms",
      "footer.policy2": "Returns",
      "footer.policy3": "Privacy",
      "footer.rights": "© 2026 WEEXEY. All rights reserved.",
    },
    ar: {
      "footer.copy": "متجر إلكترونيات فاخر يجمع بين الأداء، التصميم، والثقة في كل طلب.",
      "footer.linksTitle": "روابط سريعة",
      "footer.link1": "منتجات جديدة",
      "footer.link2": "التصنيفات",
      "footer.link3": "العروض",
      "footer.about": "من نحن",
      "footer.supportTitle": "الدعم",
      "footer.support1": "الدفع الآمن",
      "footer.support2": "شحن سريع",
      "footer.support3": "تواصل معنا",
      "footer.contactTitle": "التواصل",
      "footer.location": "الرياض - المملكة العربية السعودية",
      "footer.legalTitle": "معلومات قانونية",
      "footer.policy1": "الشروط",
      "footer.policy2": "الاسترجاع",
      "footer.policy3": "الخصوصية",
      "footer.rights": "© 2026 WEEXEY. جميع الحقوق محفوظة.",
    },
  };
  const footerLinkFields = [
    { key: "new", label: "New products", href: "/#new" },
    { key: "categories", label: "Categories", href: "/#categories" },
    { key: "deals", label: "Offers", href: "/#deals" },
    { key: "about", label: "About us", href: "/about.html" },
    { key: "payment", label: "Secure payment", href: "/support.html#payment" },
    { key: "shipping", label: "Shipping", href: "/support.html#delivery" },
    { key: "contact", label: "Contact", href: "/support.html#contact" },
    { key: "terms", label: "Terms", href: "/support.html#terms" },
    { key: "returns", label: "Returns", href: "/support.html#returns" },
    { key: "privacy", label: "Privacy", href: "/support.html#privacy" },
  ];
  const defaultFooterSections = [
    {
      id: "quick-links",
      titleKey: "footer.linksTitle",
      titles: { en: "Quick links", ar: "روابط سريعة", fr: "Liens rapides", es: "Enlaces rápidos", zh: "快速链接" },
      links: [
        { id: "new", labelKey: "footer.link1", labels: { en: "New arrivals", ar: "منتجات جديدة", fr: "Nouveautés", es: "Novedades", zh: "新品上市" }, href: "/#new" },
        { id: "categories", labelKey: "footer.link2", labels: { en: "Categories", ar: "التصنيفات", fr: "Catégories", es: "Categorías", zh: "商品分类" }, href: "/#categories" },
        { id: "deals", labelKey: "footer.link3", labels: { en: "Offers", ar: "العروض", fr: "Offres", es: "Ofertas", zh: "优惠活动" }, href: "/#deals" },
        { id: "about", labelKey: "footer.about", labels: { en: "About us", ar: "من نحن", fr: "À propos", es: "Sobre nosotros", zh: "关于我们" }, href: "/about.html" },
      ],
    },
    {
      id: "support",
      titleKey: "footer.supportTitle",
      titles: { en: "Support", ar: "الدعم", fr: "Assistance", es: "Ayuda", zh: "支持" },
      links: [
        { id: "payment", labelKey: "footer.support1", labels: { en: "Secure payment", ar: "الدفع الآمن", fr: "Paiement sécurisé", es: "Pago seguro", zh: "安全支付" }, href: "/support.html#payment" },
        { id: "shipping", labelKey: "footer.support2", labels: { en: "Fast shipping", ar: "شحن سريع", fr: "Livraison rapide", es: "Envío rápido", zh: "快速配送" }, href: "/support.html#delivery" },
        { id: "contact", labelKey: "footer.support3", labels: { en: "Contact us", ar: "تواصل معنا", fr: "Nous contacter", es: "Contáctanos", zh: "联系我们" }, href: "/support.html#contact" },
      ],
    },
    {
      id: "contact-details",
      type: "contact",
      titleKey: "footer.contactTitle",
      titles: { en: "Contact", ar: "التواصل", fr: "Contact", es: "Contacto", zh: "联系方式" },
      links: [],
    },
    {
      id: "legal",
      titleKey: "footer.legalTitle",
      titles: { en: "Legal", ar: "معلومات قانونية", fr: "Mentions légales", es: "Legal", zh: "法律信息" },
      links: [
        { id: "terms", labelKey: "footer.policy1", labels: { en: "Terms", ar: "الشروط", fr: "Conditions", es: "Condiciones", zh: "条款" }, href: "/support.html#terms" },
        { id: "returns", labelKey: "footer.policy2", labels: { en: "Returns", ar: "الاسترجاع", fr: "Retours", es: "Devoluciones", zh: "退货政策" }, href: "/support.html#returns" },
        { id: "privacy", labelKey: "footer.policy3", labels: { en: "Privacy", ar: "الخصوصية", fr: "Confidentialité", es: "Privacidad", zh: "隐私" }, href: "/support.html#privacy" },
      ],
    },
  ];
  const productOptionGroups = window.RUQO_PRODUCT_OPTION_GROUPS;
  const productOptionGroupLabels = window.RUQO_PRODUCT_OPTION_GROUP_LABELS;
  const productBenefitIconOptions = [
    ["truck", "Delivery truck"],
    ["shield-check", "Protection"],
    ["rotate-ccw", "Returns"],
    ["package-check", "Package"],
    ["badge-check", "Verified"],
    ["headphones", "Support"],
    ["credit-card", "Payment"],
    ["lock-keyhole", "Security"],
    ["circle-check", "Check"],
    ["wrench", "Service"],
    ["heart", "Care"],
    ["clock-3", "Time"],
  ];
  const productColorPalette = window.RUQO_PRODUCT_COLOR_PALETTE.map((color) => [color.value, color.label, color.hex]);
  const defaultProductBenefits = [
    {
      icon: "truck",
      title_translations: { en: "Estimated delivery", fr: "Livraison estimée", es: "Entrega estimada", zh: "预计送达", ar: "موعد التوصيل المتوقع" },
      description_translations: { en: "1–2 business days", fr: "1 à 2 jours ouvrés", es: "1–2 días laborables", zh: "1 至 2 个工作日", ar: "خلال يوم إلى يومي عمل" },
    },
    {
      icon: "shield-check",
      title_translations: { en: "2-year warranty", fr: "Garantie de 2 ans", es: "Garantía de 2 años", zh: "两年保修", ar: "ضمان سنتين" },
      description_translations: { en: "Secure checkout", fr: "Paiement sécurisé", es: "Pago seguro", zh: "安全结账", ar: "إتمام شراء آمن" },
    },
    {
      icon: "rotate-ccw",
      title_translations: { en: "7-day return window", fr: "Retours sous 7 jours", es: "Devoluciones en 7 días", zh: "七天退货期限", ar: "استرجاع خلال 7 أيام" },
      description_translations: { en: "7-day returns", fr: "Retours sous 7 jours", es: "Devoluciones en 7 días", zh: "七天退货", ar: "استرجاع خلال 7 أيام" },
    },
  ];
  const categoryLabels = {
    phones: "Phones",
    laptops: "Laptops",
    audio: "Audio",
    wearables: "Wearables",
  };
  const loginScreen = $("#login-screen");
  const adminApp = $("#admin-app");
  const adminSidebar = $("#admin-sidebar");
  const adminContentShell = $(".admin-content-shell");
  const adminMenuToggle = $("#admin-menu-toggle");
  const mobileNavigation = window.matchMedia("(max-width: 850px)");
  let navigationOpen = false;
  let contentWasInert = false;
  const loginForm = $("#login-form");
  const loginPassword = $("#login-password");
  const loginPasswordToggle = $("#login-password-toggle");
  function setLoginPasswordVisible(visible) {
    loginPassword.type = visible ? "text" : "password";
    loginPasswordToggle.setAttribute("aria-label", visible ? "Hide password" : "Show password");
    loginPasswordToggle.setAttribute("aria-pressed", String(visible));
    loginPasswordToggle.innerHTML = `<i data-lucide="${visible ? "eye-off" : "eye"}" aria-hidden="true"></i>`;
    window.lucide?.createIcons();
  }
  loginPasswordToggle.addEventListener("click", () => {
    setLoginPasswordVisible(loginPassword.type === "password");
  });
  loginForm.addEventListener("reset", () => setLoginPasswordVisible(false));
  loginForm.addEventListener("submit", () => setLoginPasswordVisible(false));
  const loginError = $("#login-error");
  const localDevLoginNote = $("#local-dev-login-note");
  const localDevNotice = $("#local-dev-notice");
  const forgotPasswordButton = $("#forgot-password");
  const passwordRecoveryForm = $("#password-recovery-form");
  const passwordRecoveryFeedback = $("#password-recovery-feedback");
  const productForm = $("#product-form");
  const productDialog = $("#product-dialog");
  const productError = $("#product-form-error");
  const categoryForm = $("#category-form");
  const categoryDialog = $("#category-dialog");
  const categoryError = $("#category-form-error");
  const promotionForm = $("#promotion-form");
  const promotionDialog = $("#promotion-dialog");
  const bannerForm = $("#banner-form");
  const bannerDialog = $("#banner-dialog");
  const brandSettingsForm = $("#brand-settings-form");
  const brandSettingsError = $("#brand-settings-error");
  const footerSettingsForm = $("#footer-settings-form");
  const footerSettingsError = $("#footer-settings-error");
  const footerLanguageSelect = $("#footer-language");
  const footerTextFieldsContainer = $("#footer-text-fields");
  const footerSectionsContainer = $("#footer-sections");
  const aboutUsForm = $("#about-us-form");
  const aboutUsLanguageSelect = $("#about-us-language");
  const homepageShowcaseForm = $("#homepage-showcase-form");
  const homepageShowcaseError = $("#home-showcase-error");
  const homepageShowcaseDialog = $("#homepage-showcase-dialog");
  const homeSpotlightsBody = $("#home-spotlights-body");
  const productSearch = $("#product-search");
  const productsBody = $("#products-body");
  const recentProductsBody = $("#recent-products-body");
  const productBenefitRows = $("#product-benefit-rows");
  const productQuickFactRows = $("#product-quick-fact-rows");
  const productPerformanceHeadings = $("#product-performance-headings");
  const productPerformanceRows = $("#product-performance-rows");
  const productBoxHeadings = $("#product-box-headings");
  const productBoxRows = $("#product-box-rows");
  const productFaqHeadings = $("#product-faq-headings");
  const productFaqRows = $("#product-faq-rows");
  const productDetailImageRows = $("#product-detail-image-rows");
  const productGalleryImageRows = $("#product-gallery-image-rows");
  const productColorPaletteElement = $("[data-product-color-palette]");
  const productCombinationRows = $("#product-combination-rows");
  const productsEmpty = $("#products-empty");
  let client;
  let currentUser;
  let localDemoMode = false;
  let products = [];
  let currentRoles = [];
  let categories = [];
  let orders = [];
  let contactMessages = [];
  let promotions = [];
  let banners = [];
  let newsletterSubscribers = [];
  let audienceProductReviews = [];
  let homepageSpotlights = [];
  let brandSettings = {};
  let footerDraft = {};
  let footerContactDraft = {};
  let footerSectionsDraft = [];
  let footerLanguage = "en";
  let aboutDraft = {};
  let aboutLanguage = "en";
  let editingSlug = null;
  let originalProductGalleryImages = [];
  let editingCategorySlug = null;
  let categorySources = {};
  let categoryCoverObjectUrl = null;
  let categoryCoverRemoved = false;
  let categoryBusy = false;
  let categoryDisabledControls = [];
  let editingSpotlightSlug = null;
  let editingPromotionId = null;
  let editingBannerId = null;
  let toastTimer;

  function setTheme(theme) {
    const nextTheme = theme === "dark" ? "dark" : "light";
    document.documentElement.dataset.theme = nextTheme;
    try {
      localStorage.setItem("nours-theme", JSON.stringify(nextTheme));
      document.cookie = `nours-theme=${nextTheme}; path=/; max-age=31536000; SameSite=Lax`;
    } catch {}
    const button = $("#admin-theme-toggle");
    if (button) {
      button.setAttribute("aria-pressed", String(nextTheme === "dark"));
      button.setAttribute("aria-label", nextTheme === "dark" ? "Switch to light mode" : "Switch to dark mode");
      button.innerHTML = `<i data-lucide="${nextTheme === "dark" ? "sun" : "moon"}" aria-hidden="true"></i>`;
      window.lucide?.createIcons();
    }
    document.querySelectorAll("[data-admin-brand-logo]").forEach((image) => {
      image.src = getAdminBrandLogoUrl(brandSettings.logo_path);
    });
  }

  function showLoginError(message) {
    loginError.textContent = message;
    loginError.hidden = !message;
  }

  function showPasswordRecovery(message, isError = false) {
    passwordRecoveryFeedback.textContent = message;
    passwordRecoveryFeedback.hidden = !message;
    passwordRecoveryFeedback.classList.toggle("is-success", Boolean(message) && !isError);
  }

  function showProductError(message) {
    productError.textContent = message;
    productError.hidden = !message;
  }

  function toast(message) {
    const node = $("#admin-toast");
    node.textContent = message;
    node.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => node.classList.remove("is-visible"), 2600);
  }

  function formatPrice(value, currencyCode = "SAR") {
    return new Intl.NumberFormat("en", {
      style: "currency",
      currency: currencyCode || "SAR",
      maximumFractionDigits: 2,
    }).format(Number(value) || 0);
  }

  function translateName(product) {
    return product.name_translations?.en || product.slug;
  }

  function categoryName(slug) {
    return categories.find((category) => category.slug === slug)?.name_translations?.en || categoryLabels[slug] || slug;
  }

  function productIsAvailable(product) {
    if (!product.in_stock) return false;
    const activeVariants = (product.variants || []).filter((variant) => variant.is_active);
    const hasConfiguredOptions = productOptionGroups.some((group) => product.product_option_values?.[group]?.length);
    if (!activeVariants.length) return !hasConfiguredOptions;
    if (activeVariants.some((variant) => variant.stock_quantity === null || variant.stock_quantity === undefined)) return true;
    return activeVariants.some((variant) => Number(variant.stock_quantity) > 0);
  }

  function revealActiveNavigation() {
    const navigation = $(".admin-navigation");
    const active = navigation.querySelector(".admin-nav-item.is-active:not([hidden])");
    if (!active || adminSidebar.inert) return;
    const bounds = navigation.getBoundingClientRect();
    const item = active.getBoundingClientRect();
    if (item.top < bounds.top) navigation.scrollTop += item.top - bounds.top - 8;
    else if (item.bottom > bounds.bottom) navigation.scrollTop += item.bottom - bounds.bottom + 8;
  }

  function setNavigationOpen(open, restoreFocus = true) {
    const nextOpen = open && mobileNavigation.matches && !adminApp.hidden;
    const wasOpen = navigationOpen;
    if (nextOpen && !wasOpen) contentWasInert = adminContentShell.inert;
    navigationOpen = nextOpen;
    adminApp.classList.toggle("is-navigation-open", nextOpen);
    document.body.classList.toggle("admin-navigation-open", nextOpen);
    adminMenuToggle.setAttribute("aria-expanded", String(nextOpen));
    adminSidebar.inert = mobileNavigation.matches && !nextOpen;
    if (nextOpen) {
      adminContentShell.inert = true;
      adminSidebar.setAttribute("role", "dialog");
      adminSidebar.setAttribute("aria-modal", "true");
      $("#admin-menu-close").focus({ preventScroll: true });
      revealActiveNavigation();
    } else {
      if (wasOpen) adminContentShell.inert = contentWasInert;
      adminSidebar.removeAttribute("role");
      adminSidebar.removeAttribute("aria-modal");
      if (wasOpen && restoreFocus && !adminApp.hidden && mobileNavigation.matches) {
        adminMenuToggle.focus({ preventScroll: true });
      }
    }
  }

  function bindNavigationShell() {
    adminMenuToggle.addEventListener("click", () => setNavigationOpen(true));
    $("#admin-menu-close").addEventListener("click", () => setNavigationOpen(false));
    $(".admin-sidebar-backdrop").addEventListener("click", () => setNavigationOpen(false));
    $("#sign-out").addEventListener("click", () => setNavigationOpen(false, false));
    mobileNavigation.addEventListener("change", () => {
      const focusWasInside = adminSidebar.contains(document.activeElement);
      const wasOpen = navigationOpen;
      setNavigationOpen(false, false);
      if ((focusWasInside || wasOpen) && !adminApp.hidden) {
        const target = mobileNavigation.matches
          ? adminMenuToggle
          : adminSidebar.querySelector('.admin-nav-item.is-active:not([hidden])');
        target?.focus({ preventScroll: true });
      }
    });
    document.addEventListener("keydown", (event) => {
      if (!navigationOpen) return;
      if (event.key === "Escape") {
        event.preventDefault();
        setNavigationOpen(false);
      } else if (event.key === "Tab") {
        const focusable = [...adminSidebar.querySelectorAll('a[href], button:not(:disabled), [tabindex="0"]')]
          .filter((element) => element.getClientRects().length > 0 && !element.closest("[hidden]"));
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && (document.activeElement === first || !adminSidebar.contains(document.activeElement))) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && (document.activeElement === last || !adminSidebar.contains(document.activeElement))) {
          event.preventDefault();
          first?.focus();
        }
      }
    });
    new MutationObserver(() => {
      if (adminApp.hidden) setNavigationOpen(false, false);
    }).observe(adminApp, { attributes: true, attributeFilter: ["hidden"] });
    setNavigationOpen(false, false);
  }

  function setView(view) {
    const allowedViews = new Set(["overview", "analytics"]);
    if (currentRoles.some((role) => ["owner", "admin", "catalog_manager"].includes(role))) {
      allowedViews.add("products");
      allowedViews.add("categories");
    }
    if (currentRoles.some((role) => ["owner", "admin", "order_manager"].includes(role))) {
      allowedViews.add("orders");
      allowedViews.add("invoice-settings");
    }
    if (currentRoles.some((role) => ["owner", "admin", "order_manager"].includes(role))) allowedViews.add("messages");
    if (currentRoles.some((role) => ["owner", "admin", "marketing_manager"].includes(role))) {
      allowedViews.add("hello-page");
      allowedViews.add("hero");
      allowedViews.add("big-3-cards");
      allowedViews.add("promotions");
      allowedViews.add("exclusive-deals");
      allowedViews.add("features-stats");
      allowedViews.add("reviews");
      allowedViews.add("audience");
    }
    if (currentRoles.some((role) => ["owner", "admin"].includes(role))) {
      allowedViews.add("settings");
      allowedViews.add("footer");
      allowedViews.add("homepage-showcase");
      allowedViews.add("high-refresh");
      allowedViews.add("about-us");
    }
    const selectedView = allowedViews.has(view) ? view : "overview";
    if (selectedView !== "invoice-settings" &&
        !$('[data-admin-panel="invoice-settings"]').hidden &&
        !window.RUQO_INVOICE_EDITOR.canLeave()) return;
    $$('[data-admin-panel]').forEach((panel) => {
      panel.hidden = panel.dataset.adminPanel !== selectedView;
    });
    $$('[data-admin-view]').forEach((button) => {
      const active = button.dataset.adminView === selectedView ||
        (selectedView === "invoice-settings" && button.dataset.adminView === "orders");
      button.hidden = !allowedViews.has(button.dataset.adminView);
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-current", active ? "page" : "false");
    });
    $$(".admin-nav-group").forEach((group) => {
      group.hidden = !group.querySelector("[data-admin-view]:not([hidden])");
    });
    revealActiveNavigation();
    $("#breadcrumb-current").textContent = {
      overview: "Overview",
      analytics: "Analytics",
      products: "Products",
      categories: "Categories",
      orders: "Orders",
      "invoice-settings": "Invoice Editor",
      messages: "Messages",
      "hello-page": "hello page",
      hero: "HERO",
      "big-3-cards": "BIG 3 CARDS",
      promotions: "Offers",
      "exclusive-deals": "Exclusive deals",
      "features-stats": "Features & stats",
      reviews: "Customer reviews",
      audience: "Newsletter audience",
      settings: "Store settings",
      footer: "Footer content",
      "about-us": "About us",
      "homepage-showcase": "Homepage spotlight",
      "high-refresh": "high refresh",
    }[selectedView];
    if (navigationOpen) {
      setNavigationOpen(false, false);
      const heading = $(`[data-admin-panel="${selectedView}"] h1`);
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
    }
  }

  async function requireCatalogRole(user) {
    const { data, error } = await client
      .from("staff_roles")
      .select("role")
      .eq("user_id", user.id);
    if (error) throw error;
    const allowedRoles = new Set([
      "owner",
      "admin",
      "catalog_manager",
      "order_manager",
      "marketing_manager",
    ]);
    const roles = (data || []).map((entry) => entry.role);
    if (!roles.some((role) => allowedRoles.has(role))) {
      await client.auth.signOut();
      throw new Error("This account does not have catalog-management access.");
    }
    return roles;
  }

  async function authorizeUser(user) {
    loginError.hidden = true;
    try {
      const roles = await requireCatalogRole(user);
      currentUser = user;
      currentRoles = roles;
      loginScreen.hidden = true;
      adminApp.hidden = false;
      $("#admin-user").textContent = user.email || "WEEXEY staff";
      $(".connection-indicator").title = `Authenticated as ${roles.join(", ")}`;
      setView("overview");
      await loadAdminData();
    } catch (error) {
      adminApp.hidden = true;
      loginScreen.hidden = false;
      showLoginError(
        error.message?.includes("catalog-management access")
          ? error.message
          : "Could not verify this account's store role. Check your connection and try again.",
      );
    }
  }

  function renderProductRow(product, recent = false) {
    const row = document.createElement("tr");
    const productCell = document.createElement("td");
    const productWrap = document.createElement("div");
    productWrap.className = "admin-product-cell";
    const image = document.createElement("img");
    image.src = product.external_image_url || defaultLightLogoUrl;
    image.alt = "";
    image.loading = "lazy";
    image.onerror = () => {
      image.src = defaultLightLogoUrl;
    };
    const meta = document.createElement("div");
    meta.className = "admin-product-meta";
    const name = document.createElement("strong");
    name.textContent = translateName(product);
    const slug = document.createElement("small");
    slug.textContent = product.slug;
    meta.append(name, slug);
    productWrap.append(image, meta);
    productCell.append(productWrap);
    row.append(productCell);

    const category = document.createElement("td");
    category.textContent = categoryName(product.category_slug);
    row.append(category);
    const price = document.createElement("td");
    price.textContent = formatPrice(product.price, product.currency);
    row.append(price);

    if (!recent) {
      const badge = document.createElement("td");
      badge.textContent = product.badge || "—";
      row.append(badge);
    }

    const status = document.createElement("td");
    const statusBadge = document.createElement("span");
    statusBadge.className = `admin-status ${product.is_active ? "is-published" : "is-draft"}`;
    statusBadge.textContent = product.is_active ? "Published" : "Draft";
    status.append(statusBadge);
    row.append(status);
    const stock = document.createElement("td");
    const stockBadge = document.createElement("span");
    const activeVariants = (product.variants || []).filter((variant) => variant.is_active);
    const trackedVariants = activeVariants.filter((variant) => variant.stock_quantity !== null && variant.stock_quantity !== undefined);
    const exactStock = activeVariants.length > 0 && trackedVariants.length === activeVariants.length
      ? trackedVariants.reduce((sum, variant) => sum + Number(variant.stock_quantity), 0)
      : null;
    const isAvailable = productIsAvailable(product);
    stockBadge.className = `admin-status ${isAvailable ? "is-published" : "is-out"}`;
    stockBadge.textContent = !isAvailable
      ? "Out of stock"
      : exactStock === null
        ? "In stock"
        : `${exactStock} units`;
    stock.append(stockBadge);
    row.append(stock);

    if (!recent) {
      const actions = document.createElement("td");
      const edit = document.createElement("button");
      edit.type = "button";
      edit.className = "admin-row-action";
      edit.setAttribute("aria-label", `Edit ${translateName(product)}`);
      edit.title = "Edit product";
      edit.innerHTML = '<i data-lucide="pencil" aria-hidden="true"></i>';
      edit.addEventListener("click", () => openProduct(product.slug));
      actions.append(edit);
      row.append(actions);
    }
    return row;
  }

  function renderCatalog() {
    const query = productSearch.value.trim().toLocaleLowerCase();
    const filtered = products.filter((product) =>
      `${product.slug} ${product.brand} ${translateName(product)}`
        .toLocaleLowerCase()
        .includes(query),
    );
    productsBody.replaceChildren(...filtered.map((product) => renderProductRow(product)));
    recentProductsBody.replaceChildren(...products.slice(0, 5).map((product) => renderProductRow(product, true)));
    productsEmpty.hidden = filtered.length > 0;
    $("#stat-products").textContent = String(products.length);
    $("#stat-published").textContent = String(products.filter((product) => product.is_active).length);
    $("#stat-out-of-stock").textContent = String(products.filter((product) => !productIsAvailable(product)).length);
    window.lucide?.createIcons();
  }

  function renderCategories() {
    const rows = categories.map((category) => {
      const row = document.createElement("tr");
      const name = document.createElement("td");
      name.textContent = category.name_translations?.en || category.slug;
      row.append(name);
      appendTextCell(row, category.slug);
      appendTextCell(row, category.sort_order);
      const status = document.createElement("td");
      const badge = document.createElement("span");
      badge.className = `admin-status ${category.is_active ? "is-published" : "is-draft"}`;
      badge.textContent = category.is_active ? "Published" : "Draft";
      status.append(badge);
      row.append(status);
      const actions = document.createElement("td");
      const edit = document.createElement("button");
      edit.type = "button";
      edit.className = "admin-row-action";
      edit.title = "Edit category";
      edit.setAttribute("aria-label", `Edit ${name.textContent}`);
      edit.innerHTML = '<i data-lucide="pencil" aria-hidden="true"></i>';
      edit.addEventListener("click", () => openCategory(category.slug));
      actions.append(edit);
      row.append(actions);
      return row;
    });
    $("#categories-body").replaceChildren(...rows);
    $("#categories-empty").hidden = categories.length > 0;
    window.lucide?.createIcons();
  }

  async function loadCatalog() {
    const [
      { data: categoryRows, error: categoryError },
      { data: productRows, error: productError },
      { data: variantRows, error: variantError },
      { data: detailImageRows, error: detailImageError },
    ] = await Promise.all([
        client.from("categories").select("slug, name_translations, description_translations, translation_sources, cover_storage_path, updated_at, sort_order, is_active").order("sort_order"),
        client.from("products").select("slug, category_slug, brand, name_translations, description_name_translations, description_translations, product_benefits, product_option_values, price, compare_at_price, sale_price, sale_starts_at, sale_ends_at, currency, badge, in_stock, is_active, is_featured, sort_order, external_image_url").order("sort_order", { ascending: false }),
        client.from("product_variants").select("variant_key, product_slug, option_group, option_value, option_values, option_label_translations, sku, price_adjustment, final_price, stock_quantity, is_active, sort_order").order("sort_order"),
        client.from("product_detail_images").select("id, product_slug, image_url, storage_path, sort_order").order("sort_order"),
    ]);
    if (categoryError) throw categoryError;
    if (productError) throw productError;
    if (variantError) throw variantError;
    const detailImagesTableMissing = detailImageError?.code === "PGRST205"
      || /could not find the table.*product_detail_images.*schema cache/i.test(detailImageError?.message || "");
    if (detailImageError && !detailImagesTableMissing) throw detailImageError;
    categories = categoryRows || [];
    const variantsByProduct = new Map();
    for (const variant of variantRows || []) {
      if (!variantsByProduct.has(variant.product_slug)) variantsByProduct.set(variant.product_slug, []);
      variantsByProduct.get(variant.product_slug).push(variant);
    }
    const detailImagesByProduct = new Map();
    for (const image of detailImageRows || []) {
      if (!detailImagesByProduct.has(image.product_slug)) detailImagesByProduct.set(image.product_slug, []);
      detailImagesByProduct.get(image.product_slug).push({
        ...image,
        public_url: image.storage_path
          ? client.storage.from("product-images").getPublicUrl(image.storage_path).data.publicUrl
          : image.image_url,
      });
    }
    products = (productRows || []).map((product) => ({
      ...product,
      variants: variantsByProduct.get(product.slug) || [],
      detail_images: detailImagesByProduct.get(product.slug) || [],
    }));
    renderCatalog();
    renderCategories();
    renderHomepageSpotlights();
    renderAudienceProductReviews();
    window.RUQO_ADMIN_ANALYTICS?.rerender();
  }

  function canManage(roles) {
    return roles.some((role) => currentRoles.includes(role));
  }

  async function loadAdminData() {
    const tasks = [];
    if (canManage(["owner", "admin", "catalog_manager"])) tasks.push(loadCatalog());
    if (canManage(["owner", "admin", "order_manager"])) tasks.push(loadOrders());
    if (canManage(["owner", "admin", "order_manager"])) tasks.push(loadContactMessages());
    if (canManage(["owner", "admin", "marketing_manager"])) {
      tasks.push(loadPromotions(), loadBanners(), loadNewsletterSubscribers(), loadAudienceProductReviews());
    }
    if (canManage(["owner", "admin"])) {
      tasks.push(loadBrandSettings(), loadHomepageSpotlights());
      const supportContentLoad = window.RUQO_INIT_SUPPORT_CONTENT_EDITOR?.(client);
      if (supportContentLoad) tasks.push(supportContentLoad);
    }
    const analyticsLoad = window.RUQO_ADMIN_ANALYTICS?.init({
      client,
      getProducts: () => products,
      getOrders: () => orders,
      getProductImage: (product) => product?.external_image_url || defaultLightLogoUrl,
      getProductName: (product) => product?.name_translations?.en || product?.name_translations?.ar || product?.slug || "",
      localDemo: false,
    });
    if (analyticsLoad) tasks.push(analyticsLoad);
    const results = await Promise.allSettled(tasks);
    results.filter((result) => result.status === "rejected").forEach((result) => {
      showToast(`Could not load a section: ${result.reason?.message || "Unknown error"}`);
    });
  }

  async function loadHomepageSpotlights() {
    const { data, error } = await client
      .from("homepage_spotlight_items")
      .select("id, product_slug, sort_order, bottom_detail, sale_enabled, sale_price, sale_starts_at, sale_ends_at, is_active, products(slug, brand, name_translations, price, currency, sale_price, sale_starts_at, sale_ends_at, external_image_url)")
      .order("sort_order")
      .order("created_at");
    if (error) throw error;
    homepageSpotlights = data || [];
    renderHomepageSpotlights();
  }

  function renderHomepageSpotlights() {
    if (!homeSpotlightsBody) return;
    const rows = homepageSpotlights.map((item) => {
      const product = item.products || products.find((entry) => entry.slug === item.product_slug);
      const row = document.createElement("tr");
      const productCell = document.createElement("td");
      const productName = document.createElement("strong");
      productName.textContent = product?.name_translations?.en || item.product_slug;
      const slug = document.createElement("small");
      slug.textContent = `${product?.brand || ""} · ${item.product_slug}`;
      slug.style.display = "block";
      productCell.append(productName, slug);
      row.append(productCell);
      appendTextCell(row, formatPrice(product?.price, product?.currency));
      appendTextCell(row, item.sale_enabled ? `${formatPrice(item.sale_price, product?.currency)} offer` : "No discount");
      appendTextCell(row, item.sale_enabled ? `${formatDateTime(item.sale_starts_at)} – ${formatDateTime(item.sale_ends_at)}` : "—");
      appendTextCell(row, item.sort_order);
      const statusCell = document.createElement("td");
      const status = document.createElement("span");
      status.className = `admin-status ${item.is_active ? "is-published" : "is-draft"}`;
      status.textContent = item.is_active ? "Published" : "Paused";
      statusCell.append(status);
      row.append(statusCell);
      const actions = document.createElement("td");
      const edit = document.createElement("button");
      edit.type = "button";
      edit.className = "admin-row-action";
      edit.title = "Edit spotlight product";
      edit.setAttribute("aria-label", `Edit ${productName.textContent}`);
      edit.innerHTML = '<i data-lucide="pencil" aria-hidden="true"></i>';
      edit.addEventListener("click", () => openHomepageSpotlight(item.product_slug));
      const remove = document.createElement("button");
      remove.type = "button";
      remove.className = "admin-row-action is-danger";
      remove.title = "Remove from homepage spotlight";
      remove.setAttribute("aria-label", `Remove ${productName.textContent} from homepage spotlight`);
      remove.innerHTML = '<i data-lucide="trash-2" aria-hidden="true"></i>';
      remove.addEventListener("click", () => deleteHomepageSpotlight(item.product_slug));
      actions.append(edit, remove);
      row.append(actions);
      return row;
    });
    homeSpotlightsBody.replaceChildren(...rows);
    $("#home-spotlights-empty").hidden = homepageSpotlights.length > 0;
    window.lucide?.createIcons();
  }

  function enterLocalDemo() {
    localDemoMode = true;
    currentUser = { id: "local-demo", email: "admin@localhost" };
    currentRoles = ["owner", "admin", "catalog_manager", "order_manager", "marketing_manager"];
    categories = [
      { slug: "phones", name_translations: { en: "Phones" }, sort_order: 1, is_active: true },
      { slug: "laptops", name_translations: { en: "Laptops" }, sort_order: 2, is_active: true },
      { slug: "audio", name_translations: { en: "Audio" }, sort_order: 3, is_active: true },
      { slug: "wearables", name_translations: { en: "Wearables" }, sort_order: 4, is_active: true },
    ];
    products = [
      { slug: "macbook-pro", brand: "Apple", category_slug: "laptops", name_translations: { en: "MacBook Pro 14 M4" }, price: 5700, compare_at_price: 9999, badge: "popular", in_stock: true, is_active: true, is_featured: true, sort_order: 4, external_image_url: defaultLightLogoUrl, variants: [{ variant_key: "macbook-pro-storage-1tb", option_group: "storage", option_value: "1TB", sku: "MBP-1TB", price_adjustment: 0, stock_quantity: 3, is_active: true }] },
      { slug: "galaxy-s25", brand: "Samsung", category_slug: "phones", name_translations: { en: "Galaxy S25 Ultra" }, price: 4499, compare_at_price: null, badge: "new", in_stock: true, is_active: true, is_featured: false, sort_order: 3, external_image_url: defaultLightLogoUrl, variants: [] },
      { slug: "airpods-pro", brand: "Apple", category_slug: "audio", name_translations: { en: "AirPods Pro" }, price: 899, compare_at_price: null, badge: "sale", in_stock: true, is_active: false, is_featured: false, sort_order: 2, external_image_url: defaultLightLogoUrl, variants: [] },
      { slug: "apple-watch", brand: "Apple", category_slug: "wearables", name_translations: { en: "Apple Watch" }, price: 1299, compare_at_price: null, badge: null, in_stock: false, is_active: true, is_featured: false, sort_order: 1, external_image_url: defaultLightLogoUrl, variants: [] },
    ];
    orders = [
      {
        id: "local-order-1",
        order_number: "RUQ-20261116-6EBEFC",
        customer_name: "ESMAIL AL-KHADER",
        customer_email: "esmailsaber10@gmail.com",
        customer_phone: "+967773879358",
        status: "confirmed",
        payment_method: "cash_on_delivery",
        payment_status: "pending",
        currency: "SAR",
        subtotal: 5000,
        discount_total: 0,
        shipping_total: 0,
        total: 6399,
        shipping_address: { city: "Riyadh", street: "King Fahd Road, Al Olaya District", postal_code: "12214" },
        customer_note: "Please call 30 minutes before arrival.",
        created_at: new Date().toISOString(),
        order_items: [
          {
            product_slug: "macbook-pro",
            product_name_translations: { en: "MacBook Pro 14 M4", ar: "ماك بوك برو 14 M4" },
            variant_label_translations: { en: "512GB · Space Black", ar: "512GB · أسود فلكي" },
            sku: "WX-MACBOOK-PR",
            quantity: 1,
            unit_price: 5000,
            line_total: 5000,
          },
          {
            product_slug: "airpods-pro",
            product_name_translations: { en: "AirPods Pro 2", ar: "إيربودز برو 2" },
            variant_label_translations: { en: "USB-C MagSafe", ar: "USB-C MagSafe" },
            sku: "WX-AIRPODS-PR",
            quantity: 1,
            unit_price: 1399,
            line_total: 1399,
          },
        ],
      },
      {
        id: "local-order-2",
        order_number: "RUQ-20261114-92A4C1",
        customer_name: "سارة العتيبي",
        customer_email: "sara.otaibi@example.com",
        customer_phone: "+966559876543",
        status: "delivered",
        payment_method: "cash_on_delivery",
        payment_status: "paid",
        currency: "SAR",
        subtotal: 4499,
        discount_total: 0,
        shipping_total: 0,
        total: 4499,
        shipping_address: { city: "Jeddah", street: "Prince Sultan Street, Al Rawdah", postal_code: "23435" },
        customer_note: "",
        created_at: new Date(Date.now() - 2 * 86400000).toISOString(),
        order_items: [
          {
            product_slug: "galaxy-s25",
            product_name_translations: { en: "Galaxy S25 Ultra", ar: "جالكسي S25 ألترا" },
            variant_label_translations: { en: "512GB · Titanium Gray", ar: "512GB · رمادي تيتانيوم" },
            sku: "WX-GALAXY-S25",
            quantity: 1,
            unit_price: 4499,
            line_total: 4499,
          },
        ],
      },
    ];
    promotions = [{ id: "local-promo-1", name: "Demo weekend offer", title_translations: { en: "Weekend offer" }, coupon_code: "DEMO15", discount_type: "percentage", discount_value: 15, minimum_order: 500, starts_at: new Date().toISOString(), ends_at: new Date(Date.now() + 86400000).toISOString(), is_active: true }];
    banners = [{ id: "local-banner-1", name: "Demo campaign", placement: "home_promo", title_translations: { en: "Demo campaign" }, image_path: null, starts_at: null, ends_at: null, is_active: true }];
    contactMessages = [{ id: "local-message-1", customer_name: "Demo Customer", customer_email: "customer@example.com", message: "Sample support message for local preview.", language_code: "en", status: "new", created_at: new Date().toISOString() }];
    newsletterSubscribers = [{ email: "subscriber@example.com", is_active: true, subscribed_at: new Date().toISOString() }];
    audienceProductReviews = [
      { id: "local-review-1", product_slug: "macbook-pro", reviewer_name: "Ahmad S.", rating: 5, review_text: "Outstanding build quality and battery life.", photo_url: null, is_visible: true, created_at: new Date().toISOString() },
      { id: "local-review-2", product_slug: "galaxy-s25", reviewer_name: "Sara M.", rating: 4, review_text: "Fast performance and great camera zoom.", photo_url: null, is_visible: true, created_at: new Date(Date.now() - 3600000).toISOString() },
    ];
    brandSettings = {
      store_name: "WEEXEY",
      logo_path: null,
      support_email: "hello@example.com",
      support_phone: "+966500000000",
      free_shipping_threshold: 299,
      standard_shipping_fee: 25,
      brand_color: "#167c72",
    };
    homepageSpotlights = [
      { id: "local-spotlight-1", product_slug: "macbook-pro", sort_order: 1, bottom_detail: "feature", sale_enabled: true, sale_price: 4999, sale_starts_at: new Date(Date.now() - 60 * 60 * 1000).toISOString(), sale_ends_at: new Date(Date.now() + 6 * 60 * 60 * 1000).toISOString(), is_active: true },
      { id: "local-spotlight-2", product_slug: "galaxy-s25", sort_order: 2, bottom_detail: "rating", sale_enabled: false, sale_price: null, sale_starts_at: null, sale_ends_at: null, is_active: true },
    ];
    for (const field of ["store_name", "support_email", "support_phone", "free_shipping_threshold", "brand_color"]) {
      brandSettingsForm.elements[field].value = brandSettings[field];
    }
    brandSettingsForm.elements.delivery_fee.value = brandSettings.standard_shipping_fee;
    $("#brand-logo-preview").src = getDefaultBrandLogoUrl();
    renderHomepageSpotlights();
    loginScreen.hidden = true;
    adminApp.hidden = false;
    localDevNotice.hidden = false;
    $("#admin-user").textContent = "Local demo · read only";
    $(".connection-indicator").innerHTML = "<i></i> Local demo · no Supabase writes";
    setView("overview");
    renderCatalog();
    renderCategories();
    renderOrders();
    renderPromotions();
    renderBanners();
    renderContactMessages();
    renderNewsletterSubscribers();
    renderAudienceProductReviews();
    $$("#admin-app button, #admin-app input, #admin-app select, #admin-app textarea, dialog button, dialog input, dialog select, dialog textarea")
      .filter((element) => !element.matches("[data-admin-view], #admin-theme-toggle, #sign-out, #admin-menu-toggle, #admin-menu-close") && !element.closest('[data-admin-panel="analytics"], [data-admin-panel="hero"], [data-admin-panel="hello-page"], [data-admin-panel="orders"], [data-admin-panel="invoice-settings"], #order-detail-dialog'))
      .forEach((element) => { element.disabled = true; });
    window.RUQO_ADMIN_ANALYTICS?.init({
      client: null,
      getProducts: () => products,
      getOrders: () => orders,
      getProductImage: (product) => product?.external_image_url || defaultLightLogoUrl,
      getProductName: (product) => product?.name_translations?.en || product?.name_translations?.ar || product?.slug || "",
      localDemo: true,
    });
    window.RUQO_INIT_HELLO_PAGE_EDITOR?.(null);
    window.RUQO_INIT_HERO_EDITOR?.(null);
    window.lucide?.createIcons();
  }

  function bindLocalDevEvents() {
    localDevLoginNote.textContent = `Local development only · username: ${localDevCredentials.username} · password: ${localDevCredentials.password}`;
    localDevLoginNote.hidden = false;
    forgotPasswordButton.hidden = true;
    $$('[data-admin-view]').forEach((button) => {
      button.addEventListener("click", () => setView(button.dataset.adminView));
    });
    loginForm.addEventListener("submit", (event) => {
      event.preventDefault();
      showLoginError("");
      const username = String(loginForm.elements.email.value || "").trim().toLowerCase();
      const password = String(loginForm.elements.password.value || "");
      if (username !== localDevCredentials.username || password !== localDevCredentials.password) {
        showLoginError("Local preview sign-in failed. Check the local demo credentials.");
        return;
      }
      enterLocalDemo();
    });
    $("#sign-out").addEventListener("click", () => {
      localDemoMode = false;
      adminApp.hidden = true;
      localDevNotice.hidden = true;
      loginScreen.hidden = false;
      loginForm.reset();
    });
    $("#admin-theme-toggle").addEventListener("click", () => {
      const current = document.documentElement.dataset.theme === "dark" ? "dark" : "light";
      setTheme(current === "dark" ? "light" : "dark");
    });
    $("#orders-search")?.addEventListener("input", renderOrders);
    $("#orders-status-filter")?.addEventListener("change", renderOrders);
    $("#orders-clear-filters")?.addEventListener("click", () => {
      if ($("#orders-search")) $("#orders-search").value = "";
      if ($("#orders-status-filter")) $("#orders-status-filter").value = "all";
      renderOrders();
    });
    bindInvoiceEditor();
    $("#order-detail-print-en")?.addEventListener("click", () => {
      if (activeDetailOrder) issueOrderInvoiceFromAdmin(activeDetailOrder);
    });
  }

  function getBrandLogoUrl(logoPath) {
    return logoPath
      ? client.storage.from("store-assets").getPublicUrl(logoPath).data.publicUrl
      : getDefaultBrandLogoUrl();
  }

  function getDefaultBrandLogoUrl() {
    return document.documentElement.dataset.theme === "dark"
      ? defaultDarkLogoUrl
      : defaultLightLogoUrl;
  }

  function getAdminBrandLogoUrl(logoPath) {
    return document.documentElement.dataset.theme === "dark"
      ? getDefaultBrandLogoUrl()
      : getBrandLogoUrl(logoPath);
  }

  function updateProductCurrencyLabels() {
    const currencyCode = productForm.elements.currency.value || "SAR";
    $$('[data-product-currency]').forEach((node) => {
      node.textContent = currencyCode;
    });
    $$("[data-combination-price-label]").forEach((label) => {
      if (label.firstChild) label.firstChild.textContent = `Final price (${currencyCode})`;
    });
    updateHomepageShowcasePreview();
  }

  async function loadBrandSettings() {
    const { data, error } = await client
      .from("store_settings")
      .select("setting_value")
      .eq("setting_key", "storefront")
      .maybeSingle();
    if (error) throw error;
    brandSettings = data?.setting_value || {
      store_name: "WEEXEY",
      logo_path: null,
      support_email: "",
      support_phone: "",
      free_shipping_threshold: 299,
      standard_shipping_fee: 25,
      brand_color: "#167c72",
    };
    for (const field of ["store_name", "support_email", "support_phone", "free_shipping_threshold", "brand_color"]) {
      brandSettingsForm.elements[field].value = brandSettings[field] ?? "";
    }
    brandSettingsForm.elements.delivery_fee.value = brandSettings.standard_shipping_fee ?? 25;
    const logoUrl = getBrandLogoUrl(brandSettings.logo_path);
    $("#brand-logo-preview").src = logoUrl;
    window.RUQO_BRAND_LOGO_URL = brandSettings.logo_path ? logoUrl : null;
    const adminLogoUrl = getAdminBrandLogoUrl(brandSettings.logo_path);
    document.querySelectorAll("[data-admin-brand-logo]").forEach((image) => {
      image.src = adminLogoUrl;
      image.alt = brandSettings.store_name || "WEEXEY";
    });
    brandSettingsForm.dataset.resetLogo = "false";
    const savedFooter = brandSettings.footer || {};
    footerDraft = Object.fromEntries(languages.map((language) => [
      language,
      {
        ...(defaultFooterTexts[language] || {}),
        ...(savedFooter.translations?.[language] || {}),
      },
    ]));
    footerSectionsDraft = initializeFooterSections(savedFooter);
    footerContactDraft = {};
    initializeAboutEditor(brandSettings.about || {});
    renderFooterSettings();
  }

  function initializeAboutEditor(savedAbout) {
    const defaultAbout = {
      en: { title: "Technology, chosen with care.", intro: "WEEXEY brings considered technology and thoughtful service together, so every device feels like the right choice.", storyTitle: "Clearer choices. A store you can trust.", story: "We built WEEXEY around a simple belief: buying technology should feel clear, considered, and dependable.", mission: "Make choosing the right technology easier through a clear experience and dependable service.", vision: "Make every step of your relationship with technology feel simpler and more reassuring.", values: ["Curated, useful technology", "Clear service from checkout to delivery", "Support that stays with you"] },
      ar: { title: "تقنية مختارة بعناية.", intro: "يجمع WEEXEY بين التقنية المدروسة والخدمة الموثوقة لتجد الجهاز الأنسب لك.", storyTitle: "اختيارات أوضح. متجر يمكنك الوثوق به.", story: "أسسنا WEEXEY على قناعة بسيطة: شراء التقنية يجب أن يكون واضحًا ومدروسًا ويمكن الاعتماد عليه.", mission: "أن نجعل اختيار التقنية المناسبة أسهل، بتجربة واضحة وخدمة يمكنك الاعتماد عليها.", vision: "أن تكون كل خطوة في رحلتك مع التقنية أكثر بساطة واطمئنانًا.", values: ["تقنيات عملية مختارة بعناية", "خدمة واضحة من الطلب حتى التوصيل", "دعم يستمر معك"] },
      fr: { title: "La technologie, choisie avec soin.", intro: "WEEXEY réunit technologie réfléchie et service attentif pour que chaque appareil soit le bon choix.", storyTitle: "Des choix clairs. Une boutique de confiance.", story: "Nous avons créé WEEXEY avec une conviction simple : acheter de la technologie doit être clair, réfléchi et fiable.", mission: "Faciliter le choix de la bonne technologie grâce à une expérience claire et un service fiable.", vision: "Rendre chaque étape de votre relation avec la technologie plus simple et rassurante.", values: ["Technologie utile et soigneusement sélectionnée", "Un service clair de la commande à la livraison", "Une assistance toujours à vos côtés"] },
      es: { title: "Tecnología elegida con cuidado.", intro: "WEEXEY une tecnología bien pensada y un servicio atento para ayudarte a elegir el dispositivo adecuado.", storyTitle: "Elecciones más claras. Una tienda de confianza.", story: "Creamos WEEXEY con una idea sencilla: comprar tecnología debe ser fácil, consciente y fiable.", mission: "Facilitar la elección de tecnología adecuada con una experiencia clara y un servicio fiable.", vision: "Hacer que cada paso de tu relación con la tecnología sea más sencillo y tranquilo.", values: ["Tecnología útil y cuidadosamente seleccionada", "Servicio claro desde el pedido hasta la entrega", "Asistencia que sigue contigo"] },
      zh: { title: "用心甄选科技。", intro: "WEEXEY 将精心挑选的科技产品与贴心服务结合，助你找到合适的设备。", storyTitle: "更清晰的选择。值得信赖的商店。", story: "WEEXEY 源于一个简单信念：购买科技产品应当清晰、周到且可靠。", mission: "通过清晰的体验和可靠的服务，让选择合适科技产品更加容易。", vision: "让您与科技产品的每一步体验都更简单、更安心。", values: ["精心挑选的实用科技", "从下单到配送，服务清晰可靠", "始终陪伴你的支持服务"] },
    };
    aboutDraft = Object.fromEntries(languages.map((language) => [
      language,
      {
        ...defaultAbout[language],
        ...(savedAbout.translations?.[language] || {}),
        values: [
          ...(savedAbout.translations?.[language]?.values || defaultAbout[language].values),
        ],
      },
    ]));
    renderAboutEditor();
  }

  function renderAboutEditor() {
    const values = aboutDraft[aboutLanguage] || aboutDraft.en;
    $("#about-us-title").value = values.title || "";
    $("#about-us-intro").value = values.intro || "";
    $("#about-us-story-title").value = values.storyTitle || "";
    $("#about-us-story").value = values.story || "";
    $("#about-us-mission").value = values.mission || "";
    $("#about-us-vision").value = values.vision || "";
    $("#about-us-value-1").value = values.values?.[0] || "";
    $("#about-us-value-2").value = values.values?.[1] || "";
    $("#about-us-value-3").value = values.values?.[2] || "";
  }

  function captureAboutEditor() {
    const values = aboutDraft[aboutLanguage] || (aboutDraft[aboutLanguage] = {});
    values.title = $("#about-us-title").value.trim();
    values.intro = $("#about-us-intro").value.trim();
    values.storyTitle = $("#about-us-story-title").value.trim();
    values.story = $("#about-us-story").value.trim();
    values.mission = $("#about-us-mission").value.trim();
    values.vision = $("#about-us-vision").value.trim();
    values.values = [
      $("#about-us-value-1").value.trim(),
      $("#about-us-value-2").value.trim(),
      $("#about-us-value-3").value.trim(),
    ];
  }

  aboutUsLanguageSelect?.addEventListener("change", () => {
    captureAboutEditor();
    aboutLanguage = aboutUsLanguageSelect.value;
    renderAboutEditor();
  });

  aboutUsForm?.addEventListener("submit", async (event) => {
    event.preventDefault();
    captureAboutEditor();
    const submit = aboutUsForm.querySelector('[type="submit"]');
    const feedback = $("#about-us-feedback");
    submit.disabled = true;
    submit.textContent = "Saving…";
    feedback.hidden = true;
    try {
      const settings = {
        ...brandSettings,
        about: {
          ...(brandSettings.about || {}),
          translations: aboutDraft,
        },
      };
      const { error } = await client.from("store_settings").upsert({
        setting_key: "storefront",
        setting_value: settings,
        description: "Public storefront identity, about page content, and appearance settings",
        is_public: true,
        updated_by: currentUser.id,
      }, { onConflict: "setting_key" });
      if (error) throw error;
      brandSettings = settings;
      window.RUQO_STORE_SETTINGS = settings;
      window.dispatchEvent(new CustomEvent("ruqo:store-settings-updated", { detail: settings }));
      feedback.textContent = "About us content saved.";
      feedback.className = "admin-feedback is-success";
      feedback.hidden = false;
      showToast("About us content saved.");
    } catch (error) {
      feedback.textContent = error.message || "Could not save About us content.";
      feedback.className = "admin-feedback";
      feedback.hidden = false;
    } finally {
      submit.disabled = false;
      submit.textContent = "Save About us content";
    }
  });

  function initializeFooterSections(savedFooter) {
    const savedSections = Array.isArray(savedFooter.sections) ? savedFooter.sections : null;
    const sections = savedSections || defaultFooterSections;
    return sections.map((savedSection) => {
      const base = defaultFooterSections.find((section) => section.id === savedSection.id);
      const titleKey = savedSection.titleKey || base?.titleKey || "";
      const titles = { ...(base?.titles || {}), ...(savedSection.titles || {}) };
      for (const language of languages) {
        const legacyTitle = savedFooter.translations?.[language]?.[titleKey];
        if (legacyTitle && !savedSection.titles?.[language]) titles[language] = legacyTitle;
      }
      const sourceLinks = Array.isArray(savedSection.links) ? savedSection.links : (base?.links || []);
      const links = sourceLinks.map((savedLink) => {
        const defaultLink = base?.links.find((link) => link.id === savedLink.id);
        const labelKey = savedLink.labelKey || defaultLink?.labelKey || "";
        const labels = { ...(defaultLink?.labels || {}), ...(savedLink.labels || {}) };
        for (const language of languages) {
          const legacyLabel = savedFooter.translations?.[language]?.[labelKey];
          if (legacyLabel && !savedLink.labels?.[language]) labels[language] = legacyLabel;
        }
        return {
          id: String(savedLink.id || `link-${Math.random().toString(36).slice(2, 9)}`),
          labelKey,
          labels,
          href: savedLink.href ?? savedFooter.links?.[savedLink.id] ?? defaultLink?.href ?? "",
          kind: savedLink.kind || defaultLink?.kind || "link",
        };
      });
      for (const link of links) {
        const legacyDestination = savedFooter.links?.[link.id];
        if (legacyDestination) link.href = legacyDestination;
      }
      return {
        id: String(savedSection.id || `section-${Math.random().toString(36).slice(2, 9)}`),
        type: savedSection.type || base?.type || "links",
        titleKey,
        titles,
        links,
      };
    });
  }

  function renderFooterSettings() {
    const localeValues = footerDraft[footerLanguage] || {};
    const contactIndex = footerSectionsDraft.findIndex((section) => section.type === "contact");
    const createTextField = ({ key, label, multiline }) => {
      const field = document.createElement(multiline ? "textarea" : "input");
      field.dataset.footerField = key;
      field.maxLength = multiline ? 500 : 120;
      if (multiline) field.rows = 3;
      field.value = localeValues[key] || "";
      field.placeholder = "Built-in translation";
      const wrapper = document.createElement("label");
      wrapper.textContent = label;
      wrapper.append(field);
      return wrapper;
    };
    const textFields = footerTextFields
      .filter(({ key }) => key !== "footer.location" || contactIndex === -1)
      .map(createTextField);
    footerTextFieldsContainer.replaceChildren(...textFields);
    const sectionCards = footerSectionsDraft.map((section, sectionIndex) => {
      const card = document.createElement("section");
      card.className = "footer-section-card";
      card.draggable = true;
      card.dataset.footerSectionCard = "";
      card.dataset.sectionIndex = String(sectionIndex);

      const heading = document.createElement("div");
      heading.className = "footer-section-card-heading";
      const titleLabel = document.createElement("label");
      titleLabel.textContent = "Section heading";
      const titleField = document.createElement("input");
      titleField.type = "text";
      titleField.maxLength = 120;
      titleField.value = section.titles?.[footerLanguage] || "";
      titleField.dataset.footerSectionTitle = String(sectionIndex);
      titleLabel.append(titleField);
      heading.append(titleLabel);

      const actions = document.createElement("div");
      actions.className = "footer-editor-actions";
      actions.append(
        createFooterAction("Move up", "move-section-up", sectionIndex, sectionIndex === 0),
        createFooterAction("Move down", "move-section-down", sectionIndex, sectionIndex === footerSectionsDraft.length - 1),
        createFooterAction("Delete section", "delete-section", sectionIndex),
      );
      heading.append(actions);
      card.append(heading);

      if (section.type === "contact") {
        const note = document.createElement("p");
        note.className = "footer-editor-note";
        note.textContent = sectionIndex === contactIndex
          ? "Phone and email are shared across the store and all languages. Store location uses the selected editing language."
          : "Contact details are shared with the first contact section.";
        card.append(note);
        if (sectionIndex === contactIndex) {
          const fields = document.createElement("div");
          fields.className = "admin-form-grid";
          for (const { key, label, type, maxLength } of footerContactFields) {
            const wrapper = document.createElement("label");
            wrapper.textContent = label;
            const field = document.createElement("input");
            field.type = type;
            field.dir = "ltr";
            field.maxLength = maxLength;
            field.dataset.footerContactField = key;
            field.defaultValue = brandSettings[key] ?? "";
            field.value = footerContactDraft[key] ?? field.defaultValue;
            wrapper.append(field);
            fields.append(wrapper);
          }
          fields.append(createTextField(footerTextFields.find(({ key }) => key === "footer.location")));
          card.append(fields);
        }
      } else {
        const linkRows = section.links.map((link, linkIndex) => {
          const row = document.createElement("div");
          row.className = "footer-link-editor-row";
          row.draggable = true;
          row.dataset.footerLinkRow = "";
          row.dataset.sectionIndex = String(sectionIndex);
          row.dataset.linkIndex = String(linkIndex);

          const label = document.createElement("label");
          label.textContent = "Link label";
          const labelField = document.createElement("input");
          labelField.type = "text";
          labelField.maxLength = 120;
          labelField.value = link.labels?.[footerLanguage] || "";
          labelField.dataset.footerLinkLabel = "";
          labelField.dataset.sectionIndex = String(sectionIndex);
          labelField.dataset.linkIndex = String(linkIndex);
          label.append(labelField);

          const destination = document.createElement("label");
          destination.textContent = "Destination";
          const destinationField = document.createElement("input");
          destinationField.type = "text";
          destinationField.maxLength = 500;
          destinationField.placeholder = "/support.html#payment or https://example.com";
          destinationField.value = link.href || "";
          destinationField.dataset.footerLinkHref = "";
          destinationField.dataset.sectionIndex = String(sectionIndex);
          destinationField.dataset.linkIndex = String(linkIndex);
          destination.append(destinationField);

          const rowActions = document.createElement("div");
          rowActions.className = "footer-editor-actions";
          rowActions.append(
            createFooterAction("Move up", "move-link-up", sectionIndex, linkIndex === 0, linkIndex),
            createFooterAction("Move down", "move-link-down", sectionIndex, linkIndex === section.links.length - 1, linkIndex),
            createFooterAction("Delete link", "delete-link", sectionIndex, false, linkIndex),
          );
          row.append(label, destination, rowActions);
          return row;
        });
        const addLink = createFooterAction("Add link", "add-link", sectionIndex);
        addLink.classList.add("footer-add-link");
        card.append(...linkRows, addLink);
      }
      return card;
    });
    footerSectionsContainer.replaceChildren(...sectionCards);
    window.lucide?.createIcons();
  }

  function createFooterAction(label, action, sectionIndex, disabled = false, linkIndex = null) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "admin-secondary-button";
    button.dataset.footerAction = action;
    button.dataset.sectionIndex = String(sectionIndex);
    if (linkIndex !== null) button.dataset.linkIndex = String(linkIndex);
    button.disabled = disabled;
    button.textContent = label;
    return button;
  }

  function captureFooterSettings() {
    const localeValues = footerDraft[footerLanguage] || {};
    footerSettingsForm.querySelectorAll("[data-footer-field]").forEach((field) => {
      localeValues[field.dataset.footerField] = field.value;
    });
    footerDraft[footerLanguage] = localeValues;
    footerSectionsContainer.querySelectorAll("[data-footer-contact-field]").forEach((field) => {
      const key = field.dataset.footerContactField;
      const value = field.value.trim();
      if (value === field.defaultValue.trim()) delete footerContactDraft[key];
      else footerContactDraft[key] = value;
    });
    footerSectionsContainer.querySelectorAll("[data-footer-section-title]").forEach((field) => {
      const section = footerSectionsDraft[Number(field.dataset.footerSectionTitle)];
      if (section) section.titles[footerLanguage] = field.value.trim();
    });
    footerSectionsContainer.querySelectorAll("[data-footer-link-label]").forEach((field) => {
      const section = footerSectionsDraft[Number(field.dataset.sectionIndex)];
      const link = section?.links[Number(field.dataset.linkIndex)];
      if (link) link.labels[footerLanguage] = field.value.trim();
    });
    footerSectionsContainer.querySelectorAll("[data-footer-link-href]").forEach((field) => {
      const section = footerSectionsDraft[Number(field.dataset.sectionIndex)];
      const link = section?.links[Number(field.dataset.linkIndex)];
      if (link) link.href = field.value.trim();
    });
  }

  function isValidFooterHref(value) {
    if (value.startsWith("//")) return false;
    if (!/^[a-z][a-z\d+.-]*:/i.test(value)) return true;
    try {
      const url = new URL(value);
      return ["https:", "mailto:", "tel:"].includes(url.protocol)
        && !url.username && !url.password;
    } catch {
      return false;
    }
  }

  async function saveFooterSettings(event) {
    event.preventDefault();
    footerSettingsError.hidden = true;
    captureFooterSettings();
    const contactChanges = footerSectionsDraft.some((section) => section.type === "contact") ? { ...footerContactDraft } : {};
    if (contactChanges.support_phone && !/^\+?[\d\s().-]*\d[\d\s().-]*$/.test(contactChanges.support_phone)) {
      footerSettingsError.textContent = "Enter a valid support phone number, including the country code if needed.";
      footerSettingsError.hidden = false;
      return;
    }
    for (const section of footerSectionsDraft) {
      if (!String(section.titles?.[footerLanguage] || section.titles?.en || section.titles?.ar || "").trim()) {
        footerSettingsError.textContent = "Enter a heading for every footer section.";
        footerSettingsError.hidden = false;
        return;
      }
      for (const link of section.links) {
        const label = link.labels?.[footerLanguage] || link.labels?.en || "footer link";
        const value = String(link.href || "").trim();
        if (!(link.labels?.[footerLanguage] || link.labels?.en || link.labels?.ar || "").trim()) {
          footerSettingsError.textContent = "Enter a label for every footer link.";
          footerSettingsError.hidden = false;
          return;
        }
        if (!value || !isValidFooterHref(value)) {
          footerSettingsError.textContent = `Enter a valid destination for ${label}.`;
          footerSettingsError.hidden = false;
          return;
        }
      }
    }

    const submit = footerSettingsForm.querySelector('[type="submit"]');
    submit.disabled = true;
    submit.textContent = "Saving…";
    try {
      const translationsByLanguage = Object.fromEntries(languages.map((language) => [
        language,
        { ...(brandSettings.footer?.translations?.[language] || {}) },
      ]));
      for (const language of languages) {
        const values = translationsByLanguage[language];
        for (const { key } of footerTextFields) {
          const value = String(footerDraft[language]?.[key] || "").trim();
          if (value) values[key] = value;
          else delete values[key];
        }
      }
      const links = {};
      for (const section of footerSectionsDraft) {
        for (const link of section.links) {
          if (footerLinkFields.some(({ key }) => key === link.id)) links[link.id] = link.href;
        }
      }
      const footer = {
        ...brandSettings.footer,
        translations: translationsByLanguage,
        links,
        sections: footerSectionsDraft,
      };
      const settings = { ...brandSettings, ...contactChanges, footer };
      const { error } = await client.from("store_settings").upsert({
        setting_key: "storefront",
        setting_value: settings,
        description: "Public storefront identity, contact, delivery, appearance, and footer settings",
        is_public: true,
        updated_by: currentUser.id,
      }, { onConflict: "setting_key" });
      if (error) throw error;

      captureFooterSettings();
      brandSettings = settings;
      for (const { key } of footerContactFields) {
        if (!Object.hasOwn(contactChanges, key)) continue;
        if (footerContactDraft[key] === contactChanges[key]) delete footerContactDraft[key];
        brandSettingsForm.elements[key].value = settings[key];
      }
      renderFooterSettings();
      window.RUQO_STORE_SETTINGS = settings;
      window.dispatchEvent(new CustomEvent("ruqo:store-settings-updated", { detail: settings }));
      showToast("Footer content saved.");
    } catch (error) {
      footerSettingsError.textContent = error.message || "Could not save footer content.";
      footerSettingsError.hidden = false;
    } finally {
      submit.disabled = false;
      submit.textContent = "Save footer content";
    }
  }

  function populateHomepageSpotlightOptions(selectedSlug = "") {
    const select = homepageShowcaseForm.elements.product_slug;
    const options = [new Option("Choose a published product", "")];
    const existingSlugs = new Set(homepageSpotlights.map((item) => item.product_slug));
    for (const product of products.filter((item) => item.is_active)) {
      if (existingSlugs.has(product.slug) && product.slug !== selectedSlug) continue;
      options.push(new Option(`${translateName(product)} · ${product.slug}`, product.slug));
    }
    select.replaceChildren(...options);
    select.value = selectedSlug;
    updateHomepageShowcasePreview();
  }

  function openNewHomepageSpotlight() {
    editingSpotlightSlug = null;
    homepageShowcaseForm.reset();
    homepageShowcaseForm.elements.sort_order.value = String(homepageSpotlights.length + 1);
    homepageShowcaseForm.elements.is_active.checked = true;
    homepageShowcaseForm.elements.is_active.checked = true;
    populateHomepageSpotlightOptions();
    $("#home-showcase-dialog-title").textContent = "Add product to spotlight";
    $("#delete-home-showcase-item").hidden = true;
    homepageShowcaseError.hidden = true;
    homepageShowcaseDialog.showModal();
  }

  function openHomepageSpotlight(productSlug) {
    const item = homepageSpotlights.find((entry) => entry.product_slug === productSlug);
    if (!item) return;
    editingSpotlightSlug = productSlug;
    homepageShowcaseForm.reset();
    homepageShowcaseForm.elements.sort_order.value = item.sort_order;
    homepageShowcaseForm.elements.bottom_detail.value = item.bottom_detail || "description";
    homepageShowcaseForm.elements.is_active.checked = item.is_active;
    homepageShowcaseForm.elements.sale_enabled.checked = item.sale_enabled;
    homepageShowcaseForm.elements.sale_price.value = item.sale_price ?? "";
    homepageShowcaseForm.elements.sale_starts_at.value = toLocalDateTime(item.sale_starts_at);
    homepageShowcaseForm.elements.sale_ends_at.value = toLocalDateTime(item.sale_ends_at);
    homepageShowcaseForm.elements.is_active.checked = item.is_active;
    populateHomepageSpotlightOptions(productSlug);
    $("#home-showcase-dialog-title").textContent = "Edit spotlight product";
    $("#delete-home-showcase-item").hidden = false;
    homepageShowcaseError.hidden = true;
    homepageShowcaseDialog.showModal();
  }

  function updateHomepageShowcasePreview() {
    const saleEnabled = homepageShowcaseForm.elements.sale_enabled.checked;
    $$(".showcase-sale-field").forEach((field) => field.classList.toggle("is-hidden", !saleEnabled));
    const product = products.find((item) => item.slug === homepageShowcaseForm.elements.product_slug.value);
    const currencyCode = product?.currency || "SAR";
    $("[data-showcase-currency]").textContent = currencyCode;
    const preview = $("#home-showcase-preview");
    preview.src = product?.external_image_url || defaultLightLogoUrl;
    const details = $("#home-showcase-price-preview");
    if (!product) {
      details.textContent = "Choose a product to preview its current price.";
      return;
    }
    const salePrice = Number(homepageShowcaseForm.elements.sale_price.value);
    details.textContent = saleEnabled && Number.isFinite(salePrice) && salePrice >= 0
      ? `${translateName(product)} · ${formatPrice(product.price, currencyCode)} → ${formatPrice(salePrice, currencyCode)}`
      : `${translateName(product)} · ${formatPrice(product.price, currencyCode)}`;
  }

  async function saveBrandSettings(event) {
    event.preventDefault();
    brandSettingsError.hidden = true;
    const formData = new FormData(brandSettingsForm);
    const imageFile = formData.get("logo_file");
    if (imageFile instanceof File && imageFile.size > 10 * 1024 * 1024) {
      brandSettingsError.textContent = "Logo must be 10 MB or smaller.";
      brandSettingsError.hidden = false;
      return;
    }
    if (imageFile instanceof File && imageFile.size > 0 && !/^image\/(jpeg|png|webp)$/.test(imageFile.type)) {
      brandSettingsError.textContent = "Choose a PNG, JPEG, or WebP logo.";
      brandSettingsError.hidden = false;
      return;
    }
    const threshold = Number(formData.get("free_shipping_threshold"));
    const deliveryFee = Number(formData.get("delivery_fee"));
    if (!Number.isFinite(threshold) || threshold < 0 || !Number.isFinite(deliveryFee) || deliveryFee < 0) {
      brandSettingsError.textContent = "Enter valid non-negative delivery amounts.";
      brandSettingsError.hidden = false;
      return;
    }

    const submit = brandSettingsForm.querySelector('[type="submit"]');
    submit.disabled = true;
    submit.textContent = "Saving…";
    let uploadedPath = null;
    const previousLogoPath = brandSettings.logo_path || null;
    try {
      let logoPath = brandSettingsForm.dataset.resetLogo === "true" ? null : previousLogoPath;
      if (imageFile instanceof File && imageFile.size > 0) {
        const safeName = imageFile.name.toLowerCase().replace(/[^a-z0-9.-]+/g, "-");
        uploadedPath = `logos/${currentUser.id}/${Date.now()}-${safeName}`;
        const { error: uploadError } = await client.storage
          .from("store-assets")
          .upload(uploadedPath, imageFile, { cacheControl: "3600", upsert: false, contentType: imageFile.type });
        if (uploadError) throw uploadError;
        logoPath = uploadedPath;
      }

      const settings = {
        ...brandSettings,
        store_name: String(formData.get("store_name") || "").trim(),
        logo_path: logoPath,
        support_email: String(formData.get("support_email") || "").trim(),
        support_phone: String(formData.get("support_phone") || "").trim(),
        free_shipping_threshold: threshold,
        standard_shipping_fee: deliveryFee,
        brand_color: String(formData.get("brand_color") || "#167c72"),
      };
      if (!settings.store_name) throw new Error("Enter a store name.");
      const { error } = await client.from("store_settings").upsert({
        setting_key: "storefront",
        setting_value: settings,
        description: "Public storefront identity, contact, delivery, appearance, and footer settings",
        is_public: true,
        updated_by: currentUser.id,
      }, { onConflict: "setting_key" });
      if (error) throw error;

      captureFooterSettings();
      brandSettings = settings;
      renderFooterSettings();
      const logoUrl = getBrandLogoUrl(settings.logo_path);
      const adminLogoUrl = getAdminBrandLogoUrl(settings.logo_path);
      window.RUQO_STORE_SETTINGS = settings;
      window.RUQO_BRAND_LOGO_URL = settings.logo_path ? logoUrl : null;
      $("#brand-logo-preview").src = logoUrl;
      document.querySelectorAll("[data-admin-brand-logo]").forEach((image) => {
        image.src = adminLogoUrl;
        image.alt = settings.store_name;
      });
      document.documentElement.style.setProperty("--primary", settings.brand_color);
      document.documentElement.style.setProperty("--primary-deep", `color-mix(in srgb, ${settings.brand_color} 72%, #101918)`);
      window.dispatchEvent(new CustomEvent("ruqo:store-settings-updated", { detail: settings }));
      if (previousLogoPath && previousLogoPath !== settings.logo_path) {
        await client.storage.from("store-assets").remove([previousLogoPath]);
      }
      brandSettingsForm.dataset.resetLogo = "false";
      brandSettingsForm.elements.logo_file.value = "";
      showToast("Store settings saved.");
    } catch (error) {
      if (uploadedPath) await client.storage.from("store-assets").remove([uploadedPath]);
      brandSettingsError.textContent = error.message || "Could not save store settings.";
      brandSettingsError.hidden = false;
    } finally {
      submit.disabled = false;
      submit.textContent = "Save store settings";
    }
  }

  async function saveHomepageShowcase(event) {
    event.preventDefault();
    homepageShowcaseError.hidden = true;
    const formData = new FormData(homepageShowcaseForm);
    const productSlug = String(formData.get("product_slug") || "").trim();
    const saleEnabled = formData.get("sale_enabled") === "on";
    const selectedProduct = products.find((product) => product.slug === productSlug);
    const salePriceValue = String(formData.get("sale_price") || "").trim();
    const salePrice = salePriceValue ? Number(salePriceValue) : null;
    const startsAt = fromLocalDateTime(String(formData.get("sale_starts_at") || ""));
    const endsAt = fromLocalDateTime(String(formData.get("sale_ends_at") || ""));
    if (!productSlug || !selectedProduct) {
      homepageShowcaseError.textContent = "Choose a published product.";
      homepageShowcaseError.hidden = false;
      return;
    }
    if (saleEnabled) {
      if (!productSlug || !selectedProduct || salePrice === null || !Number.isFinite(salePrice) || salePrice < 0 || salePrice >= Number(selectedProduct.price)) {
        homepageShowcaseError.textContent = "The offer price must be lower than the selected product's regular price.";
        homepageShowcaseError.hidden = false;
        return;
      }
      if (!endsAt || new Date(endsAt) <= new Date(startsAt || Date.now())) {
        homepageShowcaseError.textContent = "Choose an offer end time later than its start time.";
        homepageShowcaseError.hidden = false;
        return;
      }
    }

    const submit = homepageShowcaseForm.querySelector('[type="submit"]');
    submit.disabled = true;
    submit.textContent = "Saving…";
    try {
      const { error } = await client.rpc("save_homepage_spotlight_item", {
        p_product_slug: productSlug,
        p_sort_order: Number(formData.get("sort_order")) || 0,
        p_bottom_detail: String(formData.get("bottom_detail") || "description"),
        p_sale_enabled: saleEnabled,
        p_sale_price: saleEnabled ? salePrice : null,
        p_sale_starts_at: saleEnabled ? startsAt : null,
        p_sale_ends_at: saleEnabled ? endsAt : null,
        p_is_active: formData.get("is_active") === "on",
      });
      if (error) throw error;
      await loadCatalog();
      await loadHomepageSpotlights();
      homepageShowcaseDialog.close();
      editingSpotlightSlug = null;
      showToast("Homepage spotlight product saved.");
    } catch (error) {
      homepageShowcaseError.textContent = error.message || "Could not save the homepage spotlight.";
      homepageShowcaseError.hidden = false;
    } finally {
      submit.disabled = false;
      submit.textContent = "Save spotlight product";
      updateHomepageShowcasePreview();
    }
  }

  async function deleteHomepageSpotlight(productSlug = editingSpotlightSlug) {
    if (!productSlug || !window.confirm("Remove this product from the homepage spotlight?")) return;
    const { error } = await client.rpc("delete_homepage_spotlight_item", { p_product_slug: productSlug });
    if (error) {
      homepageShowcaseError.textContent = error.message || "Could not remove this spotlight product.";
      homepageShowcaseError.hidden = false;
      return;
    }
    if (homepageShowcaseDialog.open) homepageShowcaseDialog.close();
    editingSpotlightSlug = null;
    await loadCatalog();
    await loadHomepageSpotlights();
    showToast("Product removed from homepage spotlight.");
  }

  function appendTextCell(row, value) {
    const cell = document.createElement("td");
    cell.textContent = value || "—";
    row.append(cell);
    return cell;
  }

  function formatDateTime(value) {
    if (!value) return "No schedule";
    return new Intl.DateTimeFormat("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(value));
  }

  async function loadOrders() {
    let { data, error } = await client
      .from("orders")
      .select("id, order_number, customer_name, customer_email, customer_phone, status, payment_method, payment_status, currency, subtotal, discount_total, shipping_total, total, shipping_address, customer_note, created_at, order_items(product_slug, product_name_translations, variant_label_translations, sku, quantity, unit_price, line_total)")
      .order("created_at", { ascending: false })
      .limit(100);
    if (error) {
      const fallback = await client
        .from("orders")
        .select("id, order_number, customer_name, customer_email, customer_phone, status, payment_method, payment_status, currency, total, created_at")
        .order("created_at", { ascending: false })
        .limit(100);
      if (fallback.error) throw fallback.error;
      data = fallback.data;
    }
    orders = data || [];
    renderOrders();
  }

  async function loadContactMessages() {
    const { data, error } = await client
      .from("contact_messages")
      .select("id, customer_name, customer_email, message, language_code, status, created_at")
      .order("created_at", { ascending: false })
      .limit(100);
    if (error) throw error;
    contactMessages = data || [];
    renderContactMessages();
  }

  function renderContactMessages() {
    const counts = { new: 0, read: 0, resolved: 0 };
    contactMessages.forEach((message) => {
      if (["new", "read", "resolved"].includes(message.status)) counts[message.status] += 1;
    });
    $("#messages-count-new").textContent = String(counts.new);
    $("#messages-count-read").textContent = String(counts.read);
    $("#messages-count-resolved").textContent = String(counts.resolved);

    const query = $("#messages-search").value.trim().toLowerCase();
    const statusFilter = $("#messages-status-filter").value;
    const fromValue = $("#messages-date-from").value;
    const toValue = $("#messages-date-to").value;
    const fromDate = fromValue ? new Date(`${fromValue}T00:00:00`) : null;
    const toDate = toValue ? new Date(`${toValue}T23:59:59.999`) : null;
    const invalidRange = fromDate && toDate && fromDate > toDate;
    $("#messages-filter-feedback").hidden = !invalidRange;
    $("#messages-filter-feedback").textContent = invalidRange ? "The start date must be on or before the end date." : "";

    const filteredMessages = invalidRange ? [] : contactMessages.filter((message) => {
      if (statusFilter !== "all" && message.status !== statusFilter) return false;
      const receivedAt = new Date(message.created_at);
      if (fromDate && receivedAt < fromDate) return false;
      if (toDate && receivedAt > toDate) return false;
      if (!query) return true;
      return [message.customer_name, message.customer_email, message.message]
        .some((value) => String(value || "").toLowerCase().includes(query));
    });
    const rows = filteredMessages.map((message) => {
      const row = document.createElement("tr");
      appendTextCell(row, formatDateTime(message.created_at));
      const customerCell = document.createElement("td");
      const name = document.createElement("strong");
      name.textContent = message.customer_name || "—";
      const email = document.createElement("a");
      email.textContent = message.customer_email || "—";
      if (message.customer_email) email.href = `mailto:${message.customer_email}`;
      email.style.display = "block";
      customerCell.append(name, email);
      row.append(customerCell);
      const body = document.createElement("td");
      const preview = String(message.message || "").replace(/\s+/g, " ").trim();
      body.textContent = preview.length > 120 ? `${preview.slice(0, 120)}…` : preview || "—";
      body.dir = message.language_code === "ar" ? "rtl" : "auto";
      body.className = "messages-preview";
      row.append(body);
      const statusCell = document.createElement("td");
      const status = document.createElement("select");
      status.setAttribute("aria-label", `Status for message from ${message.customer_name || message.customer_email || "customer"}`);
      for (const value of ["new", "read", "resolved"]) {
        const option = document.createElement("option");
        option.value = value;
        option.textContent = value[0].toUpperCase() + value.slice(1);
        option.selected = message.status === value;
        status.append(option);
      }
      status.addEventListener("change", () => updateContactMessageStatus(message, status.value, status));
      statusCell.append(status);
      row.append(statusCell);
      const detailsCell = document.createElement("td");
      const detailsButton = document.createElement("button");
      detailsButton.className = "admin-secondary-button messages-details-button";
      detailsButton.type = "button";
      detailsButton.textContent = "View details";
      detailsButton.setAttribute("aria-label", `View message from ${message.customer_name || message.customer_email || "customer"}`);
      detailsButton.addEventListener("click", () => openContactMessageDetails(message));
      detailsCell.append(detailsButton);
      row.append(detailsCell);
      return row;
    });
    $("#messages-body").replaceChildren(...rows);
    $("#messages-results-count").textContent = `Showing ${filteredMessages.length} of ${contactMessages.length} messages`;
    $("#messages-empty").hidden = contactMessages.length > 0;
    $("#messages-no-results").hidden = contactMessages.length === 0 || filteredMessages.length > 0;
  }

  function openContactMessageDetails(message) {
    const dialog = $("#message-detail-dialog");
    dialog.dataset.messageId = String(message.id);
    const email = message.customer_email || "";
    $("#message-detail-title").textContent = message.customer_name || "Message details";
    $("#message-detail-customer").textContent = message.customer_name || "—";
    $("#message-detail-email").textContent = email || "—";
    $("#message-detail-email").hidden = !email;
    $("#message-detail-email").href = email ? `mailto:${email}` : "";
    $("#message-detail-date").textContent = formatDateTime(message.created_at);
    $("#message-detail-language").textContent = message.language_code || "Unknown";
    $("#message-detail-status").textContent = message.status || "new";
    const body = $("#message-detail-body");
    body.textContent = message.message || "—";
    body.dir = message.language_code === "ar" ? "rtl" : "auto";
    const reply = $("#message-detail-reply");
    reply.hidden = !email;
    reply.href = email
      ? `mailto:${email}?subject=${encodeURIComponent("Re: WEEXEY support request")}`
      : "";
    dialog.showModal();
  }

  async function updateContactMessageStatus(message, nextStatus, control) {
    const previousStatus = message.status;
    control.disabled = true;
    try {
      const { error } = await client.from("contact_messages").update({ status: nextStatus }).eq("id", message.id);
      if (error) throw error;
      message.status = nextStatus;
      if ($("#message-detail-dialog").dataset.messageId === String(message.id)) {
        $("#message-detail-status").textContent = nextStatus;
      }
      showToast("Message status updated.");
    } catch (error) {
      message.status = previousStatus;
      control.value = previousStatus;
      showToast(`Could not update message: ${error?.message || "Unknown error"}`);
    } finally {
      renderContactMessages();
    }
  }

  async function loadNewsletterSubscribers() {
    const { data, error } = await client
      .from("newsletter_subscriptions")
      .select("email, is_active, subscribed_at")
      .order("subscribed_at", { ascending: false })
      .limit(500);
    if (error) throw error;
    newsletterSubscribers = data || [];
    renderNewsletterSubscribers();
  }

  function renderNewsletterSubscribers() {
    const rows = newsletterSubscribers.map((subscriber) => {
      const row = document.createElement("tr");
      const email = document.createElement("td");
      const link = document.createElement("a");
      link.href = `mailto:${subscriber.email}`;
      link.textContent = subscriber.email;
      email.append(link);
      row.append(email);
      appendTextCell(row, formatDateTime(subscriber.subscribed_at));
      const statusCell = document.createElement("td");
      const toggle = document.createElement("input");
      toggle.type = "checkbox";
      toggle.checked = subscriber.is_active;
      toggle.setAttribute("aria-label", `Newsletter active for ${subscriber.email}`);
      toggle.addEventListener("change", async () => {
        toggle.disabled = true;
        const { error } = await client.from("newsletter_subscriptions")
          .update({ is_active: toggle.checked })
          .eq("email", subscriber.email);
        if (error) {
          toggle.checked = subscriber.is_active;
          showToast(`Could not update subscription: ${error.message}`);
        } else {
          subscriber.is_active = toggle.checked;
        }
        toggle.disabled = false;
      });
      statusCell.append(toggle);
      row.append(statusCell);
      return row;
    });
    $("#subscribers-body").replaceChildren(...rows);
    $("#subscribers-empty").hidden = newsletterSubscribers.length > 0;
  }

  function parseAdminReviewPhotos(rawPhotoUrl) {
    if (!rawPhotoUrl) return [];
    const text = String(rawPhotoUrl).trim();
    if (!text) return [];
    if (text.startsWith("[")) {
      try {
        const parsed = JSON.parse(text);
        if (Array.isArray(parsed)) return parsed.map((url) => String(url || "").trim()).filter(Boolean);
      } catch {}
    }
    return [text];
  }

  function extractReviewStoragePath(url) {
    const marker = "/storage/v1/object/public/product-review-photos/";
    const idx = String(url || "").indexOf(marker);
    if (idx === -1) return null;
    return decodeURIComponent(String(url).slice(idx + marker.length).split("?")[0]);
  }

  async function loadAudienceProductReviews() {
    const { data, error } = await client
      .from("product_reviews")
      .select("id, product_slug, reviewer_name, rating, review_text, photo_url, is_visible, created_at")
      .order("created_at", { ascending: false })
      .limit(1000);
    if (error) throw error;
    audienceProductReviews = data || [];
    renderAudienceProductReviews();
  }

  async function toggleAudienceProductReviewVisibility(review, button) {
    if (localDemoMode) return;
    const nextVisible = !review.is_visible;
    button.disabled = true;
    try {
      const { error } = await client
        .from("product_reviews")
        .update({ is_visible: nextVisible })
        .eq("id", review.id);
      if (error) throw error;
      review.is_visible = nextVisible;
      renderAudienceProductReviews();
      showToast(nextVisible ? "Comment is now visible on the product page." : "Comment hidden from the product page.");
    } catch (error) {
      showToast(`Could not update comment: ${error.message || "Unknown error"}`);
      button.disabled = false;
    }
  }

  async function deleteAudienceProductReview(review, button) {
    if (localDemoMode) return;
    if (!window.confirm(`Delete the comment by "${review.reviewer_name}" permanently?`)) return;
    button.disabled = true;
    try {
      const storagePaths = parseAdminReviewPhotos(review.photo_url)
        .map(extractReviewStoragePath)
        .filter(Boolean);
      if (storagePaths.length) {
        await client.storage.from("product-review-photos").remove(storagePaths);
      }
      const { error } = await client
        .from("product_reviews")
        .delete()
        .eq("id", review.id);
      if (error) throw error;
      audienceProductReviews = audienceProductReviews.filter((item) => item.id !== review.id);
      renderAudienceProductReviews();
      showToast("Comment deleted permanently.");
    } catch (error) {
      showToast(`Could not delete comment: ${error.message || "Unknown error"}`);
      button.disabled = false;
    }
  }

  function renderAudienceProductReviews() {
    const grid = $("#audience-product-reviews-grid");
    const empty = $("#audience-product-reviews-empty");
    if (!grid || !empty) return;

    const query = ($("#audience-reviews-search")?.value || "").trim().toLowerCase();
    const showEmptyProducts = Boolean($("#audience-show-empty-products")?.checked);

    const reviewsBySlug = new Map();
    for (const review of audienceProductReviews) {
      if (!reviewsBySlug.has(review.product_slug)) reviewsBySlug.set(review.product_slug, []);
      reviewsBySlug.get(review.product_slug).push(review);
    }

    const productMap = new Map(products.map((product) => [product.slug, product]));
    for (const slug of reviewsBySlug.keys()) {
      if (!productMap.has(slug)) {
        productMap.set(slug, {
          slug,
          brand: "Store product",
          name_translations: { en: slug },
          external_image_url: defaultLightLogoUrl,
        });
      }
    }

    const groups = [...productMap.values()]
      .map((product) => {
        const allReviews = reviewsBySlug.get(product.slug) || [];
        const productName = translateName(product);
        const productMatches = !query
          || [productName, product.slug, product.brand || ""].join(" ").toLowerCase().includes(query);
        const matchingReviews = query && !productMatches
          ? allReviews.filter((review) =>
              [review.reviewer_name, review.review_text].join(" ").toLowerCase().includes(query))
          : allReviews;
        return { product, productName, allReviews, matchingReviews, productMatches };
      })
      .filter((group) => {
        if (query) return group.matchingReviews.length > 0 || (group.productMatches && (showEmptyProducts || group.allReviews.length > 0));
        return showEmptyProducts || group.allReviews.length > 0;
      })
      .sort((a, b) => b.allReviews.length - a.allReviews.length || a.productName.localeCompare(b.productName));

    const boxes = groups.map(({ product, productName, allReviews, matchingReviews }) => {
      const box = document.createElement("article");
      box.className = "audience-product-review-box";

      const head = document.createElement("header");
      head.className = "audience-product-review-box-head";

      const prodWrap = document.createElement("div");
      prodWrap.className = "audience-product-review-product";
      const thumb = document.createElement("img");
      thumb.src = product.external_image_url || defaultLightLogoUrl;
      thumb.alt = productName;
      const meta = document.createElement("div");
      meta.className = "audience-product-review-product-meta";
      const title = document.createElement("strong");
      title.textContent = productName;
      const sub = document.createElement("small");
      sub.textContent = `${product.brand || "WEEXEY"} · ${product.slug}`;
      meta.append(title, sub);
      prodWrap.append(thumb, meta);

      const stats = document.createElement("div");
      stats.className = "audience-product-review-stats";
      if (allReviews.length) {
        const avg = allReviews.reduce((sum, r) => sum + (Number(r.rating) || 0), 0) / allReviews.length;
        const ratingBadge = document.createElement("span");
        ratingBadge.className = "audience-product-review-rating";
        ratingBadge.textContent = `★ ${avg.toFixed(1)}`;
        stats.append(ratingBadge);
      }
      const countBadge = document.createElement("span");
      countBadge.className = "audience-product-review-count";
      countBadge.textContent = `${allReviews.length} comment${allReviews.length === 1 ? "" : "s"}`;
      stats.append(countBadge);

      head.append(prodWrap, stats);
      box.append(head);

      const list = document.createElement("div");
      list.className = "audience-product-review-list";

      if (!matchingReviews.length) {
        const note = document.createElement("p");
        note.className = "audience-product-review-empty-note";
        note.textContent = "No customer comments on this product yet.";
        list.append(note);
      } else {
        for (const review of matchingReviews) {
          const item = document.createElement("div");
          item.className = `audience-review-item${review.is_visible === false ? " is-hidden-review" : ""}`;

          const top = document.createElement("div");
          top.className = "audience-review-item-top";

          const author = document.createElement("div");
          author.className = "audience-review-author";
          const reviewerName = document.createElement("strong");
          reviewerName.textContent = review.reviewer_name || "Customer";
          const reviewMeta = document.createElement("div");
          reviewMeta.className = "audience-review-meta";
          const stars = document.createElement("span");
          stars.className = "audience-review-stars";
          const ratingCount = Math.min(5, Math.max(1, Number(review.rating) || 5));
          stars.textContent = "★".repeat(ratingCount) + "☆".repeat(5 - ratingCount);
          const dateSpan = document.createElement("span");
          dateSpan.textContent = formatDateTime(review.created_at);
          const visibilityBadge = document.createElement("span");
          visibilityBadge.className = `admin-status ${review.is_visible === false ? "is-draft" : "is-published"}`;
          visibilityBadge.textContent = review.is_visible === false ? "Hidden" : "Visible";
          reviewMeta.append(stars, dateSpan, visibilityBadge);
          author.append(reviewerName, reviewMeta);

          const actions = document.createElement("div");
          actions.className = "audience-review-actions";

          const toggleBtn = document.createElement("button");
          toggleBtn.type = "button";
          toggleBtn.className = "admin-row-action";
          toggleBtn.title = review.is_visible === false ? "Show comment on product page" : "Hide comment from product page";
          toggleBtn.setAttribute("aria-label", toggleBtn.title);
          toggleBtn.innerHTML = `<i data-lucide="${review.is_visible === false ? "eye" : "eye-off"}" aria-hidden="true"></i>`;
          toggleBtn.addEventListener("click", () => toggleAudienceProductReviewVisibility(review, toggleBtn));

          const deleteBtn = document.createElement("button");
          deleteBtn.type = "button";
          deleteBtn.className = "admin-row-action is-danger";
          deleteBtn.title = "Delete comment permanently";
          deleteBtn.setAttribute("aria-label", `Delete comment by ${review.reviewer_name}`);
          deleteBtn.innerHTML = '<i data-lucide="trash-2" aria-hidden="true"></i>';
          deleteBtn.addEventListener("click", () => deleteAudienceProductReview(review, deleteBtn));

          actions.append(toggleBtn, deleteBtn);
          top.append(author, actions);

          const bodyText = document.createElement("p");
          bodyText.className = "audience-review-text";
          bodyText.textContent = review.review_text || "";

          item.append(top, bodyText);

          const photos = parseAdminReviewPhotos(review.photo_url);
          if (photos.length) {
            const photoRow = document.createElement("div");
            photoRow.className = "audience-review-photos";
            for (const photoUrl of photos) {
              const link = document.createElement("a");
              link.href = photoUrl;
              link.target = "_blank";
              link.rel = "noopener noreferrer";
              const img = document.createElement("img");
              img.src = photoUrl;
              img.alt = `Review photo by ${review.reviewer_name}`;
              img.loading = "lazy";
              link.append(img);
              photoRow.append(link);
            }
            item.append(photoRow);
          }

          list.append(item);
        }
      }

      box.append(list);
      return box;
    });

    grid.replaceChildren(...boxes);
    grid.hidden = boxes.length === 0;
    empty.hidden = boxes.length > 0;
    window.lucide?.createIcons();
  }

  function buildAdminInvoicePayload(order) {
    const addr = order.shipping_address || {};
    const items = Array.isArray(order.order_items) && order.order_items.length
      ? order.order_items.map((oi) => {
          const catalogMatch = products.find((p) => p.slug === oi.product_slug);
          return {
            id: oi.product_slug || oi.sku || "ITEM",
            brand: catalogMatch?.brand || "WEEXEY",
            name:
              oi.product_name_translations?.en ||
              catalogMatch?.name_translations?.en ||
              oi.product_slug ||
              "Product",
            nameTranslations: oi.product_name_translations,
            variantTranslations: oi.variant_label_translations,
            variant:
              oi.variant_label_translations?.en ||
              "",
            quantity: Number(oi.quantity) || 1,
            price: Number(oi.unit_price) || 0,
          };
        })
      : [
          {
            id: order.order_number || "ORDER",
            brand: "WEEXEY",
            name: "WEEXEY Hardware Order",
            variant: "",
            quantity: 1,
            price: Number(order.total) || 0,
          },
        ];

    return {
      invoiceLanguage: addr.language || window.NoursStore?.getLanguage?.() || document.documentElement.lang,
      orderNumber: order.order_number,
      createdAt: order.created_at,
      formattedDate: formatDateTime(order.created_at),
      status: order.status || "confirmed",
      subtotal: Number(order.subtotal) || Number(order.total) || 0,
      discountTotal: Number(order.discount_total) || 0,
      shippingTotal: Number(order.shipping_total) || 0,
      total: Number(order.total) || 0,
      customerName: order.customer_name,
      phone: order.customer_phone || "",
      email: order.customer_email || "",
      city: addr.city || "",
      address: addr.street || addr.address || "",
      postal: addr.postal_code || addr.postal || "",
      notes: order.customer_note || "",
      items,
    };
  }

  function issueOrderInvoiceFromAdmin(order) {
    if (!window.WEEXEY_INVOICE?.openOfficialInvoice) {
      showToast("Invoice generator is not loaded.");
      return;
    }
    const payload = buildAdminInvoicePayload(order);
    window.WEEXEY_INVOICE.openOfficialInvoice(payload, {
      language: payload.invoiceLanguage,
      autoPrint: false,
      customConfig: brandSettings?.invoice_config || null,
      verificationClient: localDemoMode ? null : client,
    });
  }

  let activeDetailOrder = null;

  function openOrderDetailsDialog(order) {
    activeDetailOrder = order;
    const dialog = $("#order-detail-dialog");
    if (!dialog) return;
    const addr = order.shipping_address || {};
    const addressParts = [addr.street || addr.address, addr.city, addr.postal_code ? `(${addr.postal_code})` : ""].filter(Boolean);
    $("#order-detail-number").textContent = `#${order.order_number}`;
    $("#order-detail-customer").textContent = order.customer_name || "—";
    $("#order-detail-phone").textContent = order.customer_phone || "—";
    $("#order-detail-email").textContent = order.customer_email || "—";
    $("#order-detail-address").textContent = addressParts.join(" — ") || "—";
    $("#order-detail-date").textContent = formatDateTime(order.created_at);
    $("#order-detail-payment").textContent = `${(order.payment_method || "cash_on_delivery").replaceAll("_", " ")} · ${order.payment_status || "pending"}`;
    $("#order-detail-total").textContent = new Intl.NumberFormat("en-SA", {
      style: "currency",
      currency: order.currency || "SAR",
    }).format(Number(order.total) || 0);

    const rawItems = Array.isArray(order.order_items) ? order.order_items : [];
    const totalQty = rawItems.reduce((sum, i) => sum + (Number(i.quantity) || 1), 0);
    $("#order-detail-items-count").textContent = String(totalQty || rawItems.length);

    const itemRows = (rawItems.length ? rawItems : [{ product_slug: "Order Package", quantity: 1, unit_price: order.total, line_total: order.total }]).map((item) => {
      const tr = document.createElement("tr");
      const nameText =
        item.product_name_translations?.en ||
        item.product_name_translations?.ar ||
        item.product_slug ||
        "Product";
      const variantText =
        item.variant_label_translations?.en ||
        item.variant_label_translations?.ar ||
        item.sku ||
        "—";
      const qty = Number(item.quantity) || 1;
      const unit = Number(item.unit_price) || 0;
      const line = Number(item.line_total) || unit * qty;
      appendTextCell(tr, nameText);
      appendTextCell(tr, variantText);
      appendTextCell(tr, `×${qty}`);
      appendTextCell(tr, new Intl.NumberFormat("en-SA", { style: "currency", currency: order.currency || "SAR" }).format(unit));
      appendTextCell(tr, new Intl.NumberFormat("en-SA", { style: "currency", currency: order.currency || "SAR" }).format(line));
      return tr;
    });
    $("#order-detail-items-body").replaceChildren(...itemRows);

    const noteSec = $("#order-detail-note-section");
    if (order.customer_note) {
      noteSec.hidden = false;
      $("#order-detail-note").textContent = order.customer_note;
    } else {
      noteSec.hidden = true;
    }

    dialog.showModal();
    window.lucide?.createIcons();
  }

  function bindInvoiceEditor() {
    window.RUQO_INVOICE_EDITOR.bind({
      getConfig: () => {
        if (brandSettings?.invoice_config) return brandSettings.invoice_config;
        if (localDemoMode) {
          try {
            return JSON.parse(localStorage.getItem("weexey-invoice-config-v1") || "{}");
          } catch (error) {
            console.error("Local invoice settings could not be read:", error);
            showToast("Local invoice settings could not be loaded.");
          }
        }
        return {};
      },
      isDemo: () => localDemoMode,
      setView,
      save: async (invoice_config) => {
        const updatedSettings = { ...brandSettings, invoice_config };
        if (!localDemoMode) {
          if (!client || !currentUser) throw new Error("Sign in again before saving.");
          const { error } = await client.from("store_settings").upsert({
            setting_key: "storefront",
            setting_value: updatedSettings,
            description: "Public storefront identity, contact, delivery, appearance, footer, and invoice settings",
            is_public: true,
            updated_by: currentUser.id,
          }, { onConflict: "setting_key" });
          if (error) throw error;
        }
        try {
          localStorage.setItem("weexey-invoice-config-v1", JSON.stringify(invoice_config));
        } catch (error) {
          console.error("Invoice settings cache could not be saved:", error);
          if (localDemoMode) throw new Error("Local settings could not be saved.");
          showToast("Settings saved online, but the local cache could not be updated.");
        }
        brandSettings = updatedSettings;
        window.RUQO_STORE_SETTINGS = updatedSettings;
      },
    });
    $("#open-invoice-settings-btn").addEventListener("click", () => window.RUQO_INVOICE_EDITOR.open());
  }

  function renderOrders() {
    const searchVal = String($("#orders-search")?.value || "").trim().toLowerCase();
    const statusFilter = $("#orders-status-filter")?.value || "all";

    const totalCount = orders.length;
    const activeCount = orders.filter((o) => ["pending", "confirmed", "processing", "shipped"].includes(o.status)).length;
    const deliveredCount = orders.filter((o) => o.status === "delivered").length;
    const totalRevenue = orders
      .filter((o) => !["cancelled", "refunded"].includes(o.status))
      .reduce((sum, o) => sum + (Number(o.total) || 0), 0);

    if ($("#orders-stat-total")) $("#orders-stat-total").textContent = String(totalCount);
    if ($("#orders-stat-active")) $("#orders-stat-active").textContent = String(activeCount);
    if ($("#orders-stat-delivered")) $("#orders-stat-delivered").textContent = String(deliveredCount);
    if ($("#orders-stat-revenue")) {
      $("#orders-stat-revenue").textContent = new Intl.NumberFormat("en-SA", {
        style: "currency",
        currency: "SAR",
        maximumFractionDigits: 0,
      }).format(totalRevenue);
    }

    const filtered = orders.filter((order) => {
      if (statusFilter !== "all" && order.status !== statusFilter) return false;
      if (!searchVal) return true;
      const addr = order.shipping_address || {};
      const haystack = [
        order.order_number,
        order.customer_name,
        order.customer_phone,
        order.customer_email,
        addr.city,
        addr.street,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return haystack.includes(searchVal);
    });

    if ($("#orders-results-count")) {
      $("#orders-results-count").textContent = `Showing ${filtered.length} of ${totalCount} orders`;
    }

    const rows = filtered.map((order) => {
      const row = document.createElement("tr");
      const number = document.createElement("td");
      const numberStrong = document.createElement("strong");
      numberStrong.textContent = order.order_number;
      const customerRef = document.createElement("small");
      customerRef.style.display = "block";
      customerRef.style.color = "var(--admin-muted)";
      customerRef.textContent = order.customer_phone;
      number.append(numberStrong, customerRef);
      row.append(number);

      const custCell = document.createElement("td");
      const custStrong = document.createElement("strong");
      custStrong.textContent = order.customer_name || "Guest";
      const citySmall = document.createElement("small");
      citySmall.style.display = "block";
      citySmall.style.color = "var(--admin-muted)";
      const addr = order.shipping_address || {};
      citySmall.textContent = [addr.city, addr.street].filter(Boolean).join(" · ") || order.customer_email || "—";
      custCell.append(custStrong, citySmall);
      row.append(custCell);

      appendTextCell(row, formatDateTime(order.created_at));

      const rawItems = Array.isArray(order.order_items) ? order.order_items : [];
      const qtyCount = rawItems.reduce((sum, i) => sum + (Number(i.quantity) || 1), 0) || 1;
      appendTextCell(row, `${qtyCount} ${qtyCount === 1 ? "item" : "items"}`);

      appendTextCell(row, new Intl.NumberFormat("en-SA", { style: "currency", currency: order.currency || "SAR" }).format(order.total));

      const statusCell = document.createElement("td");
      const status = document.createElement("select");
      status.setAttribute("aria-label", `Status for ${order.order_number}`);
      for (const value of ["pending", "confirmed", "processing", "shipped", "delivered", "cancelled", "refunded"]) {
        const option = document.createElement("option");
        option.value = value;
        option.textContent = value[0].toUpperCase() + value.slice(1);
        option.selected = order.status === value;
        status.append(option);
      }
      status.addEventListener("change", () => updateOrderStatus(order, status.value, status));
      statusCell.append(status);
      row.append(statusCell);

      const actionsCell = document.createElement("td");
      const actionsWrap = document.createElement("div");
      actionsWrap.style.cssText = "display:flex;align-items:center;gap:6px;flex-wrap:wrap;";

      const invoiceBtn = document.createElement("button");
      invoiceBtn.type = "button";
      invoiceBtn.className = "admin-secondary-button";
      invoiceBtn.style.cssText = "padding:6px 10px;font-size:0.76rem;display:inline-flex;align-items:center;gap:5px;";
      invoiceBtn.title = "Preview & Download Official Tax Invoice";
      invoiceBtn.innerHTML = '<i data-lucide="file-text" aria-hidden="true"></i><span>Invoice</span>';
      invoiceBtn.addEventListener("click", () => issueOrderInvoiceFromAdmin(order));

      const detailsBtn = document.createElement("button");
      detailsBtn.type = "button";
      detailsBtn.className = "admin-row-action";
      detailsBtn.title = "View order items & delivery details";
      detailsBtn.setAttribute("aria-label", `Details for ${order.order_number}`);
      detailsBtn.innerHTML = '<i data-lucide="eye" aria-hidden="true"></i>';
      detailsBtn.addEventListener("click", () => openOrderDetailsDialog(order));

      actionsWrap.append(invoiceBtn, detailsBtn);
      actionsCell.append(actionsWrap);
      row.append(actionsCell);
      return row;
    });
    $("#orders-body").replaceChildren(...rows);
    $("#orders-empty").hidden = filtered.length > 0;
    window.lucide?.createIcons();
  }

  async function updateOrderStatus(order, nextStatus, control) {
    if (nextStatus === order.status) return;
    control.disabled = true;
    const { error } = await client.from("orders").update({ status: nextStatus }).eq("id", order.id);
    if (error) {
      control.value = order.status;
      control.disabled = false;
      showToast(`Could not update order: ${error.message}`);
      return;
    }
    const { error: eventError } = await client.from("order_events").insert({
      order_id: order.id,
      from_status: order.status,
      to_status: nextStatus,
      changed_by: currentUser.id,
    });
    if (eventError) showToast(`Status updated, but its history note failed: ${eventError.message}`);
    else showToast(`Order ${order.order_number} updated.`);
    await loadOrders();
  }

  async function loadPromotions() {
    const { data, error } = await client
      .from("promotions")
      .select("id, name, title_translations, coupon_code, discount_type, discount_value, minimum_order, starts_at, ends_at, is_active")
      .order("created_at", { ascending: false });
    if (error) throw error;
    promotions = data || [];
    renderPromotions();
  }

  function renderPromotions() {
    const rows = promotions.map((promotion) => {
      const row = document.createElement("tr");
      const name = document.createElement("td");
      const strong = document.createElement("strong");
      strong.textContent = promotion.title_translations?.en || promotion.name;
      const internal = document.createElement("small");
      internal.style.display = "block";
      internal.style.color = "var(--admin-muted)";
      internal.textContent = promotion.name;
      name.append(strong, internal);
      row.append(name);
      appendTextCell(row, promotion.coupon_code || "Automatic");
      appendTextCell(row, promotion.discount_type === "percentage" ? `${promotion.discount_value}%` : formatPrice(promotion.discount_value));
      appendTextCell(row, `${formatDateTime(promotion.starts_at)} – ${formatDateTime(promotion.ends_at)}`);
      const state = document.createElement("td");
      const badge = document.createElement("span");
      badge.className = `admin-status ${promotion.is_active ? "is-published" : "is-draft"}`;
      badge.textContent = promotion.is_active ? "Active" : "Paused";
      state.append(badge);
      row.append(state);
      const actions = document.createElement("td");
      const edit = document.createElement("button");
      edit.type = "button";
      edit.className = "admin-row-action";
      edit.title = "Edit offer";
      edit.setAttribute("aria-label", `Edit ${promotion.name}`);
      edit.innerHTML = '<i data-lucide="pencil" aria-hidden="true"></i>';
      edit.addEventListener("click", () => openPromotion(promotion.id));
      actions.append(edit);
      row.append(actions);
      return row;
    });
    $("#promotions-body").replaceChildren(...rows);
    $("#promotions-empty").hidden = promotions.length > 0;
    window.lucide?.createIcons();
  }

  async function loadBanners() {
    let { data, error } = await client
      .from("banners")
      .select("id, name, placement, title_translations, description_translations, button_translations, eyebrow_translations, image_path, destination_url, starts_at, ends_at, is_active, sort_order, background_color")
      .order("sort_order")
      .order("created_at", { ascending: false });
    if (error) {
      const fallback = await client
        .from("banners")
        .select("id, name, placement, title_translations, description_translations, button_translations, image_path, destination_url, starts_at, ends_at, is_active, sort_order")
        .order("sort_order")
        .order("created_at", { ascending: false });
      if (fallback.error) throw fallback.error;
      data = (fallback.data || []).map((item) => ({
        ...item,
        eyebrow_translations: item.eyebrow_translations || {},
        background_color: item.background_color || "#6931a9",
      }));
    }
    banners = data || [];
    renderBanners();
  }

  function renderBanners() {
    const body = $("#banners-body");
    if (!body) return;
    const rows = banners.map((banner) => {
      const row = document.createElement("tr");
      const name = document.createElement("td");
      const strong = document.createElement("strong");
      strong.textContent = banner.title_translations?.en || banner.name;
      const internal = document.createElement("small");
      internal.style.display = "block";
      internal.style.color = "var(--admin-muted)";
      internal.textContent = banner.name;
      name.append(strong, internal);
      row.append(name);
      appendTextCell(row, banner.placement.replaceAll("_", " "));
      appendTextCell(row, String(Number(banner.sort_order) || 0));
      appendTextCell(row, `${formatDateTime(banner.starts_at)} – ${formatDateTime(banner.ends_at)}`);
      const state = document.createElement("td");
      const badge = document.createElement("span");
      badge.className = `admin-status ${banner.is_active ? "is-published" : "is-draft"}`;
      badge.textContent = banner.is_active ? "Active" : "Paused";
      state.append(badge);
      row.append(state);
      const actions = document.createElement("td");
      const edit = document.createElement("button");
      edit.type = "button";
      edit.className = "admin-row-action";
      edit.title = "Edit banner";
      edit.setAttribute("aria-label", `Edit ${banner.name}`);
      edit.innerHTML = '<i data-lucide="pencil" aria-hidden="true"></i>';
      edit.addEventListener("click", () => openBanner(banner.id));
      actions.append(edit);
      row.append(actions);
      return row;
    });
    $("#banners-body").replaceChildren(...rows);
    $("#banners-empty").hidden = banners.length > 0;
    window.lucide?.createIcons();
  }

  function populateCategoryOptions(selected = "") {
    const select = $("#product-category");
    select.replaceChildren();
    for (const category of categories) {
      const option = document.createElement("option");
      option.value = category.slug;
      option.textContent = category.name_translations?.en || category.slug;
      option.selected = category.slug === selected;
      select.append(option);
    }
  }

  function createProductSpecificationRow(language, specification = {}, position = 0) {
    const row = document.createElement("fieldset");
    row.className = "product-specification-row";
    row.dataset.specificationIndex = String(position);
    const fields = document.createElement("div");
    fields.className = "product-specification-fields";
    const createField = (labelText, value, attribute, multiline = false) => {
      const label = document.createElement("label");
      label.textContent = labelText;
      const field = multiline ? document.createElement("textarea") : document.createElement("input");
      if (multiline) field.rows = 2;
      field.maxLength = multiline ? 500 : 120;
      field.value = value || "";
      field.dataset[attribute] = "";
      label.append(field);
      return label;
    };
    fields.append(
      createField("Detail title", specification.title, "specificationTitle"),
      createField("Description", specification.description, "specificationDescription", true),
    );
    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "admin-danger-button variant-remove-button";
    remove.setAttribute("aria-label", `Remove ${language} detail`);
    remove.innerHTML = '<i data-lucide="trash-2" aria-hidden="true"></i>';
    remove.addEventListener("click", () => {
      $$(`[data-specification-index="${position}"]`).forEach((matchingRow) => matchingRow.remove());
    });
    row.append(fields, remove);
    return row;
  }

  function renderProductSpecifications(specifications = []) {
    const byLanguage = Object.fromEntries(languages.map((language) => [
      language,
      specifications
        .filter((specification) => specification.language_code === language)
        .sort((left, right) => left.position - right.position),
    ]));
    const rowCount = Math.max(0, ...Object.values(byLanguage).map((rows) => rows.length));
    for (const language of languages) {
      const panel = $(`[data-specification-locale="${language}"]`);
      panel.replaceChildren();
      for (let position = 0; position < rowCount; position += 1) {
        panel.append(createProductSpecificationRow(language, byLanguage[language][position], position));
      }
    }
    window.lucide?.createIcons();
  }

  function activeProductLocale() {
    return $('[data-locale-tab].is-active')?.dataset.localeTab || "en";
  }

  function createProductQuickFactRow(fact = {}, position = 0, totalCount = 1) {
    const row = document.createElement("article");
    row.className = "product-quick-fact-row";
    row.dataset.quickFactIndex = String(position);
    row.setAttribute("aria-label", `Card ${position + 1}`);

    const header = document.createElement("div");
    header.className = "product-quick-fact-header";
    const number = document.createElement("span");
    number.className = "product-quick-fact-number";
    number.textContent = `Card ${position + 1}`;
    const iconLabel = document.createElement("label");
    iconLabel.className = "product-quick-fact-icon-field";
    iconLabel.append(document.createTextNode("Icon"));
    const iconSelect = document.createElement("select");
    iconSelect.dataset.quickFactIcon = "";
    const selectedIcon = productQuickFactIcons.some((item) => item.value === fact.icon) ? fact.icon : "sparkles";
    for (const item of productQuickFactIcons) {
      const option = document.createElement("option");
      option.value = item.value;
      option.textContent = item.label;
      option.selected = item.value === selectedIcon;
      iconSelect.append(option);
    }
    iconLabel.append(iconSelect);

    const actions = document.createElement("div");
    actions.className = "product-quick-fact-actions";
    const createAction = (iconName, label, handler, disabled = false, danger = false) => {
      const button = document.createElement("button");
      button.type = "button";
      button.disabled = disabled;
      button.classList.toggle("admin-danger-button", danger);
      button.setAttribute("aria-label", label);
      button.title = label;
      button.innerHTML = `<i data-lucide="${iconName}" aria-hidden="true"></i>`;
      button.addEventListener("click", handler);
      return button;
    };
    actions.append(
      createAction("arrow-up", "Move card up", () => moveProductQuickFact(position, -1), position === 0),
      createAction("arrow-down", "Move card down", () => moveProductQuickFact(position, 1), position === totalCount - 1),
      createAction("trash-2", "Remove card", () => removeProductQuickFact(position), false, true),
    );
    header.append(number, iconLabel, actions);

    const localePanels = document.createElement("div");
    localePanels.className = "product-quick-fact-locales";
    const translations = fact.translations && typeof fact.translations === "object" ? fact.translations : {};
    for (const language of languages) {
      const translation = translations[language] || {};
      const panel = document.createElement("div");
      panel.className = "product-quick-fact-locale-panel";
      panel.dataset.quickFactLocale = language;
      panel.dir = language === "ar" ? "rtl" : "ltr";
      panel.hidden = language !== "en";

      const fields = document.createElement("div");
      fields.className = "product-quick-fact-fields";
      const titleLabel = document.createElement("label");
      titleLabel.textContent = "Card title";
      const title = document.createElement("input");
      title.maxLength = 100;
      title.value = String(translation.title || "");
      title.dataset.quickFactTitle = "";
      titleLabel.append(title);
      const descriptionLabel = document.createElement("label");
      descriptionLabel.textContent = "Card description";
      const description = document.createElement("textarea");
      description.rows = 2;
      description.maxLength = 500;
      description.value = String(translation.description || "");
      description.dataset.quickFactDescription = "";
      descriptionLabel.append(description);
      fields.append(titleLabel, descriptionLabel);
      panel.append(fields);
      localePanels.append(panel);
    }

    row.append(header, localePanels);
    return row;
  }

  function readProductQuickFacts() {
    return [...productQuickFactRows.querySelectorAll(".product-quick-fact-row")].map((row) => ({
      icon: row.querySelector("[data-quick-fact-icon]").value,
      translations: Object.fromEntries(languages.map((language) => {
        const panel = row.querySelector(`[data-quick-fact-locale="${language}"]`);
        return [language, {
          title: panel.querySelector("[data-quick-fact-title]").value.trim(),
          description: panel.querySelector("[data-quick-fact-description]").value.trim(),
        }];
      })),
    }));
  }

  function renderProductQuickFactPreview(facts = readProductQuickFacts()) {
    const preview = $("#product-quick-fact-preview-grid");
    if (!preview) return;
    const language = activeProductLocale();
    preview.dir = language === "ar" ? "rtl" : "ltr";
    preview.replaceChildren();
    facts.forEach((fact, index) => {
      const translation = fact.translations?.[language] || {};
      const english = fact.translations?.en || {};
      const card = document.createElement("div");
      card.className = "product-quick-fact-preview-card";
      const heading = document.createElement("strong");
      const iconName = productQuickFactIcons.some((item) => item.value === fact.icon) ? fact.icon : "sparkles";
      const iconNode = document.createElement("i");
      iconNode.dataset.lucide = iconName;
      iconNode.setAttribute("aria-hidden", "true");
      const title = document.createElement("span");
      title.textContent = translation.title || english.title || `Card ${index + 1}`;
      heading.append(iconNode, title);
      const description = document.createElement("p");
      description.textContent = translation.description || english.description || "Card description";
      card.append(heading, description);
      preview.append(card);
    });
    window.lucide?.createIcons();
  }

  function renderProductQuickFacts(facts = []) {
    productQuickFactRows.replaceChildren(...facts.map((fact, index) => createProductQuickFactRow(fact, index, facts.length)));
    window.lucide?.createIcons();
    renderProductQuickFactPreview();
  }

  function legacyQuickFacts(description = "") {
    return String(description).split(/\n|(?=•)/)
      .map((line) => line.replace(/^\s*[•\-–]\s*/, "").trim())
      .filter(Boolean)
      .map((line) => {
        const split = line.indexOf(":");
        return split > 0 && split < 48
          ? { title: line.slice(0, split).trim(), description: line.slice(split + 1).trim() }
          : null;
      })
      .filter((fact) => fact?.title && fact.description);
  }

  function guessProductQuickFactIcon(title = "") {
    if (/camera|كاميرا|port|منافذ|puerto|接口/i.test(title)) return /camera|كاميرا/i.test(title) ? "camera" : "plug-zap";
    if (/display|screen|شاشة|écran|pantalla/i.test(title)) return "monitor";
    if (/dimension|weight|size|الأبعاد|الوزن|poids|peso|尺寸|重量/i.test(title)) return "ruler";
    if (/battery|بطارية|batería|电池/i.test(title)) return "battery-charging";
    if (/chip|processor|cpu|معالج|procesador|芯片|处理器/i.test(title)) return "cpu";
    if (/storage|memory|ram|ssd|تخزين|ذاكرة|almacenamiento|memoria|存储|内存/i.test(title)) return "hard-drive";
    return "sparkles";
  }

  function setProductQuickFacts(product) {
    const configuredFacts = product?.product_option_values?._quick_facts;
    if (Array.isArray(configuredFacts)) {
      renderProductQuickFacts(configuredFacts.filter((fact) => fact && typeof fact === "object"));
      return;
    }
    const parsedByLanguage = Object.fromEntries(languages.map((language) => [
      language,
      legacyQuickFacts(
        product?.description_name_translations?.[language]
          || product?.description_name_translations?.en
          || product?.description?.[language]
          || "",
      ),
    ]));
    const englishFacts = parsedByLanguage.en;
    const facts = englishFacts.map((englishFact, index) => ({
      icon: guessProductQuickFactIcon(englishFact.title),
      translations: Object.fromEntries(languages.map((language) => {
        const translation = parsedByLanguage[language][index] || {};
        return [language, { title: translation.title || "", description: translation.description || "" }];
      })),
    }));
    renderProductQuickFacts(facts);
  }

  function addProductQuickFact() {
    const facts = readProductQuickFacts();
    const index = facts.length;
    facts.push({
      icon: "sparkles",
      translations: Object.fromEntries(languages.map((language) => [language, { title: "", description: "" }])),
    });
    const locale = activeProductLocale();
    renderProductQuickFacts(facts);
    setLocale(locale);
    productQuickFactRows.querySelector(`[data-quick-fact-index="${index}"] [data-quick-fact-locale="${locale}"] [data-quick-fact-title]`)?.focus();
  }

  function removeProductQuickFact(index) {
    const facts = readProductQuickFacts();
    facts.splice(index, 1);
    const locale = activeProductLocale();
    renderProductQuickFacts(facts);
    setLocale(locale);
  }

  function moveProductQuickFact(index, offset) {
    const facts = readProductQuickFacts();
    const destination = index + offset;
    if (destination < 0 || destination >= facts.length) return;
    [facts[index], facts[destination]] = [facts[destination], facts[index]];
    const locale = activeProductLocale();
    renderProductQuickFacts(facts);
    setLocale(locale);
  }

  function renderProductPerformanceHeadings(headings = defaultProductPerformanceConfig.headings) {
    if (!productPerformanceHeadings) return;
    productPerformanceHeadings.replaceChildren();
    const header = document.createElement("div");
    header.className = "product-quick-fact-header";
    const number = document.createElement("span");
    number.className = "product-quick-fact-number";
    number.textContent = "Section headings";
    header.append(number);

    const localePanels = document.createElement("div");
    localePanels.className = "product-quick-fact-locales";
    for (const language of languages) {
      const defaults = defaultProductPerformanceConfig.headings[language] || defaultProductPerformanceConfig.headings.en;
      const translation = headings?.[language] || {};
      const panel = document.createElement("div");
      panel.className = "product-quick-fact-locale-panel";
      panel.dataset.performanceLocale = language;
      panel.dir = language === "ar" ? "rtl" : "ltr";
      panel.hidden = language !== activeProductLocale();

      const fields = document.createElement("div");
      fields.className = "product-quick-fact-fields";
      const eyebrowLabel = document.createElement("label");
      eyebrowLabel.textContent = "Eyebrow heading";
      const eyebrow = document.createElement("input");
      eyebrow.maxLength = 100;
      eyebrow.placeholder = defaults.eyebrow;
      eyebrow.value = String(translation.eyebrow ?? defaults.eyebrow);
      eyebrow.dataset.performanceEyebrow = "";
      eyebrowLabel.append(eyebrow);

      const titleLabel = document.createElement("label");
      titleLabel.textContent = "Main heading";
      const title = document.createElement("input");
      title.maxLength = 160;
      title.placeholder = defaults.title;
      title.value = String(translation.title ?? defaults.title);
      title.dataset.performanceTitle = "";
      titleLabel.append(title);

      fields.append(eyebrowLabel, titleLabel);
      panel.append(fields);
      localePanels.append(panel);
    }
    productPerformanceHeadings.append(header, localePanels);
  }

  function createProductPerformanceRow(meter = {}, position = 0, totalCount = 1) {
    const row = document.createElement("fieldset");
    row.className = "product-quick-fact-row product-performance-row";
    row.dataset.performanceIndex = String(position);

    const header = document.createElement("div");
    header.className = "product-quick-fact-header";
    const number = document.createElement("span");
    number.className = "product-quick-fact-number";
    number.textContent = `Bar ${position + 1}`;
    const scoreLabel = document.createElement("label");
    scoreLabel.className = "product-quick-fact-icon-field";
    scoreLabel.append(document.createTextNode("Score (%)"));
    const scoreInput = document.createElement("input");
    scoreInput.type = "number";
    scoreInput.min = "0";
    scoreInput.max = "100";
    scoreInput.step = "1";
    const parsedScore = Number(meter.score);
    scoreInput.value = String(Number.isFinite(parsedScore) ? Math.min(100, Math.max(0, Math.round(parsedScore))) : 95);
    scoreInput.dataset.performanceScore = "";
    scoreLabel.append(scoreInput);

    const actions = document.createElement("div");
    actions.className = "product-quick-fact-actions";
    const createAction = (iconName, label, handler, disabled = false, danger = false) => {
      const button = document.createElement("button");
      button.type = "button";
      button.disabled = disabled;
      button.classList.toggle("admin-danger-button", danger);
      button.setAttribute("aria-label", label);
      button.title = label;
      button.innerHTML = `<i data-lucide="${iconName}" aria-hidden="true"></i>`;
      button.addEventListener("click", handler);
      return button;
    };
    actions.append(
      createAction("arrow-up", "Move bar up", () => moveProductPerformanceMeter(position, -1), position === 0),
      createAction("arrow-down", "Move bar down", () => moveProductPerformanceMeter(position, 1), position === totalCount - 1),
      createAction("trash-2", "Remove bar", () => removeProductPerformanceMeter(position), false, true),
    );
    header.append(number, scoreLabel, actions);

    const localePanels = document.createElement("div");
    localePanels.className = "product-quick-fact-locales";
    const translations = meter.translations && typeof meter.translations === "object" ? meter.translations : {};
    for (const language of languages) {
      const translation = translations[language] || {};
      const panel = document.createElement("div");
      panel.className = "product-quick-fact-locale-panel";
      panel.dataset.performanceLocale = language;
      panel.dir = language === "ar" ? "rtl" : "ltr";
      panel.hidden = language !== activeProductLocale();

      const fields = document.createElement("div");
      fields.className = "product-quick-fact-fields";
      const labelField = document.createElement("label");
      labelField.textContent = "Metric title";
      const labelInput = document.createElement("input");
      labelInput.maxLength = 120;
      labelInput.value = String(translation.label || "");
      labelInput.dataset.performanceLabel = "";
      labelField.append(labelInput);

      const noteField = document.createElement("label");
      noteField.textContent = "Subtitle / note";
      const noteInput = document.createElement("input");
      noteInput.maxLength = 240;
      noteInput.value = String(translation.note || "");
      noteInput.dataset.performanceNote = "";
      noteField.append(noteInput);

      fields.append(labelField, noteField);
      panel.append(fields);
      localePanels.append(panel);
    }

    row.append(header, localePanels);
    return row;
  }

  function readProductPerformance() {
    const headings = Object.fromEntries(languages.map((language) => {
      const panel = productPerformanceHeadings?.querySelector(`[data-performance-locale="${language}"]`);
      return [language, {
        eyebrow: panel?.querySelector("[data-performance-eyebrow]")?.value.trim() || "",
        title: panel?.querySelector("[data-performance-title]")?.value.trim() || "",
      }];
    }));
    const meters = [...(productPerformanceRows?.querySelectorAll(".product-performance-row") || [])].map((row) => {
      const rawScore = Number(row.querySelector("[data-performance-score]").value);
      const score = Number.isFinite(rawScore) ? Math.min(100, Math.max(0, Math.round(rawScore))) : 95;
      return {
        score,
        translations: Object.fromEntries(languages.map((language) => {
          const panel = row.querySelector(`[data-performance-locale="${language}"]`);
          return [language, {
            label: panel?.querySelector("[data-performance-label]")?.value.trim() || "",
            note: panel?.querySelector("[data-performance-note]")?.value.trim() || "",
          }];
        })),
      };
    });
    return { headings, meters };
  }

  function renderProductPerformance(config = defaultProductPerformanceConfig) {
    renderProductPerformanceHeadings(config?.headings || defaultProductPerformanceConfig.headings);
    const meters = Array.isArray(config?.meters) ? config.meters : defaultProductPerformanceConfig.meters;
    productPerformanceRows?.replaceChildren(...meters.map((meter, index) => createProductPerformanceRow(meter, index, meters.length)));
    window.lucide?.createIcons();
  }

  function setProductPerformance(product) {
    const feedback = $("#product-performance-feedback");
    if (feedback) {
      feedback.hidden = true;
      feedback.textContent = "";
    }
    const configured = product?.product_option_values?._performance;
    if (configured && typeof configured === "object") {
      renderProductPerformance({
        headings: configured.headings || defaultProductPerformanceConfig.headings,
        meters: Array.isArray(configured.meters) ? configured.meters : defaultProductPerformanceConfig.meters,
      });
      return;
    }
    renderProductPerformance(structuredClone(defaultProductPerformanceConfig));
  }

  function addProductPerformanceMeter() {
    const current = readProductPerformance();
    const index = current.meters.length;
    current.meters.push({
      score: 95,
      translations: Object.fromEntries(languages.map((language) => [language, { label: "", note: "" }])),
    });
    const locale = activeProductLocale();
    renderProductPerformance(current);
    setLocale(locale);
    productPerformanceRows?.querySelector(`[data-performance-index="${index}"] [data-performance-locale="${locale}"] [data-performance-label]`)?.focus();
  }

  function removeProductPerformanceMeter(index) {
    const current = readProductPerformance();
    current.meters.splice(index, 1);
    const locale = activeProductLocale();
    renderProductPerformance(current);
    setLocale(locale);
  }

  function moveProductPerformanceMeter(index, offset) {
    const current = readProductPerformance();
    const destination = index + offset;
    if (destination < 0 || destination >= current.meters.length) return;
    [current.meters[index], current.meters[destination]] = [current.meters[destination], current.meters[index]];
    const locale = activeProductLocale();
    renderProductPerformance(current);
    setLocale(locale);
  }

  async function translateProductPerformance() {
    const feedback = $("#product-performance-feedback");
    const btn = $("#translate-product-performance");
    const current = readProductPerformance();
    const enHeading = current.headings.en || {};
    const hasMeters = current.meters.some((m) => m.translations?.en?.label || m.translations?.en?.note);
    if (!enHeading.eyebrow && !enHeading.title && !hasMeters) {
      feedback.textContent = "Enter English headings or bars before translating.";
      feedback.hidden = false;
      return;
    }
    btn.disabled = true;
    feedback.textContent = "Translating Performance & Efficiency with Azure…";
    feedback.hidden = false;
    try {
      if (enHeading.eyebrow || enHeading.title) {
        const { data, error } = await client.functions.invoke("translate-high-refresh", {
          body: {
            source: { eyebrow: enHeading.eyebrow || "", title: enHeading.title || "", text: "", badge: "" },
            translations: {},
          },
        });
        if (error) throw error;
        if (data?.translations) {
          for (const lang of ["ar", "fr", "es", "zh"]) {
            current.headings[lang] = {
              eyebrow: data.translations[lang]?.eyebrow || current.headings[lang]?.eyebrow || "",
              title: data.translations[lang]?.title || current.headings[lang]?.title || "",
            };
          }
        }
      }
      for (const meter of current.meters) {
        const en = meter.translations?.en || {};
        if (!en.label && !en.note) continue;
        const { data, error } = await client.functions.invoke("translate-high-refresh", {
          body: {
            source: { title: en.label || "", text: en.note || "", eyebrow: "", badge: "" },
            translations: {},
          },
        });
        if (error) throw error;
        if (data?.translations) {
          for (const lang of ["ar", "fr", "es", "zh"]) {
            meter.translations[lang] = {
              label: data.translations[lang]?.title || meter.translations[lang]?.label || "",
              note: data.translations[lang]?.text || meter.translations[lang]?.note || "",
            };
          }
        }
      }
      const locale = activeProductLocale();
      renderProductPerformance(current);
      setLocale(locale);
      feedback.textContent = "Translations generated for all 4 languages (AR / FR / ES / ZH). Click Save changes to apply.";
    } catch (error) {
      feedback.textContent = error.message || "Could not translate Performance & Efficiency fields.";
    } finally {
      btn.disabled = false;
    }
  }

  function renderProductBoxHeadings(headings = defaultProductBoxConfig.headings) {
    if (!productBoxHeadings) return;
    productBoxHeadings.replaceChildren();
    const header = document.createElement("div");
    header.className = "product-quick-fact-header";
    const number = document.createElement("span");
    number.className = "product-quick-fact-number";
    number.textContent = "Section headings";
    header.append(number);

    const localePanels = document.createElement("div");
    localePanels.className = "product-quick-fact-locales";
    for (const language of languages) {
      const defaults = defaultProductBoxConfig.headings[language] || defaultProductBoxConfig.headings.en;
      const translation = headings?.[language] || {};
      const panel = document.createElement("div");
      panel.className = "product-quick-fact-locale-panel";
      panel.dataset.boxLocale = language;
      panel.dir = language === "ar" ? "rtl" : "ltr";
      panel.hidden = language !== activeProductLocale();

      const fields = document.createElement("div");
      fields.className = "product-quick-fact-fields";
      const titleLabel = document.createElement("label");
      titleLabel.textContent = "Main heading";
      const title = document.createElement("input");
      title.maxLength = 140;
      title.placeholder = defaults.title;
      title.value = String(translation.title ?? defaults.title);
      title.dataset.boxTitle = "";
      titleLabel.append(title);

      const subtitleLabel = document.createElement("label");
      subtitleLabel.textContent = "Subtitle";
      const subtitle = document.createElement("input");
      subtitle.maxLength = 240;
      subtitle.placeholder = defaults.subtitle;
      subtitle.value = String(translation.subtitle ?? defaults.subtitle);
      subtitle.dataset.boxSubtitle = "";
      subtitleLabel.append(subtitle);

      fields.append(titleLabel, subtitleLabel);
      panel.append(fields);
      localePanels.append(panel);
    }
    productBoxHeadings.append(header, localePanels);
  }

  function createProductBoxRow(item = {}, position = 0, totalCount = 1) {
    const row = document.createElement("fieldset");
    row.className = "product-quick-fact-row product-box-row";
    row.dataset.boxIndex = String(position);

    const header = document.createElement("div");
    header.className = "product-quick-fact-header";
    const number = document.createElement("span");
    number.className = "product-quick-fact-number";
    number.textContent = `Item ${position + 1}`;
    const iconLabel = document.createElement("label");
    iconLabel.className = "product-quick-fact-icon-field";
    iconLabel.append(document.createTextNode("Icon"));
    const iconSelect = document.createElement("select");
    iconSelect.dataset.boxIcon = "";
    const selectedIcon = productBoxItemIcons.some((entry) => entry.value === item.icon) ? item.icon : "package";
    for (const entry of productBoxItemIcons) {
      const option = document.createElement("option");
      option.value = entry.value;
      option.textContent = entry.label;
      option.selected = entry.value === selectedIcon;
      iconSelect.append(option);
    }
    iconLabel.append(iconSelect);

    const actions = document.createElement("div");
    actions.className = "product-quick-fact-actions";
    const createAction = (iconName, label, handler, disabled = false, danger = false) => {
      const button = document.createElement("button");
      button.type = "button";
      button.disabled = disabled;
      button.classList.toggle("admin-danger-button", danger);
      button.setAttribute("aria-label", label);
      button.title = label;
      button.innerHTML = `<i data-lucide="${iconName}" aria-hidden="true"></i>`;
      button.addEventListener("click", handler);
      return button;
    };
    actions.append(
      createAction("arrow-up", "Move item up", () => moveProductBoxItem(position, -1), position === 0),
      createAction("arrow-down", "Move item down", () => moveProductBoxItem(position, 1), position === totalCount - 1),
      createAction("trash-2", "Remove item", () => removeProductBoxItem(position), false, true),
    );
    header.append(number, iconLabel, actions);

    const localePanels = document.createElement("div");
    localePanels.className = "product-quick-fact-locales";
    const translations = item.translations && typeof item.translations === "object" ? item.translations : {};
    for (const language of languages) {
      const translation = translations[language] || {};
      const panel = document.createElement("div");
      panel.className = "product-quick-fact-locale-panel";
      panel.dataset.boxLocale = language;
      panel.dir = language === "ar" ? "rtl" : "ltr";
      panel.hidden = language !== activeProductLocale();

      const fields = document.createElement("div");
      fields.className = "product-quick-fact-fields";
      const nameField = document.createElement("label");
      nameField.textContent = "Item name";
      const nameInput = document.createElement("input");
      nameInput.maxLength = 120;
      nameInput.value = String(translation.name || "");
      nameInput.dataset.boxItemName = "";
      nameField.append(nameInput);

      const detailField = document.createElement("label");
      detailField.textContent = "Item description";
      const detailInput = document.createElement("input");
      detailInput.maxLength = 240;
      detailInput.value = String(translation.detail || "");
      detailInput.dataset.boxItemDetail = "";
      detailField.append(detailInput);

      fields.append(nameField, detailField);
      panel.append(fields);
      localePanels.append(panel);
    }

    row.append(header, localePanels);
    return row;
  }

  function readProductBox() {
    const headings = Object.fromEntries(languages.map((language) => {
      const panel = productBoxHeadings?.querySelector(`[data-box-locale="${language}"]`);
      return [language, {
        title: panel?.querySelector("[data-box-title]")?.value.trim() || "",
        subtitle: panel?.querySelector("[data-box-subtitle]")?.value.trim() || "",
      }];
    }));
    const items = [...(productBoxRows?.querySelectorAll(".product-box-row") || [])].map((row) => ({
      icon: row.querySelector("[data-box-icon]").value,
      translations: Object.fromEntries(languages.map((language) => {
        const panel = row.querySelector(`[data-box-locale="${language}"]`);
        return [language, {
          name: panel?.querySelector("[data-box-item-name]")?.value.trim() || "",
          detail: panel?.querySelector("[data-box-item-detail]")?.value.trim() || "",
        }];
      })),
    }));
    return { headings, items };
  }

  function renderProductBox(config = defaultProductBoxConfig) {
    renderProductBoxHeadings(config?.headings || defaultProductBoxConfig.headings);
    const items = Array.isArray(config?.items) ? config.items : defaultProductBoxConfig.items;
    productBoxRows?.replaceChildren(...items.map((item, index) => createProductBoxRow(item, index, items.length)));
    window.lucide?.createIcons();
  }

  function setProductBox(product) {
    const feedback = $("#product-box-feedback");
    if (feedback) {
      feedback.hidden = true;
      feedback.textContent = "";
    }
    const configured = product?.product_option_values?._in_the_box;
    if (configured && typeof configured === "object") {
      renderProductBox({
        headings: configured.headings || defaultProductBoxConfig.headings,
        items: Array.isArray(configured.items) ? configured.items : defaultProductBoxConfig.items,
      });
      return;
    }
    renderProductBox(structuredClone(defaultProductBoxConfig));
  }

  function addProductBoxItem() {
    const current = readProductBox();
    const index = current.items.length;
    current.items.push({
      icon: "package",
      translations: Object.fromEntries(languages.map((language) => [language, { name: "", detail: "" }])),
    });
    const locale = activeProductLocale();
    renderProductBox(current);
    setLocale(locale);
    productBoxRows?.querySelector(`[data-box-index="${index}"] [data-box-locale="${locale}"] [data-box-item-name]`)?.focus();
  }

  function removeProductBoxItem(index) {
    const current = readProductBox();
    current.items.splice(index, 1);
    const locale = activeProductLocale();
    renderProductBox(current);
    setLocale(locale);
  }

  function moveProductBoxItem(index, offset) {
    const current = readProductBox();
    const destination = index + offset;
    if (destination < 0 || destination >= current.items.length) return;
    [current.items[index], current.items[destination]] = [current.items[destination], current.items[index]];
    const locale = activeProductLocale();
    renderProductBox(current);
    setLocale(locale);
  }

  async function translateProductBox() {
    const feedback = $("#product-box-feedback");
    const btn = $("#translate-product-box");
    const current = readProductBox();
    const enHeading = current.headings.en || {};
    const hasItems = current.items.some((item) => item.translations?.en?.name || item.translations?.en?.detail);
    if (!enHeading.title && !enHeading.subtitle && !hasItems) {
      feedback.textContent = "Enter English headings or box items before translating.";
      feedback.hidden = false;
      return;
    }
    btn.disabled = true;
    feedback.textContent = "Translating What’s in the box with Azure…";
    feedback.hidden = false;
    try {
      if (enHeading.title || enHeading.subtitle) {
        const { data, error } = await client.functions.invoke("translate-high-refresh", {
          body: {
            source: { title: enHeading.title || "", text: enHeading.subtitle || "", eyebrow: "", badge: "" },
            translations: {},
          },
        });
        if (error) throw error;
        if (data?.translations) {
          for (const lang of ["ar", "fr", "es", "zh"]) {
            current.headings[lang] = {
              title: data.translations[lang]?.title || current.headings[lang]?.title || "",
              subtitle: data.translations[lang]?.text || current.headings[lang]?.subtitle || "",
            };
          }
        }
      }
      for (const item of current.items) {
        const en = item.translations?.en || {};
        if (!en.name && !en.detail) continue;
        const { data, error } = await client.functions.invoke("translate-high-refresh", {
          body: {
            source: { title: en.name || "", text: en.detail || "", eyebrow: "", badge: "" },
            translations: {},
          },
        });
        if (error) throw error;
        if (data?.translations) {
          for (const lang of ["ar", "fr", "es", "zh"]) {
            item.translations[lang] = {
              name: data.translations[lang]?.title || item.translations[lang]?.name || "",
              detail: data.translations[lang]?.text || item.translations[lang]?.detail || "",
            };
          }
        }
      }
      const locale = activeProductLocale();
      renderProductBox(current);
      setLocale(locale);
      feedback.textContent = "Translations generated for all 4 languages (AR / FR / ES / ZH). Click Save changes to apply.";
    } catch (error) {
      feedback.textContent = error.message || "Could not translate What’s in the box fields.";
    } finally {
      btn.disabled = false;
    }
  }

  function renderProductFaqHeadings(headings = defaultProductFaqConfig.headings) {
    if (!productFaqHeadings) return;
    productFaqHeadings.replaceChildren();
    const header = document.createElement("div");
    header.className = "product-quick-fact-header";
    const number = document.createElement("span");
    number.className = "product-quick-fact-number";
    number.textContent = "Section heading";
    header.append(number);

    const localePanels = document.createElement("div");
    localePanels.className = "product-quick-fact-locales";
    for (const language of languages) {
      const defaults = defaultProductFaqConfig.headings[language] || defaultProductFaqConfig.headings.en;
      const translation = headings?.[language] || {};
      const panel = document.createElement("div");
      panel.className = "product-quick-fact-locale-panel";
      panel.dataset.faqLocale = language;
      panel.dir = language === "ar" ? "rtl" : "ltr";
      panel.hidden = language !== activeProductLocale();

      const fields = document.createElement("div");
      fields.className = "product-quick-fact-fields is-single-field";
      const titleLabel = document.createElement("label");
      titleLabel.textContent = "FAQ card heading";
      const title = document.createElement("input");
      title.maxLength = 160;
      title.placeholder = defaults.title;
      title.value = String(translation.title ?? defaults.title);
      title.dataset.faqTitle = "";
      titleLabel.append(title);

      fields.append(titleLabel);
      panel.append(fields);
      localePanels.append(panel);
    }
    productFaqHeadings.append(header, localePanels);
  }

  function createProductFaqRow(item = {}, position = 0, totalCount = 1) {
    const row = document.createElement("fieldset");
    row.className = "product-quick-fact-row product-faq-row";
    row.dataset.faqIndex = String(position);

    const header = document.createElement("div");
    header.className = "product-quick-fact-header";
    const number = document.createElement("span");
    number.className = "product-quick-fact-number";
    number.textContent = `Question ${position + 1}`;
    const spacer = document.createElement("span");

    const actions = document.createElement("div");
    actions.className = "product-quick-fact-actions";
    const createAction = (iconName, label, handler, disabled = false, danger = false) => {
      const button = document.createElement("button");
      button.type = "button";
      button.disabled = disabled;
      button.classList.toggle("admin-danger-button", danger);
      button.setAttribute("aria-label", label);
      button.title = label;
      button.innerHTML = `<i data-lucide="${iconName}" aria-hidden="true"></i>`;
      button.addEventListener("click", handler);
      return button;
    };
    actions.append(
      createAction("arrow-up", "Move question up", () => moveProductFaqItem(position, -1), position === 0),
      createAction("arrow-down", "Move question down", () => moveProductFaqItem(position, 1), position === totalCount - 1),
      createAction("trash-2", "Remove question", () => removeProductFaqItem(position), false, true),
    );
    header.append(number, spacer, actions);

    const localePanels = document.createElement("div");
    localePanels.className = "product-quick-fact-locales";
    const translations = item.translations && typeof item.translations === "object" ? item.translations : {};
    for (const language of languages) {
      const translation = translations[language] || {};
      const panel = document.createElement("div");
      panel.className = "product-quick-fact-locale-panel";
      panel.dataset.faqLocale = language;
      panel.dir = language === "ar" ? "rtl" : "ltr";
      panel.hidden = language !== activeProductLocale();

      const fields = document.createElement("div");
      fields.className = "product-quick-fact-fields";
      const questionField = document.createElement("label");
      questionField.textContent = "Question";
      const questionInput = document.createElement("input");
      questionInput.maxLength = 220;
      questionInput.value = String(translation.q || "");
      questionInput.dataset.faqQuestion = "";
      questionField.append(questionInput);

      const answerField = document.createElement("label");
      answerField.textContent = "Answer";
      const answerInput = document.createElement("textarea");
      answerInput.rows = 2;
      answerInput.maxLength = 600;
      answerInput.value = String(translation.a || "");
      answerInput.dataset.faqAnswer = "";
      answerField.append(answerInput);

      fields.append(questionField, answerField);
      panel.append(fields);
      localePanels.append(panel);
    }

    row.append(header, localePanels);
    return row;
  }

  function readProductFaq() {
    const headings = Object.fromEntries(languages.map((language) => {
      const panel = productFaqHeadings?.querySelector(`[data-faq-locale="${language}"]`);
      return [language, {
        title: panel?.querySelector("[data-faq-title]")?.value.trim() || "",
      }];
    }));
    const items = [...(productFaqRows?.querySelectorAll(".product-faq-row") || [])].map((row) => ({
      translations: Object.fromEntries(languages.map((language) => {
        const panel = row.querySelector(`[data-faq-locale="${language}"]`);
        return [language, {
          q: panel?.querySelector("[data-faq-question]")?.value.trim() || "",
          a: panel?.querySelector("[data-faq-answer]")?.value.trim() || "",
        }];
      })),
    }));
    return { headings, items };
  }

  function renderProductFaq(config = defaultProductFaqConfig) {
    renderProductFaqHeadings(config?.headings || defaultProductFaqConfig.headings);
    const items = Array.isArray(config?.items) ? config.items : defaultProductFaqConfig.items;
    productFaqRows?.replaceChildren(...items.map((item, index) => createProductFaqRow(item, index, items.length)));
    window.lucide?.createIcons();
  }

  function setProductFaq(product) {
    const feedback = $("#product-faq-feedback");
    if (feedback) {
      feedback.hidden = true;
      feedback.textContent = "";
    }
    const configured = product?.product_option_values?._faqs;
    if (configured && typeof configured === "object") {
      renderProductFaq({
        headings: configured.headings || defaultProductFaqConfig.headings,
        items: Array.isArray(configured.items) ? configured.items : defaultProductFaqConfig.items,
      });
      return;
    }
    renderProductFaq(structuredClone(defaultProductFaqConfig));
  }

  function addProductFaqItem() {
    const current = readProductFaq();
    const index = current.items.length;
    current.items.push({
      translations: Object.fromEntries(languages.map((language) => [language, { q: "", a: "" }])),
    });
    const locale = activeProductLocale();
    renderProductFaq(current);
    setLocale(locale);
    productFaqRows?.querySelector(`[data-faq-index="${index}"] [data-faq-locale="${locale}"] [data-faq-question]`)?.focus();
  }

  function removeProductFaqItem(index) {
    const current = readProductFaq();
    current.items.splice(index, 1);
    const locale = activeProductLocale();
    renderProductFaq(current);
    setLocale(locale);
  }

  function moveProductFaqItem(index, offset) {
    const current = readProductFaq();
    const destination = index + offset;
    if (destination < 0 || destination >= current.items.length) return;
    [current.items[index], current.items[destination]] = [current.items[destination], current.items[index]];
    const locale = activeProductLocale();
    renderProductFaq(current);
    setLocale(locale);
  }

  async function translateProductFaq() {
    const feedback = $("#product-faq-feedback");
    const btn = $("#translate-product-faq");
    const current = readProductFaq();
    const enHeading = current.headings.en || {};
    const hasItems = current.items.some((item) => item.translations?.en?.q || item.translations?.en?.a);
    if (!enHeading.title && !hasItems) {
      feedback.textContent = "Enter an English heading or FAQ item before translating.";
      feedback.hidden = false;
      return;
    }
    btn.disabled = true;
    feedback.textContent = "Translating Frequently Asked Questions with Azure…";
    feedback.hidden = false;
    try {
      if (enHeading.title) {
        const { data, error } = await client.functions.invoke("translate-high-refresh", {
          body: {
            source: { title: enHeading.title || "", text: "", eyebrow: "", badge: "" },
            translations: {},
          },
        });
        if (error) throw error;
        if (data?.translations) {
          for (const lang of ["ar", "fr", "es", "zh"]) {
            current.headings[lang] = {
              title: data.translations[lang]?.title || current.headings[lang]?.title || "",
            };
          }
        }
      }
      for (const item of current.items) {
        const en = item.translations?.en || {};
        if (!en.q && !en.a) continue;
        const { data, error } = await client.functions.invoke("translate-high-refresh", {
          body: {
            source: { title: en.q || "", text: en.a || "", eyebrow: "", badge: "" },
            translations: {},
          },
        });
        if (error) throw error;
        if (data?.translations) {
          for (const lang of ["ar", "fr", "es", "zh"]) {
            item.translations[lang] = {
              q: data.translations[lang]?.title || item.translations[lang]?.q || "",
              a: data.translations[lang]?.text || item.translations[lang]?.a || "",
            };
          }
        }
      }
      const locale = activeProductLocale();
      renderProductFaq(current);
      setLocale(locale);
      feedback.textContent = "Translations generated for all 4 languages (AR / FR / ES / ZH). Click Save changes to apply.";
    } catch (error) {
      feedback.textContent = error.message || "Could not translate FAQ fields.";
    } finally {
      btn.disabled = false;
    }
  }

  function createProductBenefitRow(benefit, index) {
    const row = document.createElement("fieldset");
    row.className = "product-benefit-row";
    row.dataset.productBenefitIndex = String(index);
    const legend = document.createElement("legend");
    legend.textContent = `Benefit ${index + 1}`;
    const iconLabel = document.createElement("label");
    iconLabel.className = "product-benefit-icon-field";
    iconLabel.textContent = "Lucide icon";
    const iconSelect = document.createElement("select");
    iconSelect.dataset.productBenefitIcon = "";
    for (const [iconName, iconLabelText] of productBenefitIconOptions) {
      const option = document.createElement("option");
      option.value = iconName;
      option.textContent = `${iconLabelText} (${iconName})`;
      option.selected = benefit.icon === iconName;
      iconSelect.append(option);
    }
    iconLabel.append(iconSelect);
    const locales = document.createElement("div");
    locales.className = "product-benefit-locales";
    for (const language of languages) {
      const localePanel = document.createElement("div");
      localePanel.className = "product-benefit-locale";
      localePanel.dataset.benefitLocale = language;
      localePanel.hidden = language !== "en";
      if (language === "ar") localePanel.dir = "rtl";
      const titleLabel = document.createElement("label");
      titleLabel.textContent = "Title";
      const titleInput = document.createElement("input");
      titleInput.type = "text";
      titleInput.maxLength = 120;
      titleInput.required = language === "en";
      titleInput.dataset.productBenefitTitle = "";
      titleInput.value = benefit.title_translations?.[language] || benefit.title_translations?.en || "";
      titleLabel.append(titleInput);
      const descriptionLabel = document.createElement("label");
      descriptionLabel.textContent = "Description";
      const descriptionInput = document.createElement("textarea");
      descriptionInput.rows = 2;
      descriptionInput.maxLength = 240;
      descriptionInput.required = language === "en";
      descriptionInput.dataset.productBenefitDescription = "";
      descriptionInput.value = benefit.description_translations?.[language] || benefit.description_translations?.en || "";
      descriptionLabel.append(descriptionInput);
      localePanel.append(titleLabel, descriptionLabel);
      locales.append(localePanel);
    }
    row.append(legend, iconLabel, locales);
    return row;
  }

  function renderProductBenefits(benefits = []) {
    const values = Array.from({ length: 3 }, (_, index) => {
      const benefit = benefits[index] || defaultProductBenefits[index];
      return {
        ...defaultProductBenefits[index],
        ...benefit,
        title_translations: {
          ...defaultProductBenefits[index].title_translations,
          ...(benefit.title_translations || {}),
        },
        description_translations: {
          ...defaultProductBenefits[index].description_translations,
          ...(benefit.description_translations || {}),
        },
      };
    });
    productBenefitRows.replaceChildren(...values.map(createProductBenefitRow));
    window.lucide?.createIcons();
  }

  function updateProductDetailImageOrder() {
    const rows = [...productDetailImageRows.querySelectorAll(".product-detail-image-row")];
    const addButton = $("#add-product-detail-image");
    addButton.disabled = rows.length >= 10;
    addButton.title = rows.length >= 10 ? "Maximum 10 images" : "Add image";
    $("#product-detail-image-count").textContent = `${rows.length} / 10 images`;
    rows.forEach((row, index) => {
      row.querySelector("legend").textContent = `Detail image ${index + 1}`;
      row.querySelector('[data-detail-image-move="-1"]').disabled = index === 0;
      row.querySelector('[data-detail-image-move="1"]').disabled = index === rows.length - 1;
    });
  }

  function createProductDetailImageRow(image = {}) {
    const row = document.createElement("fieldset");
    row.className = "product-detail-image-row";
    row.dataset.imageId = image.id || "";
    row.dataset.storagePath = image.storage_path || "";
    row.dataset.originalStoragePath = image.storage_path || "";
    const legend = document.createElement("legend");
    const preview = document.createElement("div");
    preview.className = "product-detail-image-preview";
    const previewImage = document.createElement("img");
    previewImage.alt = "";
    previewImage.hidden = true;
    preview.append(previewImage);
    const previewUrl = image.public_url || (image.storage_path
      ? client.storage.from("product-images").getPublicUrl(image.storage_path).data.publicUrl
      : image.image_url || "");
    if (previewUrl) {
      previewImage.src = previewUrl;
      previewImage.hidden = false;
    }

    const fields = document.createElement("div");
    fields.className = "product-detail-image-fields";
    const urlLabel = document.createElement("label");
    urlLabel.textContent = "Image URL";
    const urlInput = document.createElement("input");
    urlInput.type = "url";
    urlInput.placeholder = "https://…";
    urlInput.dataset.detailImageUrl = "";
    urlInput.value = image.image_url || "";
    urlLabel.append(urlInput);
    const fileLabel = document.createElement("label");
    fileLabel.textContent = "Or upload image";
    const fileInput = document.createElement("input");
    fileInput.type = "file";
    fileInput.accept = "image/png,image/jpeg,image/webp";
    fileInput.dataset.detailImageFile = "";
    fileLabel.append(fileInput);
    fields.append(urlLabel, fileLabel);

    const actions = document.createElement("div");
    actions.className = "product-detail-image-actions";
    for (const [direction, iconName, label] of [
      ["-1", "arrow-up", "Move image up"],
      ["1", "arrow-down", "Move image down"],
    ]) {
      const button = document.createElement("button");
      button.type = "button";
      button.dataset.detailImageMove = direction;
      button.setAttribute("aria-label", label);
      button.title = label;
      button.innerHTML = `<i data-lucide="${iconName}" aria-hidden="true"></i>`;
      button.addEventListener("click", () => {
        const neighbor = direction === "-1" ? row.previousElementSibling : row.nextElementSibling;
        if (!neighbor) return;
        if (direction === "-1") neighbor.before(row);
        else neighbor.after(row);
        updateProductDetailImageOrder();
      });
      actions.append(button);
    }
    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "admin-danger-button";
    remove.setAttribute("aria-label", "Remove detail image");
    remove.title = "Remove image";
    remove.innerHTML = '<i data-lucide="trash-2" aria-hidden="true"></i>';
    remove.addEventListener("click", () => {
      if (preview.dataset.objectUrl) URL.revokeObjectURL(preview.dataset.objectUrl);
      row.remove();
      updateProductDetailImageOrder();
    });
    actions.append(remove);

    const showPreview = (source, objectUrl = false) => {
      if (preview.dataset.objectUrl) URL.revokeObjectURL(preview.dataset.objectUrl);
      delete preview.dataset.objectUrl;
      previewImage.hidden = !source;
      if (!source) {
        previewImage.removeAttribute("src");
        return;
      }
      previewImage.src = source;
      if (objectUrl) preview.dataset.objectUrl = source;
    };
    urlInput.addEventListener("input", () => {
      row.dataset.storagePath = "";
      fileInput.value = "";
      showPreview(urlInput.value.trim());
    });
    fileInput.addEventListener("change", () => {
      row.dataset.storagePath = "";
      urlInput.value = "";
      const file = fileInput.files?.[0];
      showPreview(file ? URL.createObjectURL(file) : "", Boolean(file));
    });

    row.append(legend, preview, fields, actions);
    return row;
  }

  function renderProductDetailImages(images = []) {
    productDetailImageRows.replaceChildren(...images.map(createProductDetailImageRow));
    updateProductDetailImageOrder();
    window.lucide?.createIcons();
  }

  function addProductDetailImageRow() {
    if (productDetailImageRows.querySelectorAll(".product-detail-image-row").length >= 10) {
      showProductError("A product can have up to 10 detail images.");
      return;
    }
    const row = createProductDetailImageRow();
    productDetailImageRows.append(row);
    updateProductDetailImageOrder();
    window.lucide?.createIcons();
    row.querySelector("[data-detail-image-url]").focus();
  }

  function readProductDetailImages() {
    return [...productDetailImageRows.querySelectorAll(".product-detail-image-row")]
      .map((row) => ({
        id: row.dataset.imageId || null,
        imageUrl: row.querySelector("[data-detail-image-url]").value.trim(),
        file: row.querySelector("[data-detail-image-file]").files?.[0] || null,
        storagePath: row.dataset.storagePath || null,
      }))
      .filter((image) => image.imageUrl || image.file || image.storagePath);
  }

  function updateProductGalleryImageOrder() {
    const rows = [...productGalleryImageRows.querySelectorAll(".product-gallery-image-row")];
    $("#product-gallery-image-count").textContent = `${rows.length} additional image${rows.length === 1 ? "" : "s"}`;
    rows.forEach((row, index) => {
      row.querySelector("legend").textContent = `Gallery image ${index + 1}`;
    });
  }

  function createProductGalleryImageRow(image = {}) {
    const row = document.createElement("fieldset");
    row.className = "product-detail-image-row product-gallery-image-row";
    row.dataset.imageId = image.id || "";
    row.dataset.storagePath = image.storage_path || "";
    row.dataset.sortOrder = image.sort_order === undefined ? "" : String(image.sort_order);
    const legend = document.createElement("legend");
    const preview = document.createElement("div");
    preview.className = "product-detail-image-preview";
    const previewImage = document.createElement("img");
    previewImage.alt = "";
    previewImage.hidden = true;
    preview.append(previewImage);
    const previewUrl = image.storage_path
      ? client.storage.from("product-images").getPublicUrl(image.storage_path).data.publicUrl
      : image.image_url || "";
    if (previewUrl) {
      previewImage.src = previewUrl;
      previewImage.hidden = false;
    }

    const fields = document.createElement("div");
    fields.className = "product-detail-image-fields";
    const urlLabel = document.createElement("label");
    urlLabel.textContent = "Image URL";
    const urlInput = document.createElement("input");
    urlInput.type = "url";
    urlInput.placeholder = "https://…";
    urlInput.dataset.galleryImageUrl = "";
    urlInput.value = image.image_url || "";
    urlLabel.append(urlInput);
    const fileLabel = document.createElement("label");
    fileLabel.textContent = "Or upload image";
    const fileInput = document.createElement("input");
    fileInput.type = "file";
    fileInput.accept = "image/png,image/jpeg,image/webp";
    fileInput.dataset.galleryImageFile = "";
    fileLabel.append(fileInput);
    fields.append(urlLabel, fileLabel);

    const actions = document.createElement("div");
    actions.className = "product-detail-image-actions";
    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "admin-danger-button";
    remove.setAttribute("aria-label", "Remove gallery image");
    remove.title = "Remove image";
    remove.innerHTML = '<i data-lucide="trash-2" aria-hidden="true"></i>';
    remove.addEventListener("click", () => {
      if (preview.dataset.objectUrl) URL.revokeObjectURL(preview.dataset.objectUrl);
      row.remove();
      updateProductGalleryImageOrder();
    });
    actions.append(remove);

    const showPreview = (source, objectUrl = false) => {
      if (preview.dataset.objectUrl) URL.revokeObjectURL(preview.dataset.objectUrl);
      delete preview.dataset.objectUrl;
      previewImage.hidden = !source;
      if (!source) {
        previewImage.removeAttribute("src");
        return;
      }
      previewImage.src = source;
      if (objectUrl) preview.dataset.objectUrl = source;
    };
    urlInput.addEventListener("input", () => {
      row.dataset.storagePath = "";
      fileInput.value = "";
      showPreview(urlInput.value.trim());
    });
    fileInput.addEventListener("change", () => {
      row.dataset.storagePath = "";
      urlInput.value = "";
      const file = fileInput.files?.[0];
      showPreview(file ? URL.createObjectURL(file) : "", Boolean(file));
    });

    row.append(legend, preview, fields, actions);
    return row;
  }

  function renderProductGalleryImages(images = []) {
    const orderedImages = images.slice().sort((left, right) => Number(left.sort_order) - Number(right.sort_order));
    productGalleryImageRows.replaceChildren(...orderedImages.map(createProductGalleryImageRow));
    updateProductGalleryImageOrder();
    window.lucide?.createIcons();
  }

  function addProductGalleryImageRow() {
    const row = createProductGalleryImageRow();
    productGalleryImageRows.append(row);
    updateProductGalleryImageOrder();
    window.lucide?.createIcons();
    row.querySelector("[data-gallery-image-url]").focus();
  }

  function readProductGalleryImages() {
    return [...productGalleryImageRows.querySelectorAll(".product-gallery-image-row")]
      .map((row) => ({
        id: row.dataset.imageId || null,
        imageUrl: row.querySelector("[data-gallery-image-url]").value.trim(),
        file: row.querySelector("[data-gallery-image-file]").files?.[0] || null,
        storagePath: row.dataset.storagePath || null,
        sortOrder: row.dataset.sortOrder ? Number(row.dataset.sortOrder) : null,
      }))
      .filter((image) => image.imageUrl || image.file || image.storagePath);
  }

  function canonicalOptionValue(group, value) {
    const normalized = String(value ?? "").trim();
    if (group !== "color") return normalized;
    return productColorPalette.find(([colorValue, label]) =>
      [colorValue, label].some((candidate) => candidate.toLowerCase() === normalized.toLowerCase()),
    )?.[0] || normalized;
  }

  function optionValuesForVariant(variant) {
    const values = variant.option_values && Object.keys(variant.option_values).length
      ? variant.option_values
      : variant.option_group && variant.option_value
        ? { [variant.option_group]: variant.option_value }
        : {};
    return Object.fromEntries(productOptionGroups
      .filter((group) => values[group])
      .map((group) => [group, canonicalOptionValue(group, values[group])]));
  }

  function optionCombinationSignature(optionValues) {
    return JSON.stringify(Object.fromEntries(productOptionGroups
      .filter((group) => optionValues[group])
      .map((group) => [group, canonicalOptionValue(group, optionValues[group])]))) ;
  }

  function productOptionValues(product) {
    if (product?.product_option_values && Object.keys(product.product_option_values).length) {
      return Object.fromEntries(productOptionGroups.map((group) => [
        group,
        (product.product_option_values[group] || []).map((value) => canonicalOptionValue(group, value)),
      ]));
    }
    const values = {};
    for (const variant of product?.variants || []) {
      for (const [group, value] of Object.entries(optionValuesForVariant(variant))) {
        const normalized = canonicalOptionValue(group, value);
        if (productOptionGroups.includes(group) && !values[group]?.includes(normalized)) {
          (values[group] ||= []).push(normalized);
        }
      }
    }
    return values;
  }

  function displayOptionCombination(optionValues, language = "en") {
    return productOptionGroups.flatMap((group) => {
      const value = optionValues[group];
      if (!value) return [];
      const displayedValue = group === "color"
        ? productColorPalette.find(([colorValue]) => colorValue === value)?.[1] || value
        : value;
      const groupLabel = productOptionGroupLabels[language]?.[group] || productOptionGroupLabels.en[group];
      return [`${groupLabel}: ${displayedValue}`];
    }).join(" · ");
  }

  function createProductCombinationRow(optionValues, variant = {}, basePrice = 0) {
    const values = Object.fromEntries(productOptionGroups
      .filter((group) => optionValues[group])
      .map((group) => [group, canonicalOptionValue(group, optionValues[group])]));
    const row = document.createElement("fieldset");
    row.className = "product-combination-row";
    row.dataset.optionValues = optionCombinationSignature(values);
    row.dataset.variantKey = variant.variant_key || "";
    const legend = document.createElement("legend");
    legend.textContent = displayOptionCombination(values) || "Combination";
    const fields = document.createElement("div");
    fields.className = "product-combination-fields";
    const createInput = (labelText, value, datasetName, type = "text", attributes = {}) => {
      const label = document.createElement("label");
      label.textContent = labelText;
      const input = document.createElement("input");
      input.type = type;
      input.dataset[datasetName] = "";
      input.value = value ?? "";
      for (const [key, attributeValue] of Object.entries(attributes)) input.setAttribute(key, attributeValue);
      label.append(input);
      return label;
    };
    const hasFinalPrice = Object.hasOwn(variant, "final_price");
    const currentFinalPrice = hasFinalPrice
      ? variant.final_price ?? ""
      : variant.variant_key ? Number(basePrice) + (Number(variant.price_adjustment) || 0) : "";
    const priceLabel = createInput(`Final price (${productForm.elements.currency.value || "SAR"})`, currentFinalPrice, "combinationPrice", "number", { min: "0", step: "0.01", placeholder: "Base price" });
    priceLabel.dataset.combinationPriceLabel = "";
    fields.append(
      priceLabel,
      createInput("SKU", variant.sku, "combinationSku", "text", { maxlength: "80" }),
      createInput("Stock quantity", Object.hasOwn(variant, "stock_quantity") ? variant.stock_quantity ?? "" : 0, "combinationStock", "number", { min: "0", step: "1", placeholder: "Unlimited" }),
    );
    const activeLabel = document.createElement("label");
    activeLabel.className = "product-combination-active";
    const active = document.createElement("input");
    active.type = "checkbox";
    active.dataset.combinationActive = "";
    active.checked = variant.is_active !== false;
    activeLabel.append(active, document.createTextNode("Available"));
    row.append(legend, fields, activeLabel);
    return row;
  }

  function renderProductOptions(product = null) {
    const values = productOptionValues(product);
    for (const group of ["size", "storage", "material"]) {
      $(`[data-option-values="${group}"]`).value = (values[group] || []).join("\n");
      renderProductOptionChips(group);
    }
    const selectedColors = new Set(values.color || []);
    productColorPaletteElement.replaceChildren(...productColorPalette.map(([value, label, hex]) => {
      const colorLabel = document.createElement("label");
      colorLabel.className = "product-color-option";
      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.dataset.productColor = "";
      checkbox.value = value;
      checkbox.checked = selectedColors.has(value);
      const sample = document.createElement("span");
      sample.className = "product-color-swatch";
      sample.style.setProperty("--option-color", hex);
      const text = document.createElement("span");
      text.className = "product-color-label";
      text.textContent = label;
      colorLabel.append(checkbox, sample, text);
      return colorLabel;
    }));
    const basePrice = Number(productForm.elements.price.value) || 0;
    productCombinationRows.replaceChildren(...(product?.variants || []).map((variant) =>
      createProductCombinationRow(optionValuesForVariant(variant), variant, basePrice),
    ));
    productCombinationRows.dataset.optionSignature = JSON.stringify(readProductOptionValues());
  }

  function productOptionEntries(group) {
    return $(`[data-option-values="${group}"]`).value
      .split("\n")
      .map((value) => value.trim())
      .filter(Boolean);
  }

  function renderProductOptionChips(group) {
    const container = $(`[data-option-chips="${group}"]`);
    if (!container) return;
    const values = productOptionEntries(group);
    container.replaceChildren(...values.map((value) => {
      const chip = document.createElement("span");
      chip.className = "product-option-chip";
      const text = document.createElement("span");
      text.textContent = value;
      const remove = document.createElement("button");
      remove.type = "button";
      remove.className = "product-option-chip-remove";
      remove.setAttribute("aria-label", `Remove ${value} ${group}`);
      remove.title = `Remove ${value}`;
      remove.innerHTML = '<i data-lucide="x" aria-hidden="true"></i>';
      remove.addEventListener("click", () => {
        setProductOptionEntries(group, productOptionEntries(group).filter((entry) => entry !== value));
      });
      chip.append(text, remove);
      return chip;
    }));
    window.lucide?.createIcons();
  }

  function setProductOptionEntries(group, values) {
    const uniqueValues = [...new Map(values
      .map((value) => String(value).trim())
      .filter(Boolean)
      .map((value) => [value.toLocaleLowerCase(), value])).values()];
    $(`[data-option-values="${group}"]`).value = uniqueValues.join("\n");
    renderProductOptionChips(group);
  }

  function addProductOptionValue(group) {
    const input = $(`[data-option-entry="${group}"]`);
    const value = input.value.trim().replace(/,+$/, "").trim();
    if (!value) return;
    const currentValues = productOptionEntries(group);
    if (!currentValues.some((entry) => entry.toLocaleLowerCase() === value.toLocaleLowerCase())) {
      setProductOptionEntries(group, [...currentValues, value]);
    }
    input.value = "";
    input.focus();
  }

  function readProductOptionValues() {
    const values = {};
    for (const group of productOptionGroups.filter((value) => value !== "color")) {
      const entriesByLowerCase = new Map();
      $(`[data-option-values="${group}"]`).value
        .split("\n").map((value) => value.trim()).filter(Boolean)
        .forEach((value) => entriesByLowerCase.set(value.toLocaleLowerCase(), value));
      const entries = [...entriesByLowerCase.values()];
      if (entries.length) values[group] = entries;
    }
    const colors = [...productColorPaletteElement.querySelectorAll("[data-product-color]:checked")]
      .map((input) => input.value);
    if (colors.length) values.color = colors;
    return Object.fromEntries(productOptionGroups.filter((group) => values[group]?.length)
      .map((group) => [group, values[group].map((value) => canonicalOptionValue(group, value))]));
  }

  function readExistingCombinationRow(row) {
    const priceText = row.querySelector("[data-combination-price]").value.trim();
    const stockText = row.querySelector("[data-combination-stock]").value.trim();
    return {
      row,
      optionValues: JSON.parse(row.dataset.optionValues || "{}"),
      finalPrice: priceText === "" ? null : Number(priceText),
      stockQuantity: stockText === "" ? null : Number(stockText),
      isActive: row.querySelector("[data-combination-active]").checked,
    };
  }

  function isCombinationSubset(source, target) {
    const sourceEntries = Object.entries(source);
    const targetEntries = Object.entries(target);
    const smaller = sourceEntries.length <= targetEntries.length ? sourceEntries : targetEntries;
    const larger = sourceEntries.length <= targetEntries.length ? target : source;
    return smaller.length > 0 && smaller.every(([group, value]) => larger[group] === value);
  }

  function generateProductCombinations() {
    showProductError("");
    const optionValues = readProductOptionValues();
    const dimensions = productOptionGroups.filter((group) => optionValues[group]?.length);
    if (!dimensions.length) {
      productCombinationRows.replaceChildren();
      productCombinationRows.dataset.optionSignature = JSON.stringify(optionValues);
      return true;
    }
    const combinationCount = dimensions.reduce((count, group) => count * optionValues[group].length, 1);
    if (combinationCount > 250) {
      showProductError("This selection creates more than 250 combinations. Reduce the selected values.");
      return;
    }
    const existingRows = [...productCombinationRows.querySelectorAll(".product-combination-row")]
      .map(readExistingCombinationRow);
    const combinations = [];
    const build = (position, combination) => {
      if (position === dimensions.length) {
        combinations.push({ ...combination });
        return;
      }
      const group = dimensions[position];
      for (const value of optionValues[group]) build(position + 1, { ...combination, [group]: value });
    };
    build(0, {});
    const exactRows = new Map(existingRows.map((entry) => [optionCombinationSignature(entry.optionValues), entry.row]));
    const matchingRows = combinations.map((combination) => existingRows.filter((entry) =>
      isCombinationSubset(entry.optionValues, combination) || isCombinationSubset(combination, entry.optionValues),
    ));
    const expansionCounts = new Map();
    combinations.forEach((combination, index) => {
      if (exactRows.has(optionCombinationSignature(combination)) || matchingRows[index].length !== 1) return;
      const source = matchingRows[index][0];
      if (Object.keys(source.optionValues).length < Object.keys(combination).length) {
        expansionCounts.set(source, (expansionCounts.get(source) || 0) + 1);
      }
    });
    const expansionIndices = new Map();
    const basePrice = Number(productForm.elements.price.value) || 0;
    const rows = combinations.map((combination, index) => {
      const signature = optionCombinationSignature(combination);
      const existing = exactRows.get(signature);
      if (existing) return existing;
      const sources = matchingRows[index];
      if (!sources.length) return createProductCombinationRow(combination, {}, basePrice);
      const sourcePrices = sources.map((source) => source.finalPrice);
      const samePrice = sourcePrices.every((value) => value === sourcePrices[0]);
      let stockQuantity = sources.some((source) => source.stockQuantity === null)
        ? null
        : sources.reduce((sum, source) => sum + (source.stockQuantity || 0), 0);
      let isActive = sources.some((source) => source.isActive);
      if (sources.length === 1) {
        const source = sources[0];
        const count = expansionCounts.get(source) || 1;
        const indexWithinExpansion = expansionIndices.get(source) || 0;
        expansionIndices.set(source, indexWithinExpansion + 1);
        if (stockQuantity !== null) {
          const each = Math.floor(stockQuantity / count);
          stockQuantity = each + (indexWithinExpansion < stockQuantity % count ? 1 : 0);
        }
        isActive = source.isActive;
      }
      return createProductCombinationRow(combination, {
        final_price: samePrice ? sourcePrices[0] : null,
        stock_quantity: stockQuantity,
        is_active: isActive,
      }, basePrice);
    });
    productCombinationRows.replaceChildren(...rows);
    productCombinationRows.dataset.optionSignature = JSON.stringify(optionValues);
    window.lucide?.createIcons();
    return true;
  }

  function readProductCombinations(slug, basePrice) {
    return [...productCombinationRows.querySelectorAll(".product-combination-row")].map((row, sortOrder) => {
      const optionValues = JSON.parse(row.dataset.optionValues || "{}");
      const groups = productOptionGroups.filter((group) => optionValues[group]);
      const label = displayOptionCombination(optionValues);
      const priceText = row.querySelector("[data-combination-price]").value.trim();
      const finalPrice = priceText === "" ? null : Number(priceText);
      const stockText = row.querySelector("[data-combination-stock]").value.trim();
      const stockQuantity = stockText === "" ? null : Number(stockText);
      if (!groups.length) throw new Error("Each combination needs at least one selected option.");
      if (finalPrice !== null && (!Number.isFinite(finalPrice) || finalPrice < 0)) throw new Error("Enter a valid final price for every combination.");
      if (stockQuantity !== null && (!Number.isInteger(stockQuantity) || stockQuantity < 0)) throw new Error("Stock quantities must be whole numbers greater than or equal to zero.");
      row.dataset.variantKey ||= `${slug}-${crypto.randomUUID()}`;
      return {
        variant_key: row.dataset.variantKey,
        product_slug: slug,
        option_group: groups.length === 1 ? groups[0] : "combination",
        option_value: label,
        option_values: optionValues,
        option_label_translations: Object.fromEntries(languages.map((language) => [language, displayOptionCombination(optionValues, language)])),
        sku: row.querySelector("[data-combination-sku]").value.trim() || null,
        final_price: finalPrice,
        price_adjustment: finalPrice === null ? 0 : finalPrice - basePrice,
        stock_quantity: stockQuantity,
        is_active: row.querySelector("[data-combination-active]").checked,
        sort_order: sortOrder,
      };
    });
  }

  function addProductSpecification() {
    const englishPanel = $('[data-specification-locale="en"]');
    const positions = [...englishPanel.querySelectorAll("[data-specification-index]")]
      .map((row) => Number(row.dataset.specificationIndex));
    const nextPosition = Math.max(-1, ...positions) + 1;
    for (const language of languages) {
      $(`[data-specification-locale="${language}"]`).append(createProductSpecificationRow(language, {}, nextPosition));
    }
    window.lucide?.createIcons();
    $(`[data-specification-locale="en"] [data-specification-index="${nextPosition}"] [data-specification-title]`)?.focus();
  }

  function setProductTranslations(product, features = [], specifications = [], benefits = []) {
    for (const language of ["en", "fr", "es", "zh", "ar"]) {
      productForm.elements[`name_${language}`].value = product?.name_translations?.[language] || "";
      productForm.elements[`description_${language}`].value = product?.description_translations?.[language] || "";
      productForm.elements[`features_${language}`].value = features
        .filter((feature) => feature.language_code === language)
        .sort((a, b) => a.position - b.position)
        .map((feature) => feature.content)
        .join("\n");
    }
    renderProductSpecifications(specifications);
    renderProductBenefits(benefits.length ? benefits : product?.product_benefits || []);
    renderProductOptions(product);
  }

  function translationInputName(column, language) {
    return `${column.replace(/_translations$/, "")}_${language}`;
  }

  function setLocale(locale) {
    $$('[data-locale-tab]').forEach((button) => {
      const active = button.dataset.localeTab === locale;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-selected", String(active));
    });
    $$('[data-locale-panel]').forEach((panel) => {
      panel.hidden = panel.dataset.localePanel !== locale;
      panel.classList.toggle("is-active", !panel.hidden);
    });
    $$('[data-specification-locale]').forEach((panel) => {
      panel.hidden = panel.dataset.specificationLocale !== locale;
    });
    $$('[data-benefit-locale]').forEach((panel) => {
      panel.hidden = panel.dataset.benefitLocale !== locale;
    });
    $$('[data-quick-fact-locale]').forEach((panel) => {
      panel.hidden = panel.dataset.quickFactLocale !== locale;
    });
    $$('[data-performance-locale]').forEach((panel) => {
      panel.hidden = panel.dataset.performanceLocale !== locale;
    });
    $$('[data-box-locale]').forEach((panel) => {
      panel.hidden = panel.dataset.boxLocale !== locale;
    });
    $$('[data-faq-locale]').forEach((panel) => {
      panel.hidden = panel.dataset.faqLocale !== locale;
    });
    renderProductQuickFactPreview();
  }

  function bindProductEditorNavigation() {
    const content = $("#product-editor-content");
    const buttons = $$('[data-product-editor-target]');
    const sections = buttons.map((button) => document.getElementById(button.dataset.productEditorTarget)).filter(Boolean);
    const setActive = (sectionId) => {
      buttons.forEach((button) => {
        const active = button.dataset.productEditorTarget === sectionId;
        button.classList.toggle("is-active", active);
        if (active) button.setAttribute("aria-current", "location");
        else button.removeAttribute("aria-current");
      });
    };
    const updateActive = () => {
      if (!content || !sections.length) return;
      const top = content.getBoundingClientRect().top + 112;
      let activeSection = sections[0];
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= top) activeSection = section;
      }
      if (content.scrollTop + content.clientHeight >= content.scrollHeight - 2) {
        activeSection = sections[sections.length - 1];
      }
      setActive(activeSection.id);
    };
    buttons.forEach((button) => button.addEventListener("click", () => {
      const section = document.getElementById(button.dataset.productEditorTarget);
      if (!section || !content) return;
      const top = section.getBoundingClientRect().top - content.getBoundingClientRect().top + content.scrollTop - 18;
      content.scrollTo({
        top: Math.max(0, top),
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      });
      setActive(section.id);
    }));
    content?.addEventListener("scroll", updateActive, { passive: true });
    updateActive();
  }

  function resetProductEditorNavigation() {
    const content = $("#product-editor-content");
    if (content) content.scrollTop = 0;
    const firstSection = $$("[data-product-editor-target]")[0]?.dataset.productEditorTarget;
    if (!firstSection) return;
    $$('[data-product-editor-target]').forEach((button) => {
      const active = button.dataset.productEditorTarget === firstSection;
      button.classList.toggle("is-active", active);
      if (active) button.setAttribute("aria-current", "location");
      else button.removeAttribute("aria-current");
    });
  }

  function openNewCategory() {
    editingCategorySlug = null;
    categoryForm.reset();
    categoryForm.elements.slug.readOnly = false;
    categoryForm.elements.sort_order.value = String(categories.length + 1);
    categoryForm.elements.is_active.checked = true;
    $("#category-dialog-title").textContent = "Add category";
    $("#delete-category").hidden = true;
    clearFormError(categoryError);
    resetCategoryEditor(null);
    setLocale("en");
    categoryDialog.showModal();
  }

  function openCategory(slug) {
    const category = categories.find((item) => item.slug === slug);
    if (!category) return;
    editingCategorySlug = slug;
    categoryForm.reset();
    categoryForm.elements.slug.value = category.slug;
    categoryForm.elements.slug.readOnly = true;
    categoryForm.elements.sort_order.value = category.sort_order;
    categoryForm.elements.is_active.checked = category.is_active;
    $("#category-dialog-title").textContent = "Edit category";
    $("#delete-category").hidden = false;
    clearFormError(categoryError);
    resetCategoryEditor(category);
    setLocale("en");
    categoryDialog.showModal();
  }

  function categorySource() {
    return {
      name: categoryForm.elements.name_en.value.trim(),
      description: categoryForm.elements.description_en.value.trim(),
    };
  }

  function categoryReviewFields() {
    const source = categorySource();
    return languages.filter((language) => language !== "en").flatMap((language) =>
      ["name", "description"].filter((field) =>
        categoryForm.elements[`${field}_${language}`].value.trim() &&
        categorySources[language]?.[field] !== source[field],
      ).map((field) => ({ language, field })),
    );
  }

  function updateCategoryTranslationStatus() {
    const source = categorySource();
    const stale = categoryReviewFields();
    const missing = languages.filter((language) => language !== "en").flatMap((language) =>
      ["name", "description"].filter((field) =>
        source[field] && !categoryForm.elements[`${field}_${language}`].value.trim(),
      ),
    ).length;
    $("#category-translation-status").textContent = stale.length
      ? `Translations need review (changed English or unverified English fallback): ${stale.map(({ language, field }) => `${language.toUpperCase()} ${field}`).join(", ")}. Generate to replace these fields, edit them manually, or confirm keeping them.`
      : `${missing} translation fields missing. Generate fills missing fields without replacing current-source corrections.`;
    $("#review-category-translations").hidden = !stale.length;
  }

  function setCategoryBusy(busy) {
    categoryBusy = busy;
    categoryForm.setAttribute("aria-busy", String(busy));
    if (busy) {
      categoryDisabledControls = [...categoryForm.querySelectorAll("button, input, textarea")].map((node) => [node, node.disabled]);
      categoryDisabledControls.forEach(([node]) => { node.disabled = true; });
    } else {
      categoryDisabledControls.forEach(([node, disabled]) => { node.disabled = disabled; });
      categoryDisabledControls = [];
    }
  }

  function revokeCategoryCoverPreview() {
    if (categoryCoverObjectUrl) URL.revokeObjectURL(categoryCoverObjectUrl);
    categoryCoverObjectUrl = null;
  }

  function renderCategoryCoverPreview() {
    const preview = $("#category-cover-preview");
    const category = categories.find((item) => item.slug === editingCategorySlug);
    const url = categoryCoverObjectUrl || (!categoryCoverRemoved && category?.cover_storage_path
      ? client.storage.from("category-images").getPublicUrl(category.cover_storage_path).data.publicUrl : "");
    preview.hidden = !url;
    if (url) preview.src = url;
    else preview.removeAttribute("src");
    $("#remove-category-cover").hidden = !url;
  }

  function resetCategoryEditor(category) {
    revokeCategoryCoverPreview();
    categoryCoverRemoved = false;
    categorySources = {};
    for (const language of languages) {
      categorySources[language] = {};
      for (const field of ["name", "description"]) {
        const input = categoryForm.elements[`${field}_${language}`];
        input.maxLength = field === "name" ? 200 : 4000;
        input.value = category?.[`${field}_translations`]?.[language] ?? "";
        const english = String(category?.[`${field}_translations`]?.en || "").trim();
        categorySources[language][field] = category?.translation_sources?.[language]?.[field]
          ?? (input.value.trim() && input.value.trim() !== english ? english : null);
      }
    }
    $("#category-translation-feedback").textContent = "";
    renderCategoryCoverPreview();
    updateCategoryTranslationStatus();
  }

  async function generateCategoryTranslations() {
    if (categoryBusy) return;
    clearFormError(categoryError);
    const source = categorySource();
    if (!source.name || source.name.length > 200 || source.description.length > 4000) {
      categoryError.textContent = "Enter an English name (up to 200 characters) and description (up to 4000).";
      categoryError.hidden = false;
      setLocale("en");
      return;
    }
    const stale = categoryReviewFields();
    const replaceStale = stale.length && window.confirm(
      "Replace translations marked for review with translations of the current English text? Current-source corrections are kept. Cancel generates only missing fields.",
    );
    const translations = {};
    const requested = [];
    for (const language of languages.filter((value) => value !== "en")) {
      translations[language] = {};
      for (const field of ["name", "description"]) {
        const outdated = replaceStale && stale.some((item) => item.language === language && item.field === field);
        const text = categoryForm.elements[`${field}_${language}`].value.trim();
        translations[language][field] = outdated ? "" : text;
        if (outdated || (!text && source[field])) requested.push({ language, field });
      }
    }
    if (!requested.length) {
      $("#category-translation-feedback").textContent = "No missing fields to translate. Review any outdated translations before saving.";
      return;
    }
    setCategoryBusy(true);
    $("#category-translation-feedback").textContent = "Generating translations… Keep this editor open.";
    try {
      const { data, error } = await client.functions.invoke("translate-category", { body: { source, translations } });
      if (error) {
        let detail = "Translation failed. Nothing has been saved.";
        if (error.context instanceof Response) {
          try {
            const body = await error.context.json();
            if (typeof body.error === "string") detail = body.error;
          } catch (parseError) {
            console.warn("Could not read the category translation error response:", parseError.message);
          }
        }
        throw new Error(detail);
      }
      if (JSON.stringify(source) !== JSON.stringify(categorySource())) throw new Error("English content changed. Generate translations again.");
      for (const { language, field } of requested) {
        const value = data?.translations?.[language]?.[field];
        if (typeof value !== "string" || (field === "name" && !value.trim()) ||
            value.length > (field === "name" ? 200 : 4000) || (source[field] && !value.trim())) {
          throw new Error("Translation returned incomplete or oversized fields. Nothing has been saved.");
        }
      }
      for (const { language, field } of requested) {
        categoryForm.elements[`${field}_${language}`].value = data.translations[language][field];
        categorySources[language][field] = source[field];
      }
      updateCategoryTranslationStatus();
      $("#category-translation-feedback").textContent = "Translations generated. Review each language, then Save category to apply them.";
    } catch (error) {
      categoryError.textContent = error.message || "Could not translate this category.";
      categoryError.hidden = false;
      $("#category-translation-feedback").textContent = "Translation was not applied. Your current editor content is unchanged.";
    } finally {
      setCategoryBusy(false);
    }
  }

  async function saveCategory(event) {
    event.preventDefault();
    if (categoryBusy) return;
    clearFormError(categoryError);
    const formData = new FormData(categoryForm);
    const slug = String(formData.get("slug") || "").trim().toLowerCase();
    const englishName = String(formData.get("name_en") || "").trim();
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug) || !englishName) {
      categoryError.textContent = "Enter a valid slug and an English category name.";
      categoryError.hidden = false;
      setLocale("en");
      return;
    }
    const translations = readLocalizedFields(categoryForm, ["name_translations", "description_translations"]);
    if (categoryReviewFields().length) {
      categoryError.textContent = "Review translations marked after English changes before saving. Edit, regenerate, or confirm keeping them.";
      categoryError.hidden = false;
      return;
    }
    if (Object.entries(translations).some(([column, group]) =>
      Object.values(group).some((text) => text.length > (column === "name_translations" ? 200 : 4000)))) {
      categoryError.textContent = "Category names must be at most 200 characters and descriptions at most 4000.";
      categoryError.hidden = false;
      return;
    }
    const imageFile = formData.get("cover_file");
    if (imageFile instanceof File && imageFile.size &&
        (imageFile.size > 5 * 1024 * 1024 || !/^image\/(jpeg|png|webp)$/.test(imageFile.type))) {
      categoryError.textContent = "Choose a JPEG, PNG, or WebP cover of 5 MB or less.";
      categoryError.hidden = false;
      return;
    }
    const previous = categories.find((item) => item.slug === editingCategorySlug);
    if (editingCategorySlug && !previous) {
      categoryError.textContent = "This category is no longer in the catalog. Reopen the editor before saving.";
      categoryError.hidden = false;
      return;
    }
    let uploadedPath = null;
    let saved = false;
    let cleanupWarning = false;
    setCategoryBusy(true);
    try {
      let coverPath = categoryCoverRemoved ? null : previous?.cover_storage_path || null;
      if (imageFile instanceof File && imageFile.size) {
        const extension = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" }[imageFile.type];
        uploadedPath = `categories/${slug}/${crypto.randomUUID()}.${extension}`;
        const { error } = await client.storage.from("category-images").upload(uploadedPath, imageFile, {
          cacheControl: "3600", upsert: false, contentType: imageFile.type,
        });
        if (error) throw error;
        coverPath = uploadedPath;
      }
      const payload = {
        slug,
        ...translations,
        translation_sources: categorySources,
        cover_storage_path: coverPath,
        sort_order: Number(formData.get("sort_order")) || 0,
        is_active: formData.get("is_active") === "on",
      };
      if (editingCategorySlug) {
        const { data, error } = await client.from("categories").update(payload).eq("slug", editingCategorySlug)
          .eq("updated_at", previous.updated_at).select("slug").maybeSingle();
        if (error) throw error;
        if (!data) throw new Error("Another editor changed this category. Reopen it before saving.");
      } else {
        const { error } = await client.from("categories").insert(payload);
        if (error) throw error;
      }
      saved = true;
      if (previous?.cover_storage_path && previous.cover_storage_path !== coverPath) {
        const { error } = await client.storage.from("category-images").remove([previous.cover_storage_path]);
        if (error) {
          console.error("Category saved, but old cover cleanup failed:", error.message);
          cleanupWarning = true;
        }
      }
      categoryDialog.close();
      await loadCatalog();
      showToast(cleanupWarning ? "Category saved. The old cover could not be removed from storage." : "Category saved.");
    } catch (error) {
      if (uploadedPath && !saved) {
        const { error: cleanupError } = await client.storage.from("category-images").remove([uploadedPath]);
        if (cleanupError) {
          console.error("Unused category cover cleanup failed:", cleanupError.message);
          cleanupWarning = true;
        }
      }
      if (saved) {
        showToast("Category saved, but the catalog could not reload. Refresh the dashboard.");
        console.error("Saved category catalog refresh failed:", error.message);
      } else {
        categoryError.textContent = `${error.message || "Could not save this category."}${cleanupWarning ? " The unused upload could not be removed from storage." : ""}`;
        categoryError.hidden = false;
      }
    } finally {
      setCategoryBusy(false);
    }
  }

  async function deleteCategory() {
    if (!editingCategorySlug || !window.confirm("Delete this category? Products assigned to it must be moved first.")) return;
    const category = categories.find((item) => item.slug === editingCategorySlug);
    if (!category) {
      categoryError.textContent = "This category is no longer in the catalog. Reopen the editor before deleting.";
      categoryError.hidden = false;
      return;
    }
    const { data, error } = await client.from("categories").delete().eq("slug", editingCategorySlug)
      .eq("updated_at", category.updated_at).select("slug").maybeSingle();
    if (error || !data) {
      categoryError.textContent = error?.message || "The category changed or no longer exists. Reopen it before deleting.";
      categoryError.hidden = false;
      return;
    }
    let cleanupWarning = false;
    if (category?.cover_storage_path) {
      const { error: cleanupError } = await client.storage.from("category-images").remove([category.cover_storage_path]);
      if (cleanupError) {
        console.error("Deleted category cover cleanup failed:", cleanupError.message);
        cleanupWarning = true;
      }
    }
    categoryDialog.close();
    editingCategorySlug = null;
    await loadCatalog();
    showToast(cleanupWarning ? "Category deleted. Its cover could not be removed from storage." : "Category deleted.");
  }

  const showcaseGroupIds = ["design", "display", "performance", "battery"];
  let currentProductShowcase = {};
  let pendingShowcaseFiles = {};
  let pendingShowcaseObjectUrls = {};

  function revokeShowcaseObjectUrls() {
    for (const url of Object.values(pendingShowcaseObjectUrls)) {
      if (url) URL.revokeObjectURL(url);
    }
    pendingShowcaseFiles = {};
    pendingShowcaseObjectUrls = {};
  }

  function updateShowcasePreview(group) {
    const wrap = productForm.querySelector(`[data-showcase-preview-wrap="${group}"]`);
    const img = productForm.querySelector(`[data-showcase-preview="${group}"]`);
    if (!wrap || !img) return;
    const url = pendingShowcaseObjectUrls[group]
      || String(productForm.elements[`showcase_${group}_image_url`]?.value || "").trim();
    if (url) {
      img.src = url;
      wrap.hidden = false;
    } else {
      img.removeAttribute("src");
      wrap.hidden = true;
    }
  }

  function setProductShowcaseFields(product) {
    revokeShowcaseObjectUrls();
    const raw = product?.product_option_values?._showcase;
    currentProductShowcase = raw && typeof raw === "object" ? structuredClone(raw) : {};
    const feedback = $("#product-showcase-feedback");
    if (feedback) {
      feedback.hidden = true;
      feedback.textContent = "";
    }
    for (const group of showcaseGroupIds) {
      const item = currentProductShowcase[group] || {};
      const en = item.translations?.en || item.source || {};
      productForm.elements[`showcase_${group}_tab_name`].value = en.tabName || "";
      productForm.elements[`showcase_${group}_stat`].value = item.stat || "";
      productForm.elements[`showcase_${group}_label`].value = en.label || "";
      productForm.elements[`showcase_${group}_title`].value = en.title || "";
      productForm.elements[`showcase_${group}_desc`].value = en.desc || "";
      productForm.elements[`showcase_${group}_image_url`].value = item.image_url || "";
      if (productForm.elements[`showcase_${group}_file`]) {
        productForm.elements[`showcase_${group}_file`].value = "";
      }
      updateShowcasePreview(group);
    }
  }

  function readProductShowcaseFields() {
    const result = {};
    for (const group of showcaseGroupIds) {
      const tabName = String(productForm.elements[`showcase_${group}_tab_name`]?.value || "").trim();
      const stat = String(productForm.elements[`showcase_${group}_stat`]?.value || "").trim();
      const label = String(productForm.elements[`showcase_${group}_label`]?.value || "").trim();
      const title = String(productForm.elements[`showcase_${group}_title`]?.value || "").trim();
      const desc = String(productForm.elements[`showcase_${group}_desc`]?.value || "").trim();
      const imageUrl = String(productForm.elements[`showcase_${group}_image_url`]?.value || "").trim();
      const hasFile = pendingShowcaseFiles[group] instanceof File;
      if (!tabName && !stat && !label && !title && !desc && !imageUrl && !hasFile) continue;
      const existing = currentProductShowcase[group] || {};
      const prevEn = existing.translations?.en || existing.source || {};
      const translations = structuredClone(existing.translations || {});
      translations.en = { tabName, label, title, desc };
      // Clear stale translated fields if English source changed
      for (const lang of ["ar", "fr", "es", "zh"]) {
        if (!translations[lang]) continue;
        if (prevEn.tabName !== tabName) delete translations[lang].tabName;
        if (prevEn.label !== label) delete translations[lang].label;
        if (prevEn.title !== title) delete translations[lang].title;
        if (prevEn.desc !== desc) delete translations[lang].desc;
      }
      result[group] = {
        stat,
        image_url: imageUrl,
        image_path: imageUrl === existing.image_url ? (existing.image_path || "") : "",
        source: { tabName, label, title, desc },
        translations,
      };
    }
    return result;
  }

  async function translateProductShowcase() {
    const feedback = $("#product-showcase-feedback");
    const btn = $("#translate-product-showcase");
    const current = readProductShowcaseFields();
    const groupsToTranslate = showcaseGroupIds.filter((g) => {
      const s = current[g]?.source;
      return s && (s.tabName || s.label || s.title || s.desc);
    });
    if (!groupsToTranslate.length) {
      feedback.textContent = "Enter at least one English field in the interactive studio before translating.";
      feedback.hidden = false;
      return;
    }
    btn.disabled = true;
    feedback.textContent = "Translating interactive studio fields with Azure…";
    feedback.hidden = false;
    try {
      for (const group of groupsToTranslate) {
        const entry = current[group];
        const source = {
          badge: entry.source.tabName || "",
          eyebrow: entry.source.label || "",
          title: entry.source.title || "",
          text: entry.source.desc || "",
        };
        const { data, error } = await client.functions.invoke("translate-high-refresh", {
          body: { source, translations: {} },
        });
        if (error) throw error;
        if (data?.translations) {
          entry.translations ||= {};
          for (const lang of ["ar", "fr", "es", "zh"]) {
            entry.translations[lang] = {
              tabName: data.translations[lang]?.badge || "",
              label: data.translations[lang]?.eyebrow || "",
              title: data.translations[lang]?.title || "",
              desc: data.translations[lang]?.text || "",
            };
          }
        }
      }
      currentProductShowcase = current;
      feedback.textContent = "Translations generated for all 4 languages (AR / FR / ES / ZH). Click Save changes to apply.";
    } catch (error) {
      feedback.textContent = error.message || "Could not translate interactive studio fields.";
    } finally {
      btn.disabled = false;
    }
  }

  function openNewProduct() {
    editingSlug = null;
    productForm.reset();
    productForm.elements.currency.value = "SAR";
    productForm.elements.slug.readOnly = false;
    productForm.elements.is_active.checked = true;
    productForm.elements.in_stock.checked = true;
    $("#product-dialog-title").textContent = "Add product";
    $("#save-product").textContent = "Save product";
    $("#delete-product").hidden = true;
    $("#product-form-error").hidden = true;
    populateCategoryOptions(categories[0]?.slug || "");
    setProductTranslations(null);
    setProductShowcaseFields(null);
    setProductQuickFacts(null);
    setProductPerformance(null);
    setProductBox(null);
    setProductFaq(null);
    renderProductDetailImages([]);
    originalProductGalleryImages = [];
    renderProductGalleryImages([]);
    updateProductCurrencyLabels();
    setLocale("en");
    resetProductEditorNavigation();
    productDialog.showModal();
  }

  async function openProduct(slug) {
    const product = products.find((item) => item.slug === slug);
    if (!product) return;
    const { data: features, error } = await client
      .from("product_features")
      .select("language_code, position, content")
      .eq("product_slug", slug)
      .order("position");
    if (error) {
      showToast("Could not load product translations.");
      return;
    }
    const { data: specifications, error: specificationsError } = await client
      .from("product_specifications")
      .select("language_code, position, title, description")
      .eq("product_slug", slug)
      .order("position");
    if (specificationsError) {
      showToast("Could not load product specifications.");
      return;
    }
    const { data: galleryImages, error: galleryImagesError } = await client
      .from("product_images")
      .select("id, image_url, storage_path, sort_order")
      .eq("product_slug", slug)
      .eq("is_primary", false)
      .order("sort_order");
    if (galleryImagesError) {
      showToast("Could not load product gallery images.");
      return;
    }
    editingSlug = slug;
    productForm.reset();
    productForm.elements.slug.value = product.slug;
    productForm.elements.slug.readOnly = true;
    productForm.elements.brand.value = product.brand;
    productForm.elements.currency.value = ["SAR", "USD", "EUR"].includes(product.currency) ? product.currency : "SAR";
    productForm.elements.badge.value = product.badge || "";
    productForm.elements.price.value = product.price;
    productForm.elements.compare_at_price.value = product.compare_at_price ?? "";
    productForm.elements.external_image_url.value = product.external_image_url || "";
    productForm.elements.is_active.checked = product.is_active;
    productForm.elements.in_stock.checked = product.in_stock;
    productForm.elements.is_featured.checked = product.is_featured;
    renderProductDetailImages(product.detail_images || []);
    originalProductGalleryImages = galleryImages || [];
    renderProductGalleryImages(originalProductGalleryImages);
    $("#product-dialog-title").textContent = "Edit product";
    $("#save-product").textContent = "Save changes";
    $("#delete-product").hidden = false;
    $("#product-form-error").hidden = true;
    populateCategoryOptions(product.category_slug);
    setProductTranslations(product, features || [], specifications || [], product.product_benefits || []);
    setProductShowcaseFields(product);
    setProductQuickFacts(product);
    setProductPerformance(product);
    setProductBox(product);
    setProductFaq(product);
    generateProductCombinations();
    updateProductCurrencyLabels();
    window.lucide?.createIcons();
    setLocale("en");
    resetProductEditorNavigation();
    productDialog.showModal();
  }

  function fillLocalizedFields(form, record, keys) {
    for (const language of languages) {
      for (const key of keys) {
        form.elements[translationInputName(key, language)].value =
          record?.[key]?.[language] || record?.[key]?.en || "";
      }
    }
  }

  function readLocalizedFields(form, keys) {
    return Object.fromEntries(
      keys.map((key) => [
        key,
        Object.fromEntries(
          languages.map((language) => [
            language,
            String(form.elements[translationInputName(key, language)].value || "").trim(),
          ]),
        ),
      ]),
    );
  }

  function toLocalDateTime(value) {
    if (!value) return "";
    const date = new Date(value);
    date.setMinutes(date.getMinutes() - date.getTimezoneOffset());
    return date.toISOString().slice(0, 16);
  }

  function fromLocalDateTime(value) {
    return value ? new Date(value).toISOString() : null;
  }

  function clearFormError(node) {
    node.textContent = "";
    node.hidden = true;
  }

  function openNewPromotion() {
    editingPromotionId = null;
    promotionForm.reset();
    promotionForm.elements.minimum_order.value = "0";
    $("#promotion-dialog-title").textContent = "Add offer";
    $("#save-promotion").textContent = "Save offer";
    $("#delete-promotion").hidden = true;
    clearFormError($("#promotion-form-error"));
    fillLocalizedFields(promotionForm, null, ["title_translations", "description_translations"]);
    setLocale("en");
    promotionDialog.showModal();
  }

  function openPromotion(id) {
    const promotion = promotions.find((item) => item.id === id);
    if (!promotion) return;
    editingPromotionId = id;
    promotionForm.reset();
    for (const field of ["name", "coupon_code", "discount_type", "discount_value", "minimum_order"]) {
      promotionForm.elements[field].value = promotion[field] ?? (field === "minimum_order" ? 0 : "");
    }
    promotionForm.elements.starts_at.value = toLocalDateTime(promotion.starts_at);
    promotionForm.elements.ends_at.value = toLocalDateTime(promotion.ends_at);
    promotionForm.elements.is_active.checked = promotion.is_active;
    $("#promotion-dialog-title").textContent = "Edit offer";
    $("#save-promotion").textContent = "Save changes";
    $("#delete-promotion").hidden = false;
    clearFormError($("#promotion-form-error"));
    fillLocalizedFields(promotionForm, {
      title_translations: promotion.title_translations,
      description_translations: promotion.description_translations,
    }, ["title_translations", "description_translations"]);
    setLocale("en");
    promotionDialog.showModal();
  }

  async function savePromotion(event) {
    event.preventDefault();
    const errorNode = $("#promotion-form-error");
    clearFormError(errorNode);
    const formData = new FormData(promotionForm);
    const name = String(formData.get("name") || "").trim();
    const discountType = String(formData.get("discount_type"));
    const discountValue = Number(formData.get("discount_value"));
    const startValue = String(formData.get("starts_at") || "");
    const endValue = String(formData.get("ends_at") || "");
    const startsAt = fromLocalDateTime(startValue);
    const endsAt = fromLocalDateTime(endValue);
    if (!name || !String(formData.get("title_en") || "").trim() || !Number.isFinite(discountValue) || discountValue <= 0) {
      errorNode.textContent = "Enter an internal name, English offer title, and positive discount value.";
      errorNode.hidden = false;
      setLocale("en");
      return;
    }
    if (discountType === "percentage" && discountValue > 100) {
      errorNode.textContent = "Percentage discount cannot exceed 100%.";
      errorNode.hidden = false;
      return;
    }
    if (startsAt && endsAt && new Date(endsAt) <= new Date(startsAt)) {
      errorNode.textContent = "The end date must be later than the start date.";
      errorNode.hidden = false;
      return;
    }
    const submit = $("#save-promotion");
    submit.disabled = true;
    submit.textContent = "Saving…";
    try {
      const translations = readLocalizedFields(promotionForm, ["title_translations", "description_translations"]);
      const titleTranslations = translations.title_translations;
      const descriptionTranslations = translations.description_translations;
      for (const language of languages) {
        titleTranslations[language] ||= titleTranslations.en;
        descriptionTranslations[language] ||= descriptionTranslations.en;
      }
      const payload = {
        name,
        ...translations,
        discount_type: discountType,
        discount_value: discountValue,
        coupon_code: String(formData.get("coupon_code") || "").trim().toUpperCase() || null,
        minimum_order: Number(formData.get("minimum_order")) || 0,
        starts_at: startsAt,
        ends_at: endsAt,
        is_active: formData.get("is_active") === "on",
        created_by: currentUser.id,
      };
      const query = editingPromotionId
        ? client.from("promotions").update(payload).eq("id", editingPromotionId)
        : client.from("promotions").insert(payload);
      const { error } = await query;
      if (error) throw error;
      promotionDialog.close();
      await loadPromotions();
      showToast(editingPromotionId ? "Offer updated." : "Offer created.");
      editingPromotionId = null;
    } catch (error) {
      errorNode.textContent = error.message || "Could not save this offer.";
      errorNode.hidden = false;
    } finally {
      submit.disabled = false;
      submit.textContent = editingPromotionId ? "Save changes" : "Save offer";
    }
  }

  async function deletePromotion() {
    if (!editingPromotionId || !window.confirm("Delete this offer?")) return;
    const { error } = await client.from("promotions").delete().eq("id", editingPromotionId);
    if (error) {
      const errorNode = $("#promotion-form-error");
      errorNode.textContent = error.message;
      errorNode.hidden = false;
      return;
    }
    promotionDialog.close();
    editingPromotionId = null;
    await loadPromotions();
    showToast("Offer deleted.");
  }

  function openNewBanner(placement = "home_hero") {
    editingBannerId = null;
    bannerForm.reset();
    bannerForm.elements.placement.value = placement;
    bannerForm.elements.sort_order.value = String(
      banners.reduce((max, banner) => Math.max(max, Number(banner.sort_order) || 0), -1) + 1,
    );
    $("#banner-dialog-title").textContent = "Add banner";
    $("#save-banner").textContent = "Save banner";
    $("#delete-banner").hidden = true;
    clearFormError($("#banner-form-error"));
    fillLocalizedFields(bannerForm, null, ["eyebrow_translations", "title_translations", "description_translations", "button_translations"]);
    setLocale("en");
    bannerDialog.showModal();
  }

  function openBanner(id) {
    const banner = banners.find((item) => item.id === id);
    if (!banner) return;
    editingBannerId = id;
    bannerForm.reset();
    bannerForm.elements.name.value = banner.name;
    bannerForm.elements.placement.value = banner.placement;
    bannerForm.elements.sort_order.value = String(banner.sort_order ?? 0);
    bannerForm.elements.background_color.value = banner.background_color || "#6931a9";
    bannerForm.elements.destination_url.value = banner.destination_url || "";
    bannerForm.elements.image_url.value = banner.image_path?.startsWith("http") ? banner.image_path : "";
    bannerForm.elements.starts_at.value = toLocalDateTime(banner.starts_at);
    bannerForm.elements.ends_at.value = toLocalDateTime(banner.ends_at);
    bannerForm.elements.is_active.checked = banner.is_active;
    $("#banner-dialog-title").textContent = "Edit banner";
    $("#save-banner").textContent = "Save changes";
    $("#delete-banner").hidden = false;
    clearFormError($("#banner-form-error"));
    fillLocalizedFields(bannerForm, {
      eyebrow_translations: banner.eyebrow_translations,
      title_translations: banner.title_translations,
      description_translations: banner.description_translations,
      button_translations: banner.button_translations,
    }, ["eyebrow_translations", "title_translations", "description_translations", "button_translations"]);
    setLocale("en");
    bannerDialog.showModal();
  }

  async function saveBanner(event) {
    event.preventDefault();
    const errorNode = $("#banner-form-error");
    clearFormError(errorNode);
    const formData = new FormData(bannerForm);
    const name = String(formData.get("name") || "").trim();
    const imageUrl = String(formData.get("image_url") || "").trim();
    const imageFile = formData.get("image_file");
    const startValue = String(formData.get("starts_at") || "");
    const endValue = String(formData.get("ends_at") || "");
    const startsAt = fromLocalDateTime(startValue);
    const endsAt = fromLocalDateTime(endValue);
    if (!name || !String(formData.get("title_en") || "").trim()) {
      errorNode.textContent = "Enter an internal name and an English banner title.";
      errorNode.hidden = false;
      setLocale("en");
      return;
    }
    if (!imageUrl && !(imageFile instanceof File && imageFile.size > 0) && !editingBannerId) {
      errorNode.textContent = "Add an image URL or upload a banner image.";
      errorNode.hidden = false;
      return;
    }
    if (imageFile instanceof File && imageFile.size > 10 * 1024 * 1024) {
      errorNode.textContent = "Image must be 10 MB or smaller.";
      errorNode.hidden = false;
      return;
    }
    if (imageFile instanceof File && imageFile.size > 0 && !/^image\/(jpeg|png|webp)$/.test(imageFile.type)) {
      errorNode.textContent = "Choose a PNG, JPEG, or WebP image.";
      errorNode.hidden = false;
      return;
    }
    if (startsAt && endsAt && new Date(endsAt) <= new Date(startsAt)) {
      errorNode.textContent = "The end date must be later than the start date.";
      errorNode.hidden = false;
      return;
    }
    const submit = $("#save-banner");
    submit.disabled = true;
    submit.textContent = "Saving…";
    let uploadedPath = null;
    try {
      const translations = readLocalizedFields(bannerForm, ["eyebrow_translations", "title_translations", "description_translations", "button_translations"]);
      for (const group of Object.values(translations)) {
        for (const language of languages) group[language] ||= group.en;
      }
      const bannerId = editingBannerId || crypto.randomUUID();
      let imagePath = imageUrl || banners.find((item) => item.id === editingBannerId)?.image_path || null;
      const previousPath = banners.find((item) => item.id === editingBannerId)?.image_path;
      if (imageFile instanceof File && imageFile.size > 0) {
        const safeName = imageFile.name.toLowerCase().replace(/[^a-z0-9.-]+/g, "-");
        uploadedPath = `banners/${bannerId}/${Date.now()}-${safeName}`;
        const { error: uploadError } = await client.storage
          .from("banner-images")
          .upload(uploadedPath, imageFile, { cacheControl: "3600", upsert: false });
        if (uploadError) throw uploadError;
        imagePath = uploadedPath;
      }
      const payload = {
        id: bannerId,
        name,
        placement: String(formData.get("placement")),
        ...translations,
        image_path: imagePath,
        background_color: String(formData.get("background_color") || "#6931a9"),
        sort_order: Math.max(0, Math.trunc(Number(formData.get("sort_order")) || 0)),
        destination_url: String(formData.get("destination_url") || "").trim() || null,
        starts_at: startsAt,
        ends_at: endsAt,
        is_active: formData.get("is_active") === "on",
        created_by: currentUser.id,
      };
      let { error } = await client.from("banners").upsert(payload, { onConflict: "id" });
      if (error && /eyebrow_translations|background_color/i.test(error.message || "")) {
        const { eyebrow_translations, background_color, ...legacyPayload } = payload;
        const retry = await client.from("banners").upsert(legacyPayload, { onConflict: "id" });
        error = retry.error;
      }
      if (error) throw error;
      if (previousPath && previousPath.startsWith("banners/") && previousPath !== uploadedPath) {
        await client.storage.from("banner-images").remove([previousPath]);
      }
      bannerDialog.close();
      editingBannerId = null;
      await loadBanners();
      showToast("Banner saved.");
    } catch (error) {
      if (uploadedPath) await client.storage.from("banner-images").remove([uploadedPath]);
      errorNode.textContent = error.message || "Could not save this banner.";
      errorNode.hidden = false;
    } finally {
      submit.disabled = false;
      submit.textContent = editingBannerId ? "Save changes" : "Save banner";
    }
  }

  async function deleteBanner() {
    if (!editingBannerId || !window.confirm("Delete this banner?")) return;
    const banner = banners.find((item) => item.id === editingBannerId);
    const { error } = await client.from("banners").delete().eq("id", editingBannerId);
    if (error) {
      const errorNode = $("#banner-form-error");
      errorNode.textContent = error.message;
      errorNode.hidden = false;
      return;
    }
    if (banner?.image_path?.startsWith("banners/")) {
      await client.storage.from("banner-images").remove([banner.image_path]);
    }
    bannerDialog.close();
    editingBannerId = null;
    await loadBanners();
    showToast("Banner deleted.");
  }

  async function saveProduct(event) {
    event.preventDefault();
    showProductError("");
    const formData = new FormData(productForm);
    const slug = String(formData.get("slug") || "").trim().toLowerCase();
    const englishName = String(formData.get("name_en") || "").trim();
    const price = Number(formData.get("price"));
    const currencyCode = String(formData.get("currency") || "SAR");
    const compareValue = String(formData.get("compare_at_price") || "").trim();
    const compareAtPrice = compareValue ? Number(compareValue) : null;
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) {
      showProductError("Use a lowercase slug with letters, numbers, and hyphens.");
      setLocale("en");
      productForm.elements.slug.focus();
      return;
    }
    if (!englishName || !Number.isFinite(price) || price < 0) {
      showProductError("Enter an English product name and a valid price.");
      setLocale("en");
      return;
    }
    if (!["SAR", "USD", "EUR"].includes(currencyCode)) {
      showProductError("Choose a supported product currency.");
      return;
    }
    if (compareAtPrice !== null && (!Number.isFinite(compareAtPrice) || compareAtPrice < price)) {
      showProductError("Compare-at price must be greater than or equal to the price.");
      return;
    }
    const readSpecifications = (language) => [...$(`[data-specification-locale="${language}"]`).querySelectorAll(".product-specification-row")]
      .map((row) => ({
        title: row.querySelector("[data-specification-title]").value.trim(),
        description: row.querySelector("[data-specification-description]").value.trim(),
      }));
    const englishSpecifications = readSpecifications("en");
    const incompleteSpecificationIndex = englishSpecifications.findIndex((specification) => !specification.title || !specification.description);
    if (incompleteSpecificationIndex !== -1) {
      showProductError("Each specification needs an English detail title and description.");
      setLocale("en");
      const incompleteSpecification = $('[data-specification-locale="en"]')
        .querySelectorAll(".product-specification-row")[incompleteSpecificationIndex];
      incompleteSpecification?.querySelector(
        englishSpecifications[incompleteSpecificationIndex].title ? "[data-specification-description]" : "[data-specification-title]",
      ).focus();
      return;
    }
    const specificationsByLanguage = Object.fromEntries(languages.map((language) => {
      const translatedSpecifications = readSpecifications(language);
      return [language, englishSpecifications.map((englishSpecification, position) => ({
        title: translatedSpecifications[position]?.title || englishSpecification.title,
        description: translatedSpecifications[position]?.description || englishSpecification.description,
      }))];
    }));
    const quickFacts = readProductQuickFacts();
    const incompleteQuickFactIndex = quickFacts.findIndex((fact) =>
      !fact.translations.en.title || !fact.translations.en.description);
    if (incompleteQuickFactIndex !== -1) {
      showProductError("Each quick fact card needs an English title and description.");
      setLocale("en");
      const row = productQuickFactRows.querySelectorAll(".product-quick-fact-row")[incompleteQuickFactIndex];
      row?.querySelector(
        row.querySelector('[data-quick-fact-locale="en"] [data-quick-fact-title]').value.trim()
          ? '[data-quick-fact-locale="en"] [data-quick-fact-description]'
          : '[data-quick-fact-locale="en"] [data-quick-fact-title]',
      ).focus();
      return;
    }
    const optionValues = readProductOptionValues();
    const optionSignature = JSON.stringify(optionValues);
    if (productCombinationRows.dataset.optionSignature !== optionSignature) {
      showProductError("Generate combinations after changing the selected option values.");
      return;
    }
    const selectedGroupCount = productOptionGroups.filter((group) => optionValues[group]?.length).length;
    const expectedCombinationCount = selectedGroupCount
      ? productOptionGroups
        .filter((group) => optionValues[group]?.length)
        .reduce((count, group) => count * optionValues[group].length, 1)
      : 0;
    let variantRows;
    try {
      variantRows = readProductCombinations(slug, price);
    } catch (error) {
      showProductError(error.message || "Check the product combinations.");
      return;
    }
    if (variantRows.length !== expectedCombinationCount) {
      showProductError("Generate all combinations before saving this product.");
      return;
    }
    const productBenefits = [...productBenefitRows.querySelectorAll(".product-benefit-row")].map((row) => {
      const titleTranslations = {};
      const descriptionTranslations = {};
      const englishTitle = row.querySelector('[data-benefit-locale="en"] [data-product-benefit-title]').value.trim();
      const englishDescription = row.querySelector('[data-benefit-locale="en"] [data-product-benefit-description]').value.trim();
      for (const language of languages) {
        titleTranslations[language] = row.querySelector(`[data-benefit-locale="${language}"] [data-product-benefit-title]`).value.trim() || englishTitle;
        descriptionTranslations[language] = row.querySelector(`[data-benefit-locale="${language}"] [data-product-benefit-description]`).value.trim() || englishDescription;
      }
      return {
        icon: row.querySelector("[data-product-benefit-icon]").value,
        title_translations: titleTranslations,
        description_translations: descriptionTranslations,
      };
    });
    const incompleteBenefit = productBenefits.findIndex((benefit) => !benefit.title_translations.en || !benefit.description_translations.en);
    if (productBenefits.length !== 3 || incompleteBenefit !== -1) {
      showProductError("Add an English title and description to each of the three product benefits.");
      setLocale("en");
      const row = productBenefitRows.querySelectorAll(".product-benefit-row")[Math.max(0, incompleteBenefit)];
      row?.querySelector(
        row.querySelector('[data-benefit-locale="en"] [data-product-benefit-title]').value.trim()
          ? '[data-benefit-locale="en"] [data-product-benefit-description]'
          : '[data-benefit-locale="en"] [data-product-benefit-title]',
      ).focus();
      return;
    }
    const productDetailImages = readProductDetailImages();
    if (productDetailImages.length > 10) {
      showProductError("A product can have up to 10 detail images.");
      return;
    }
    for (const image of productDetailImages) {
      if (image.file && (image.file.size > 10 * 1024 * 1024 || !/^image\/(jpeg|png|webp)$/.test(image.file.type))) {
        showProductError("Detail images must be PNG, JPEG, or WebP and 10 MB or smaller.");
        return;
      }
      if (!image.file && !image.storagePath && image.imageUrl) {
        try {
          if (!["http:", "https:"].includes(new URL(image.imageUrl).protocol)) throw new Error();
        } catch {
          showProductError("Enter a valid HTTP or HTTPS URL for each detail image.");
          return;
        }
      }
    }
    const productGalleryImages = readProductGalleryImages();
    for (const image of productGalleryImages) {
      if (image.file && (image.file.size > 10 * 1024 * 1024 || !/^image\/(jpeg|png|webp)$/.test(image.file.type))) {
        showProductError("Gallery images must be PNG, JPEG, or WebP and 10 MB or smaller.");
        return;
      }
      if (!image.file && !image.storagePath && image.imageUrl) {
        try {
          if (!["http:", "https:"].includes(new URL(image.imageUrl).protocol)) throw new Error();
        } catch {
          showProductError("Enter a valid HTTP or HTTPS URL for each gallery image.");
          return;
        }
      }
    }

    const saveButton = $("#save-product");
    saveButton.disabled = true;
    saveButton.textContent = "Saving…";
    const previousDetailImages = products.find((product) => product.slug === slug)?.detail_images || [];
    const uploadedDetailPaths = [];
    let detailImagesSaved = false;
    const previousGalleryImages = originalProductGalleryImages;
    const uploadedGalleryPaths = [];
    let galleryImagesSaved = false;
    try {
      const nameTranslations = {};
      const descriptionTranslations = {};
      const featuresByLanguage = {};
      for (const language of ["en", "fr", "es", "zh", "ar"]) {
        nameTranslations[language] = String(formData.get(`name_${language}`) || "").trim() || englishName;
        descriptionTranslations[language] = String(formData.get(`description_${language}`) || "").trim() || String(formData.get("description_en") || "").trim();
        featuresByLanguage[language] = String(formData.get(`features_${language}`) || "").split("\n").map((line) => line.trim()).filter(Boolean);
        if (!featuresByLanguage[language].length) featuresByLanguage[language] = String(formData.get("features_en") || "").split("\n").map((line) => line.trim()).filter(Boolean);
      }

      let imageUrl = String(formData.get("external_image_url") || "").trim() || null;
      const imageFile = formData.get("image_file");
      let storagePath = null;
      if (imageFile instanceof File && imageFile.size > 0) {
        if (imageFile.size > 10 * 1024 * 1024) throw new Error("Image must be 10 MB or smaller.");
        if (!/^image\/(jpeg|png|webp)$/.test(imageFile.type)) throw new Error("Choose a PNG, JPEG, or WebP image.");
        const safeName = imageFile.name.toLowerCase().replace(/[^a-z0-9.-]+/g, "-");
        storagePath = `products/${slug}/${Date.now()}-${safeName}`;
        const { error: uploadError } = await client.storage
          .from("product-images")
          .upload(storagePath, imageFile, { cacheControl: "3600", upsert: false });
        if (uploadError) throw uploadError;
        imageUrl = client.storage.from("product-images").getPublicUrl(storagePath).data.publicUrl;
      }

      const showcaseConfig = readProductShowcaseFields();
      for (const group of showcaseGroupIds) {
        const file = pendingShowcaseFiles[group];
        if (!(file instanceof File && file.size > 0)) continue;
        if (file.size > 10 * 1024 * 1024) throw new Error("Studio image must be 10 MB or smaller.");
        if (!/^image\/(jpeg|png|webp)$/.test(file.type)) throw new Error("Choose a PNG, JPEG, or WebP showcase image.");
        const safeName = file.name.toLowerCase().replace(/[^a-z0-9.-]+/g, "-");
        const boxPath = `products/${slug}/showcase/${group}-${Date.now()}-${safeName}`;
        const { error: boxUploadError } = await client.storage
          .from("product-images")
          .upload(boxPath, file, { cacheControl: "3600", upsert: false });
        if (boxUploadError) throw boxUploadError;
        const boxPublicUrl = client.storage.from("product-images").getPublicUrl(boxPath).data.publicUrl;
        showcaseConfig[group] ||= { stat: "", source: { tabName: "", label: "", title: "", desc: "" }, translations: {} };
        showcaseConfig[group].image_url = boxPublicUrl;
        showcaseConfig[group].image_path = boxPath;
      }
      const performanceConfig = readProductPerformance();
      const boxConfig = readProductBox();
      const faqConfig = readProductFaq();
      const storedOptionValues = {
        ...optionValues,
        _quick_facts: quickFacts,
        _performance: performanceConfig,
        _in_the_box: boxConfig,
        _faqs: faqConfig,
        ...(Object.keys(showcaseConfig).length ? { _showcase: showcaseConfig } : {}),
      };

      const { error: productError } = await client.from("products").upsert({
        slug,
        category_slug: String(formData.get("category_slug")),
        brand: String(formData.get("brand") || "").trim(),
        name_translations: nameTranslations,
        description_translations: descriptionTranslations,
        product_benefits: productBenefits,
        product_option_values: storedOptionValues,
        price,
        compare_at_price: compareAtPrice,
        currency: currencyCode,
        badge: String(formData.get("badge") || "") || null,
        in_stock: formData.get("in_stock") === "on",
        is_active: formData.get("is_active") === "on",
        is_featured: formData.get("is_featured") === "on",
        sort_order: products.find((item) => item.slug === slug)?.sort_order ?? products.length + 1,
        external_image_url: imageUrl,
      }, { onConflict: "slug" });
      if (productError) throw productError;

      const { error: deleteFeaturesError } = await client.from("product_features").delete().eq("product_slug", slug);
      if (deleteFeaturesError) throw deleteFeaturesError;
      const featureRows = Object.entries(featuresByLanguage).flatMap(([language, lines]) =>
        lines.map((content, position) => ({ product_slug: slug, language_code: language, position, content })),
      );
      if (featureRows.length) {
        const { error: featuresError } = await client.from("product_features").insert(featureRows);
        if (featuresError) throw featuresError;
      }

      const { error: deleteSpecificationsError } = await client.from("product_specifications").delete().eq("product_slug", slug);
      if (deleteSpecificationsError) throw deleteSpecificationsError;
      const specificationRows = Object.entries(specificationsByLanguage).flatMap(([language, specifications]) =>
        specifications.map((specification, position) => ({
          product_slug: slug,
          language_code: language,
          position,
          title: specification.title,
          description: specification.description,
        })),
      );
      if (specificationRows.length) {
        const { error: specificationsError } = await client.from("product_specifications").insert(specificationRows);
        if (specificationsError) throw specificationsError;
      }

      if (variantRows.length) {
        const { error: variantError } = await client.from("product_variants").upsert(variantRows, { onConflict: "variant_key" });
        if (variantError) throw variantError;
      }
      const savedVariantKeys = new Set(variantRows.filter((variant) => variant.is_active).map((variant) => variant.variant_key));
      const removedVariantKeys = (products.find((product) => product.slug === slug)?.variants || [])
        .filter((variant) => variant.is_active && !savedVariantKeys.has(variant.variant_key))
        .map((variant) => variant.variant_key);
      if (removedVariantKeys.length) {
        const { error: deactivateError } = await client.from("product_variants")
          .update({ is_active: false })
          .eq("product_slug", slug)
          .in("variant_key", removedVariantKeys);
        if (deactivateError) throw deactivateError;
      }

      if (imageUrl) {
        const imageRecord = {
          product_slug: slug,
          image_url: storagePath ? null : imageUrl,
          storage_path: storagePath,
          alt_translations: Object.fromEntries(["en", "fr", "es", "zh", "ar"].map((language) => [language, `${brandFor(slug, formData)} ${nameTranslations[language]}`.trim()])),
          is_primary: true,
          sort_order: 0,
        };
        const { error: imageError } = await client.from("product_images").upsert(imageRecord, { onConflict: "product_slug,sort_order" });
        if (imageError) throw imageError;
      }

      const galleryImageRecords = [];
      let nextGallerySortOrder = Math.max(0, ...previousGalleryImages.map((image) => Number(image.sort_order) || 0)) + 1;
      for (const image of productGalleryImages) {
        let galleryImageUrl = image.imageUrl || null;
        let galleryStoragePath = image.storagePath;
        if (image.file) {
          const safeName = image.file.name.toLowerCase().replace(/[^a-z0-9.-]+/g, "-");
          galleryStoragePath = `products/${slug}/gallery/${Date.now()}-${crypto.randomUUID()}-${safeName}`;
          const { error: uploadError } = await client.storage
            .from("product-images")
            .upload(galleryStoragePath, image.file, { cacheControl: "3600", upsert: false, contentType: image.file.type });
          if (uploadError) throw uploadError;
          uploadedGalleryPaths.push(galleryStoragePath);
          galleryImageUrl = null;
        }
        const sortOrder = image.sortOrder > 0 ? image.sortOrder : nextGallerySortOrder++;
        galleryImageRecords.push({
          ...(image.id ? { id: image.id } : {}),
          product_slug: slug,
          image_url: galleryStoragePath ? null : galleryImageUrl,
          storage_path: galleryStoragePath,
          alt_translations: Object.fromEntries(["en", "fr", "es", "zh", "ar"].map((language) => [language, `${brandFor(slug, formData)} ${nameTranslations[language]}`.trim()])),
          is_primary: false,
          sort_order: sortOrder,
        });
      }
      const existingGalleryImageRecords = galleryImageRecords.filter((image) => image.id);
      const newGalleryImageRecords = galleryImageRecords.filter((image) => !image.id);
      if (existingGalleryImageRecords.length) {
        const { error: galleryImageError } = await client
          .from("product_images")
          .upsert(existingGalleryImageRecords, { onConflict: "id" });
        if (galleryImageError) throw galleryImageError;
      }
      if (newGalleryImageRecords.length) {
        const { error: galleryImageError } = await client
          .from("product_images")
          .insert(newGalleryImageRecords);
        if (galleryImageError) throw galleryImageError;
      }
      galleryImagesSaved = true;
      const retainedGalleryIds = new Set(galleryImageRecords.map((image) => image.id).filter(Boolean));
      const removedGalleryIds = previousGalleryImages
        .filter((image) => !retainedGalleryIds.has(image.id))
        .map((image) => image.id);
      if (removedGalleryIds.length) {
        const { error: removeGalleryError } = await client
          .from("product_images")
          .delete()
          .eq("product_slug", slug)
          .in("id", removedGalleryIds);
        if (removeGalleryError) throw removeGalleryError;
      }
      const retainedGalleryPaths = new Set(galleryImageRecords.map((image) => image.storage_path).filter(Boolean));
      const obsoleteGalleryPaths = previousGalleryImages
        .map((image) => image.storage_path)
        .filter((path) => path && !retainedGalleryPaths.has(path));
      if (obsoleteGalleryPaths.length) {
        const { error: cleanupError } = await client.storage.from("product-images").remove(obsoleteGalleryPaths);
        if (cleanupError) console.warn("Could not remove deleted product gallery images.", cleanupError);
      }

      const detailImageRecords = [];
      for (const [sortOrder, image] of productDetailImages.entries()) {
        let detailImageUrl = image.imageUrl || null;
        let detailStoragePath = image.storagePath;
        if (image.file) {
          const safeName = image.file.name.toLowerCase().replace(/[^a-z0-9.-]+/g, "-");
          detailStoragePath = `products/${slug}/details/${Date.now()}-${crypto.randomUUID()}-${safeName}`;
          const { error: uploadError } = await client.storage
            .from("product-images")
            .upload(detailStoragePath, image.file, { cacheControl: "3600", upsert: false, contentType: image.file.type });
          if (uploadError) throw uploadError;
          uploadedDetailPaths.push(detailStoragePath);
          detailImageUrl = null;
        }
        detailImageRecords.push({
          ...(image.id ? { id: image.id } : {}),
          product_slug: slug,
          image_url: detailStoragePath ? null : detailImageUrl,
          storage_path: detailStoragePath,
          sort_order: sortOrder,
        });
      }
      const existingDetailImageRecords = detailImageRecords.filter((image) => image.id);
      const newDetailImageRecords = detailImageRecords.filter((image) => !image.id);
      if (existingDetailImageRecords.length) {
        const { error: detailImageError } = await client
          .from("product_detail_images")
          .upsert(existingDetailImageRecords, { onConflict: "id" });
        if (detailImageError) throw detailImageError;
      }
      if (newDetailImageRecords.length) {
        const { error: detailImageError } = await client
          .from("product_detail_images")
          .insert(newDetailImageRecords);
        if (detailImageError) throw detailImageError;
      }
      detailImagesSaved = true;
      const retainedIds = new Set(detailImageRecords.map((image) => image.id).filter(Boolean));
      const removedIds = previousDetailImages
        .filter((image) => !retainedIds.has(image.id))
        .map((image) => image.id);
      if (removedIds.length) {
        const { error: removeRowsError } = await client
          .from("product_detail_images")
          .delete()
          .eq("product_slug", slug)
          .in("id", removedIds);
        if (removeRowsError) throw removeRowsError;
      }
      const retainedPaths = new Set(detailImageRecords.map((image) => image.storage_path).filter(Boolean));
      const obsoletePaths = previousDetailImages
        .map((image) => image.storage_path)
        .filter((path) => path && !retainedPaths.has(path));
      if (obsoletePaths.length) {
        const { error: cleanupError } = await client.storage.from("product-images").remove(obsoletePaths);
        if (cleanupError) console.warn("Could not remove replaced detail images.", cleanupError);
      }

      productDialog.close();
      await loadCatalog();
      showToast(editingSlug ? "Product changes saved." : "Product added to catalog.");
      editingSlug = slug;
    } catch (error) {
      if (!galleryImagesSaved && uploadedGalleryPaths.length) {
        await client.storage.from("product-images").remove(uploadedGalleryPaths);
      }
      if (!detailImagesSaved && uploadedDetailPaths.length) {
        await client.storage.from("product-images").remove(uploadedDetailPaths);
      }
      showProductError(error.message || "Could not save this product.");
    } finally {
      saveButton.disabled = false;
      saveButton.textContent = editingSlug ? "Save changes" : "Save product";
    }
  }

  function brandFor(slug, formData) {
    return String(formData.get("brand") || products.find((item) => item.slug === slug)?.brand || "WEEXEY").trim();
  }

  async function deleteProduct() {
    if (!editingSlug || !window.confirm("Delete this product from the catalog?")) return;
    const { error } = await client.from("products").delete().eq("slug", editingSlug);
    if (error) {
      showProductError(error.message);
      return;
    }
    productDialog.close();
    await loadCatalog();
    showToast("Product deleted.");
  }

  function showToast(message) {
    const node = $("#admin-toast");
    node.textContent = message;
    node.classList.add("is-visible");
    clearTimeout(showToast.timer);
    showToast.timer = setTimeout(() => node.classList.remove("is-visible"), 2400);
  }

  function bindEvents() {
    loginForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      showLoginError("");
      const submit = loginForm.querySelector("button[type=submit]");
      submit.disabled = true;
      submit.textContent = "Signing in…";
      const values = new FormData(loginForm);
      const enteredUsername = String(values.get("email") || "").trim().toLowerCase();
      const enteredPassword = String(values.get("password") || "");
      const { data, error } = await client.auth.signInWithPassword({
        email: enteredUsername,
        password: enteredPassword,
      });
      submit.disabled = false;
      submit.innerHTML = 'Sign in <i data-lucide="arrow-right" aria-hidden="true"></i>';
      window.lucide?.createIcons();
      if (error) {
        showLoginError("Sign-in failed. Check your credentials and try again.");
        return;
      }
      await authorizeUser(data.user);
    });

    forgotPasswordButton.addEventListener("click", async () => {
      const email = String(loginForm.elements.email.value || "").trim().toLowerCase();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showLoginError("Enter the account email address to receive a reset link.");
        return;
      }
      forgotPasswordButton.disabled = true;
      showLoginError("");
      const { error } = await client.auth.resetPasswordForEmail(email, {
        redirectTo: "https://ruqo.pro/admin/",
      });
      showLoginError(error
        ? "We couldn't start password recovery. Check your email address and try again."
        : "If this account exists, a password reset link will arrive by email.");
      forgotPasswordButton.disabled = false;
    });

    passwordRecoveryForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      showPasswordRecovery("");
      const password = String(passwordRecoveryForm.elements.password.value || "");
      const confirmation = String(passwordRecoveryForm.elements.confirm_password.value || "");
      if (password.length < 10) {
        showPasswordRecovery("Use at least 10 characters for the new password.", true);
        return;
      }
      if (password !== confirmation) {
        showPasswordRecovery("The passwords do not match.", true);
        return;
      }
      const submit = passwordRecoveryForm.querySelector('[type="submit"]');
      submit.disabled = true;
      const { error } = await client.auth.updateUser({ password });
      submit.disabled = false;
      if (error) {
        showPasswordRecovery("The password could not be updated. Request a new recovery link.", true);
        return;
      }
      await client.auth.signOut();
      passwordRecoveryForm.hidden = true;
      loginForm.hidden = false;
      forgotPasswordButton.hidden = false;
      passwordRecoveryForm.reset();
      showLoginError("Password updated. Sign in with your new password.");
    });

    client.auth.onAuthStateChange((event) => {
      if (event === "PASSWORD_RECOVERY") {
        adminApp.hidden = true;
        loginScreen.hidden = false;
        loginForm.hidden = true;
        forgotPasswordButton.hidden = true;
        passwordRecoveryForm.hidden = false;
        showPasswordRecovery("");
      }
      if (event === "SIGNED_OUT") {
        adminApp.hidden = true;
        loginScreen.hidden = false;
        currentUser = null;
        loginForm.hidden = false;
        forgotPasswordButton.hidden = false;
        passwordRecoveryForm.hidden = true;
      }
    });

    $("#sign-out").addEventListener("click", async () => {
      if (localDemoMode) {
        localDemoMode = false;
        adminApp.hidden = true;
        localDevNotice.hidden = true;
        loginScreen.hidden = false;
        loginForm.reset();
        return;
      }
      const { error } = await client.auth.signOut();
      if (error) showToast("Sign out could not be completed.");
    });

    $("#admin-theme-toggle").addEventListener("click", () => {
      const current = document.documentElement.dataset.theme === "dark" ? "dark" : "light";
      setTheme(current === "dark" ? "light" : "dark");
    });

    $$('[data-admin-view]').forEach((button) =>
      button.addEventListener("click", () => setView(button.dataset.adminView)),
    );
    footerLanguageSelect.addEventListener("change", () => {
      captureFooterSettings();
      footerLanguage = footerLanguageSelect.value;
      renderFooterSettings();
    });
    $("#add-footer-section").addEventListener("click", () => {
      captureFooterSettings();
      const newId = `section-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      footerSectionsDraft.push({
        id: newId,
        type: "links",
        titleKey: "",
        titles: { en: "New section", ar: "قسم جديد", fr: "Nouvelle section", es: "Nueva sección", zh: "新分组" },
        links: [],
      });
      renderFooterSettings();
    });
    footerSectionsContainer.addEventListener("click", (event) => {
      const button = event.target.closest("[data-footer-action]");
      if (!button) return;
      captureFooterSettings();
      const sectionIndex = Number(button.dataset.sectionIndex);
      const linkIndex = Number(button.dataset.linkIndex);
      const section = footerSectionsDraft[sectionIndex];
      switch (button.dataset.footerAction) {
        case "move-section-up":
          [footerSectionsDraft[sectionIndex - 1], footerSectionsDraft[sectionIndex]] =
            [footerSectionsDraft[sectionIndex], footerSectionsDraft[sectionIndex - 1]];
          break;
        case "move-section-down":
          [footerSectionsDraft[sectionIndex], footerSectionsDraft[sectionIndex + 1]] =
            [footerSectionsDraft[sectionIndex + 1], footerSectionsDraft[sectionIndex]];
          break;
        case "delete-section":
          footerSectionsDraft.splice(sectionIndex, 1);
          break;
        case "add-link":
          section.links.push({
            id: `link-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
            labelKey: "",
            labels: { [footerLanguage]: "" },
            href: "",
          });
          break;
        case "move-link-up":
          [section.links[linkIndex - 1], section.links[linkIndex]] =
            [section.links[linkIndex], section.links[linkIndex - 1]];
          break;
        case "move-link-down":
          [section.links[linkIndex], section.links[linkIndex + 1]] =
            [section.links[linkIndex + 1], section.links[linkIndex]];
          break;
        case "delete-link":
          section.links.splice(linkIndex, 1);
          break;
        default:
          return;
      }
      renderFooterSettings();
    });
    let footerDrag = null;
    footerSectionsContainer.addEventListener("dragstart", (event) => {
      const linkRow = event.target.closest("[data-footer-link-row]");
      if (linkRow) {
        footerDrag = {
          type: "link",
          sectionIndex: Number(linkRow.dataset.sectionIndex),
          index: Number(linkRow.dataset.linkIndex),
        };
      } else {
        const sectionCard = event.target.closest("[data-footer-section-card]");
        if (!sectionCard) return;
        footerDrag = { type: "section", index: Number(sectionCard.dataset.sectionIndex) };
      }
      event.dataTransfer.effectAllowed = "move";
      event.dataTransfer.setData("text/plain", "footer-item");
    });
    footerSectionsContainer.addEventListener("dragover", (event) => {
      if (!footerDrag) return;
      const target = footerDrag.type === "link"
        ? event.target.closest("[data-footer-link-row]")
        : event.target.closest("[data-footer-section-card]");
      if (target) event.preventDefault();
    });
    footerSectionsContainer.addEventListener("drop", (event) => {
      if (!footerDrag) return;
      const target = footerDrag.type === "link"
        ? event.target.closest("[data-footer-link-row]")
        : event.target.closest("[data-footer-section-card]");
      if (!target) return;
      event.preventDefault();
      captureFooterSettings();
      const targetIndex = footerDrag.type === "link"
        ? Number(target.dataset.linkIndex)
        : Number(target.dataset.sectionIndex);
      if (footerDrag.type === "section" && footerDrag.index !== targetIndex) {
        const [moved] = footerSectionsDraft.splice(footerDrag.index, 1);
        footerSectionsDraft.splice(targetIndex, 0, moved);
      } else if (footerDrag.type === "link"
        && footerDrag.sectionIndex === Number(target.dataset.sectionIndex)
        && footerDrag.index !== targetIndex) {
        const links = footerSectionsDraft[footerDrag.sectionIndex].links;
        const [moved] = links.splice(footerDrag.index, 1);
        links.splice(targetIndex, 0, moved);
      }
      footerDrag = null;
      renderFooterSettings();
    });
    footerSectionsContainer.addEventListener("dragend", () => { footerDrag = null; });
    $("#add-category").addEventListener("click", openNewCategory);
    categoryForm.addEventListener("submit", saveCategory);
    $("#translate-category").addEventListener("click", generateCategoryTranslations);
    $("#review-category-translations").addEventListener("click", () => {
      const source = categorySource();
      for (const { language, field } of categoryReviewFields()) categorySources[language][field] = source[field];
      updateCategoryTranslationStatus();
      $("#category-translation-feedback").textContent = "Existing translations kept as reviewed. Save category to apply changes.";
    });
    categoryForm.addEventListener("input", (event) => {
      const match = /^(name|description)_(en|ar|fr|es|zh)$/.exec(event.target.name || "");
      if (!match) return;
      const [, field, language] = match;
      if (language !== "en") categorySources[language][field] = categorySource()[field];
      updateCategoryTranslationStatus();
    });
    categoryForm.elements.cover_file.addEventListener("change", () => {
      clearFormError(categoryError);
      const file = categoryForm.elements.cover_file.files?.[0];
      if (file && (file.size > 5 * 1024 * 1024 || !/^image\/(jpeg|png|webp)$/.test(file.type))) {
        categoryForm.elements.cover_file.value = "";
        revokeCategoryCoverPreview();
        renderCategoryCoverPreview();
        categoryError.textContent = "Choose a JPEG, PNG, or WebP cover of 5 MB or less.";
        categoryError.hidden = false;
        return;
      }
      revokeCategoryCoverPreview();
      if (file) {
        categoryCoverRemoved = false;
        categoryCoverObjectUrl = URL.createObjectURL(file);
      }
      renderCategoryCoverPreview();
    });
    $("#remove-category-cover").addEventListener("click", () => {
      revokeCategoryCoverPreview();
      categoryForm.elements.cover_file.value = "";
      categoryCoverRemoved = true;
      renderCategoryCoverPreview();
    });
    $("#category-cover-preview").addEventListener("error", () => {
      const pending = Boolean(categoryCoverObjectUrl);
      revokeCategoryCoverPreview();
      if (pending) categoryForm.elements.cover_file.value = "";
      $("#category-cover-preview").hidden = true;
      categoryError.textContent = pending ? "This file could not be read as an image. Choose a valid JPEG, PNG, or WebP."
        : "The saved category cover could not load. Replace or remove it.";
      categoryError.hidden = false;
    });
    categoryDialog.addEventListener("cancel", (event) => { if (categoryBusy) event.preventDefault(); });
    categoryDialog.addEventListener("close", revokeCategoryCoverPreview);
    $("#delete-category").addEventListener("click", deleteCategory);
    $$('[data-open-product]').forEach((button) => button.addEventListener("click", openNewProduct));
    $("#add-product-detail-image").addEventListener("click", addProductDetailImageRow);
    $("#add-product-gallery-image").addEventListener("click", addProductGalleryImageRow);
    $("#refresh-products").addEventListener("click", loadCatalog);
    $("#refresh-orders").addEventListener("click", loadOrders);
    $("#orders-search")?.addEventListener("input", renderOrders);
    $("#orders-status-filter")?.addEventListener("change", renderOrders);
    $("#orders-clear-filters")?.addEventListener("click", () => {
      if ($("#orders-search")) $("#orders-search").value = "";
      if ($("#orders-status-filter")) $("#orders-status-filter").value = "all";
      renderOrders();
    });
    bindInvoiceEditor();
    $("#order-detail-print-en")?.addEventListener("click", () => {
      if (activeDetailOrder) issueOrderInvoiceFromAdmin(activeDetailOrder);
    });
    $("#refresh-messages").addEventListener("click", loadContactMessages);
    const renderMessagesOnFilterChange = () => renderContactMessages();
    $("#messages-search").addEventListener("input", renderMessagesOnFilterChange);
    $("#messages-status-filter").addEventListener("change", renderMessagesOnFilterChange);
    const messagesDateFrom = $("#messages-date-from");
    const messagesDateTo = $("#messages-date-to");
    const updateMessageDateBounds = () => {
      messagesDateFrom.max = messagesDateTo.value;
      messagesDateTo.min = messagesDateFrom.value;
      renderContactMessages();
    };
    messagesDateFrom.addEventListener("change", updateMessageDateBounds);
    messagesDateTo.addEventListener("change", updateMessageDateBounds);
    const clearMessageFilters = () => {
      $("#messages-search").value = "";
      $("#messages-status-filter").value = "all";
      messagesDateFrom.value = "";
      messagesDateTo.value = "";
      updateMessageDateBounds();
    };
    $("#messages-clear-filters").addEventListener("click", clearMessageFilters);
    $$("[data-clear-message-filters]").forEach((button) => button.addEventListener("click", clearMessageFilters));
    $("#refresh-subscribers").addEventListener("click", loadNewsletterSubscribers);
    $("#refresh-product-reviews")?.addEventListener("click", loadAudienceProductReviews);
    $("#audience-reviews-search")?.addEventListener("input", renderAudienceProductReviews);
    $("#audience-show-empty-products")?.addEventListener("change", renderAudienceProductReviews);
    $("#add-home-spotlight").addEventListener("click", openNewHomepageSpotlight);
    $("#add-promotion").addEventListener("click", openNewPromotion);
    $("#add-banner")?.addEventListener("click", () => openNewBanner());
    brandSettingsForm.addEventListener("submit", saveBrandSettings);
    footerSettingsForm.addEventListener("submit", saveFooterSettings);
    homepageShowcaseForm.addEventListener("submit", saveHomepageShowcase);
    $("#delete-home-showcase-item").addEventListener("click", () => deleteHomepageSpotlight());
    homepageShowcaseForm.elements.product_slug.addEventListener("change", updateHomepageShowcasePreview);
    homepageShowcaseForm.elements.sale_enabled.addEventListener("change", updateHomepageShowcasePreview);
    homepageShowcaseForm.elements.sale_price.addEventListener("input", updateHomepageShowcasePreview);
    brandSettingsForm.elements.logo_file.addEventListener("change", () => {
      const preview = $("#brand-logo-preview");
      if (preview.dataset.objectUrl) URL.revokeObjectURL(preview.dataset.objectUrl);
      const file = brandSettingsForm.elements.logo_file.files?.[0];
      brandSettingsForm.dataset.resetLogo = "false";
      if (file) {
        preview.dataset.objectUrl = URL.createObjectURL(file);
        preview.src = preview.dataset.objectUrl;
      } else {
        preview.src = getBrandLogoUrl(brandSettings.logo_path);
      }
    });
    $("#reset-brand-logo").addEventListener("click", () => {
      brandSettingsForm.elements.logo_file.value = "";
      brandSettingsForm.dataset.resetLogo = "true";
      $("#brand-logo-preview").src = getDefaultBrandLogoUrl();
    });
    productSearch.addEventListener("input", renderCatalog);
    $$('[data-locale-tab]').forEach((button) =>
      button.addEventListener("click", () => setLocale(button.dataset.localeTab)),
    );
    $$('[data-close-dialog]').forEach((button) =>
      button.addEventListener("click", () => {
        const dialog = button.closest("dialog");
        if (dialog === categoryDialog && categoryBusy) return;
        dialog?.close();
      }),
    );
    [productDialog, categoryDialog, promotionDialog, bannerDialog, homepageShowcaseDialog].forEach((dialog) =>
      dialog.addEventListener("click", (event) => {
        if (event.target === dialog && !(dialog === categoryDialog && categoryBusy)) dialog.close();
      }),
    );
    $("#generate-product-combinations").addEventListener("click", generateProductCombinations);
    $("#add-product-quick-fact").addEventListener("click", addProductQuickFact);
    $("#add-product-performance-meter")?.addEventListener("click", addProductPerformanceMeter);
    $("#translate-product-performance")?.addEventListener("click", translateProductPerformance);
    $("#add-product-box-item")?.addEventListener("click", addProductBoxItem);
    $("#translate-product-box")?.addEventListener("click", translateProductBox);
    $("#add-product-faq-item")?.addEventListener("click", addProductFaqItem);
    $("#translate-product-faq")?.addEventListener("click", translateProductFaq);
    productQuickFactRows.addEventListener("input", () => renderProductQuickFactPreview());
    productQuickFactRows.addEventListener("change", () => renderProductQuickFactPreview());
    productForm.elements.currency.addEventListener("change", updateProductCurrencyLabels);
    $$('[data-add-option-value]').forEach((button) => {
      button.addEventListener("click", () => addProductOptionValue(button.dataset.addOptionValue));
    });
    $$('[data-option-entry]').forEach((input) => {
      input.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === ",") {
          event.preventDefault();
          addProductOptionValue(input.dataset.optionEntry);
        }
      });
    });
    productForm.addEventListener("submit", saveProduct);
    $("#translate-product-showcase")?.addEventListener("click", translateProductShowcase);
    for (const group of showcaseGroupIds) {
      productForm.elements[`showcase_${group}_file`]?.addEventListener("change", (event) => {
        const file = event.target.files?.[0];
        if (!file) return;
        if (!/^image\/(jpeg|png|webp)$/.test(file.type) || file.size > 10 * 1024 * 1024) {
          event.target.value = "";
          showProductError("Choose a PNG, JPEG, or WebP showcase image of 10 MB or less.");
          return;
        }
        if (pendingShowcaseObjectUrls[group]) URL.revokeObjectURL(pendingShowcaseObjectUrls[group]);
        pendingShowcaseFiles[group] = file;
        pendingShowcaseObjectUrls[group] = URL.createObjectURL(file);
        updateShowcasePreview(group);
      });
      productForm.elements[`showcase_${group}_image_url`]?.addEventListener("input", () => {
        updateShowcasePreview(group);
      });
      productForm.querySelector(`[data-showcase-clear-image="${group}"]`)?.addEventListener("click", () => {
        if (pendingShowcaseObjectUrls[group]) URL.revokeObjectURL(pendingShowcaseObjectUrls[group]);
        delete pendingShowcaseFiles[group];
        delete pendingShowcaseObjectUrls[group];
        if (productForm.elements[`showcase_${group}_file`]) productForm.elements[`showcase_${group}_file`].value = "";
        if (productForm.elements[`showcase_${group}_image_url`]) productForm.elements[`showcase_${group}_image_url`].value = "";
        updateShowcasePreview(group);
      });
    }
    productDialog.addEventListener("close", revokeShowcaseObjectUrls);
    bindProductEditorNavigation();
    promotionForm.addEventListener("submit", savePromotion);
    bannerForm?.addEventListener("submit", saveBanner);
    $("#add-home-promo")?.addEventListener("click", () => openNewBanner("home_promo"));
    $("#delete-product").addEventListener("click", deleteProduct);
    $("#delete-promotion").addEventListener("click", deletePromotion);
    $("#delete-banner")?.addEventListener("click", deleteBanner);
  }

  async function start() {
    bindNavigationShell();
    setTheme(readSavedTheme());
    if (isLocalDevMode) {
      try {
        const localDev = await import("/js/admin-local-dev.js");
        localDevCredentials = localDev.credentials;
        if (!localDevCredentials?.username || !localDevCredentials?.password) {
          throw new Error("Local development credentials are not configured.");
        }
        bindLocalDevEvents();
        window.lucide?.createIcons();
      } catch {
        showLoginError("Local preview credentials are not installed in this workspace.");
      }
      return;
    }
    if (!config?.url || !config?.publishableKey || !clientFactory) {
      showLoginError("Supabase client configuration is not available.");
      return;
    }
    client = clientFactory(config.url, config.publishableKey, {
      auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true },
    });
    window.RUQO_INIT_HOME_COPY_EDITOR(client);
    window.RUQO_INIT_HIGH_REFRESH_EDITOR(client);
    window.RUQO_INIT_PROMO_BANNER_SETTINGS(client);
    window.RUQO_INIT_FEATURES_EDITOR?.(client);
    window.RUQO_INIT_REVIEWS_EDITOR?.(client);
    window.RUQO_INIT_HELLO_PAGE_EDITOR?.(client);
    window.RUQO_INIT_HERO_EDITOR?.(client);
    window.RUQO_INIT_BIG_3_CARDS_EDITOR?.(client);
    bindEvents();
    const { data, error } = await client.auth.getSession();
    if (error) {
      showLoginError("Could not check the current session. Refresh and try again.");
      return;
    }
    if (data.session?.user) await authorizeUser(data.session.user);
  }

  function readSavedTheme() {
    try {
      const raw = localStorage.getItem("nours-theme");
      if (raw === "dark" || raw === '"dark"') return "dark";
      if (raw === "light" || raw === '"light"') return "light";
      const match = document.cookie.match(/(?:^|; )nours-theme=([^;]*)/);
      if (match) {
        const val = decodeURIComponent(match[1]);
        if (val === "dark" || val === '"dark"') return "dark";
        if (val === "light" || val === '"light"') return "light";
      }
      return "light";
    } catch {
      return "light";
    }
  }

  window.addEventListener("pageshow", () => {
    setTheme(readSavedTheme());
  });

  window.addEventListener("storage", (event) => {
    if (event.key === "nours-theme" || !event.key) {
      setTheme(readSavedTheme());
    }
  });

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") {
      setTheme(readSavedTheme());
    }
  });

  setTheme(readSavedTheme());
  window.lucide?.createIcons();
  start();
})();
