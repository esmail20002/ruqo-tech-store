(() => {
  const commerceScriptUrl = document.currentScript?.src || document.baseURI;
  const defaultLightLogoUrl = new URL("../images/new/li.png", commerceScriptUrl).href;
  const store = window.NoursStore;
  const products = window.NoursData.products;
  const page = document.body.dataset.page;
  const root = document.querySelector("[data-page-root]");
  let productQuantity = 1;
  let language = store.getLanguage();
  let checkoutPromotion = null;
  let checkoutCouponCode = "";
  let checkoutCouponMessage = "";
  let checkoutCouponMessageIsError = false;
  let selectedReviewPhotos = [];
  let reviewVoteAuthClient = null;
  let accountAuthUser = null;
  let accountAuthMode = "signup";
  let accountActiveSection = "account";
  let accountAuthMessage = "";
  let accountAuthError = false;
  let accountAuthInitialized = false;
  let aboutRevealObserver = null;
  function getReviewVoteAuthClient() {
    const config = window.RUQO_SUPABASE_CONFIG;
    const createClient = window.supabase?.createClient;
    if (!config?.url || !config?.publishableKey || !createClient) return null;
    if (!reviewVoteAuthClient) {
      reviewVoteAuthClient = createClient(config.url, config.publishableKey, {
        auth: {
          persistSession: true,
          autoRefreshToken: true,
          detectSessionInUrl: true,
          storageKey: "ruqo-review-vote-auth-token",
        },
      });
    }
    return reviewVoteAuthClient;
  }
  function parseReviewPhotos(raw) {
    if (!raw) return [];
    if (Array.isArray(raw)) return raw.filter(Boolean);
    if (typeof raw === "string") {
      const trimmed = raw.trim();
      if (!trimmed) return [];
      if (trimmed.startsWith("[") && trimmed.endsWith("]")) {
        try {
          const parsed = JSON.parse(trimmed);
          if (Array.isArray(parsed)) return parsed.filter(Boolean);
        } catch (_) {}
      }
      return [trimmed];
    }
    return [];
  }
  const text = {
    en: {
      home: "Home",
      products: "Shop",
      wishlist: "Wishlist",
      cart: "Bag",
      account: "Account",
      support: "Help",
      switch: "العربية",
      rights: "© 2026 WEEXEY. All rights reserved.",
      terms: "Terms",
      privacy: "Privacy",
      shippingInfo: "Delivery",
      about: "About us",
      currencyLabel: "Change currency",
      previousImage: "Previous image",
      nextImage: "Next image",
      chooseVariant: "Choose an option",
      storage: "Storage",
      size: "Size",
      color: "Color",
      category: "Category",
      detailedSpecs: "View detailed specifications",
      hideSpecs: "Hide detailed specifications",
      detailsTitle: "Detailed specifications",
      aboutTitle: "Technology, chosen with care.",
      aboutIntro:
        "WEEXEY brings considered technology and thoughtful service together, so every device feels like the right choice.",
      aboutStory:
        "We built WEEXEY around a simple belief: buying technology should feel clear, considered, and dependable. Our collection focuses on useful innovation, trusted brands, and support that continues after delivery.",
      aboutValues: [
        "Curated, useful technology",
        "Clear service from checkout to delivery",
        "Support that stays with you",
      ],
      eyebrow: "WEEXEY · considered technology",
      product: "Product details",
      notFound: "We couldn't find that product.",
      backShop: "Back to products",
      inStock: "In stock · ready to ship",
      outStock: "Currently unavailable",
      add: "Add to bag",
      added: "Added to your bag",
      saved: "Saved",
      save: "Save to wishlist",
      rating: "customer reviews",
      features: "Highlights",
      delivery: "Free delivery over 299 SAR",
      warranty: "2-year warranty",
      returns: "7-day returns",
      emptyWishTitle: "Your wishlist is waiting",
      emptyWish: "Save the products you love and find them here.",
      browse: "Explore products",
      savedCount: "saved products",
      moveToBag: "Add to bag",
      remove: "Remove",
      emptyCartTitle: "Your bag is empty",
      emptyCart: "Add something you love to get started.",
      continue: "Continue shopping",
      orderSummary: "Order summary",
      subtotal: "Subtotal",
      shippingCost: "Delivery",
      free: "Free",
      total: "Total",
      checkout: "Continue to checkout",
      shippingNote:
        "Delivery is free on orders over 299 SAR. Taxes are included.",
      bag: "Shopping bag",
      bagIntro: "Review your items before checkout.",
      checkoutTitle: "Checkout",
      checkoutIntro: "Complete your details below for expedited fulfillment and insured courier delivery.",
      checkoutStep1: "Shipping destination",
      checkoutStep2: "Payment & verification",
      checkoutTrust1: "256-Bit Encrypted Checkout",
      checkoutTrust2: "Official 2-Year Warranty",
      checkoutTrust3: "7-Day Hassle-Free Returns",
      checkoutReviewTitle: "Bag overview",
      codBadge: "Cash or Card on Delivery",
      codNotice: "Payment is collected safely at your doorstep via contactless POS terminal or cash.",
      orderConfirmedBadge: "ORDER SECURED & CONFIRMED",
      orderCelebration: "Your order has been placed successfully!",
      orderSubtitle: "Thank you for shopping with WEEXEY. Your order has been received and is now being prepared for expedited dispatch.",
      orderNumberLabel: "Official Order Number",
      orderCopyBtn: "Copy",
      orderCopiedBtn: "Copied!",
      orderStatusTitle: "Fulfillment & Delivery Progress",
      stepConfirmed: "Order Confirmed",
      stepConfirmedDesc: "Payment set to COD",
      stepProcessing: "Quality Check & Packing",
      stepProcessingDesc: "At WEEXEY central hub",
      stepShipping: "Out for Delivery",
      stepShippingDesc: "Direct express courier",
      stepDelivered: "Doorstep Handover",
      stepDeliveredDesc: "Inspect & pay upon arrival",
      orderItemsTitle: "Purchased Items",
      deliveryDetailsTitle: "Delivery Destination",
      recipientLabel: "Recipient",
      contactLabel: "Contact Phone",
      addressLabel: "Shipping Address",
      notesLabel: "Courier Instructions",
      receiptTitle: "VIP Order Receipt",
      paymentMethodLabel: "Payment Method",
      orderDateLabel: "Order Date",
      estDeliveryLabel: "Estimated Delivery",
      estDeliveryVal: "1–2 Business Days",
      printReceipt: "Print Official Receipt",
      viewMyOrders: "View in Account",
      continueShopping: "Continue Shopping",
      warrantyNote: "Full 2-Year Regional Warranty Included",
      conciergeNote: "Questions about your shipment? Our support concierge is here to assist 24/7.",
      contact: "Contact details",
      fullName: "Full name",
      email: "Email address",
      phone: "Mobile number",
      deliveryAddress: "Delivery address",
      city: "City",
      address: "Street address",
      postal: "Postal code",
      notes: "Delivery notes (optional)",
      payment: "Payment method",
      cod: "Cash on delivery",
      codNote: "Pay by cash or card when your order arrives.",
      confirmOrder: "Place order",
      noPayment:
        "This storefront demo does not collect or process online payments.",
      checkoutUnavailable: "Checkout is temporarily unavailable. Please try again later.",
      checkoutFailed: "We couldn't place your order. Your bag is unchanged; please try again.",
      orderPlaced: "Order confirmed",
      thankYou: "Thank you. Your order has been saved.",
      orderNumber: "Order number",
      viewAccount: "View your orders",
      profile: "Profile",
      settings: "Preferences",
      orders: "Orders",
      saveProfile: "Save profile",
      profileSaved: "Your profile has been saved.",
      updates: "Order updates",
      updatesNote: "Receive updates about deliveries and order status.",
      offers: "Offers and new arrivals",
      offersNote: "Receive occasional product news and store offers.",
      saveSettings: "Save preferences",
      settingsSaved: "Your preferences have been saved.",
      noOrders: "No orders yet",
      noOrdersNote: "Completed orders will appear here.",
      status: "Confirmed",
      helpTitle: "How can we help?",
      helpIntro:
        "Clear answers about delivery, payments, returns, and your account.",
      faq: "Frequently asked questions",
      deliveryTitle: "Delivery",
      deliveryBody:
        "We deliver across Saudi Arabia. Standard delivery usually arrives within 1–2 business days. Delivery is free on orders above 299 SAR; otherwise a 25 SAR delivery fee applies.",
      paymentsTitle: "Payment",
      paymentsBody:
        "Choose cash or card on delivery during checkout. Online card processing is not enabled in this storefront demo.",
      returnsTitle: "Returns and warranty",
      returnsBody:
        "You can request a return within 7 days of delivery for eligible items in their original condition. Products include a 2-year warranty against manufacturing defects.",
      accountTitle: "Orders and account",
      accountBody:
        "Your profile, preferences, wishlist, and demo order history are stored in this browser. No account or server-side customer record is created.",
      faqDelivery: "How long does delivery take?",
      faqDeliveryAnswer:
        "Most orders arrive in 1–2 business days. Remote areas may take longer; the support team can help with delivery questions.",
      faqReturn: "How do I request a return?",
      faqReturnAnswer:
        "Contact us within 7 days of receiving an eligible product. Keep the item and its accessories in their original condition.",
      faqWarranty: "What does the warranty cover?",
      faqWarrantyAnswer:
        "The 2-year warranty covers manufacturing defects. Accidental damage and normal wear are not included.",
      contactTitle: "Contact WEEXEY",
      contactIntro: "Send a message and our support team will get back to you.",
      message: "Your message",
      sendMessage: "Send message",
      messageSent:
        "Your message is ready. Contact hello@noursstore.com for a real response.",
      termsTitle: "Terms of use",
      termsBody:
        "Product availability, prices, and delivery estimates shown here are illustrative and may change. Orders placed in this demo are stored only in your current browser and are not transmitted to a retailer. A real purchase requires a connected commerce and payment service.",
      privacyTitle: "Privacy notice",
      privacyBody:
        "This storefront demo keeps wishlist, cart, profile, preferences, and order history in local browser storage. The contact form does not transmit messages. Clearing browser storage removes this locally saved information.",
      helpLink: "Help & store policies",
      qty: "Quantity",
      item: "item",
      items: "items",
      cityDefault: "Riyadh",
      supportPhone: "+966 50 000 0000",
      supportEmail: "hello@noursstore.com",
      lowStock: "Only one left in stock",
      languageSaved: "Language preference saved in this browser.",
      categoryNames: {
        phones: "Phones",
        laptops: "Laptops",
        audio: "Audio",
        wearables: "Wearables",
      },
    },
    ar: {
      home: "الرئيسية",
      products: "تسوق",
      wishlist: "المفضلة",
      cart: "السلة",
      account: "حسابي",
      support: "المساعدة",
      switch: "English",
      rights: "© 2026 WEEXEY. جميع الحقوق محفوظة.",
      terms: "الشروط",
      privacy: "الخصوصية",
      shippingInfo: "التوصيل",
      about: "من نحن",
      currencyLabel: "تغيير العملة",
      previousImage: "الصورة السابقة",
      nextImage: "الصورة التالية",
      chooseVariant: "اختر الخيار المناسب",
      storage: "السعة التخزينية",
      size: "المقاس",
      color: "اللون",
      category: "الفئة",
      detailedSpecs: "عرض المواصفات التفصيلية",
      hideSpecs: "إخفاء المواصفات التفصيلية",
      detailsTitle: "المواصفات التفصيلية",
      aboutTitle: "تقنية مختارة بعناية.",
      aboutIntro:
        "يجمع WEEXEY بين التقنية المدروسة والخدمة الموثوقة لتجد الجهاز الأنسب لك.",
      aboutStory:
        "أسسنا WEEXEY على قناعة بسيطة: شراء التقنية يجب أن يكون واضحًا ومدروسًا ويمكن الاعتماد عليه. نختار ابتكارات عملية وعلامات موثوقة، ونقدم دعمًا يستمر حتى بعد التوصيل.",
      aboutValues: [
        "تقنيات عملية مختارة بعناية",
        "خدمة واضحة من الطلب حتى التوصيل",
        "دعم يستمر معك",
      ],
      eyebrow: "WEEXEY · تقنية مختارة بعناية",
      product: "تفاصيل المنتج",
      notFound: "لم نعثر على هذا المنتج.",
      backShop: "العودة للمنتجات",
      inStock: "متوفر · جاهز للشحن",
      outStock: "غير متوفر حاليًا",
      add: "أضف إلى السلة",
      added: "أضيف إلى سلتك",
      saved: "أضيف للمفضلة",
      save: "أضف للمفضلة",
      rating: "تقييمات العملاء",
      features: "أبرز الميزات",
      delivery: "توصيل مجاني للطلبات فوق 299 ر.س",
      warranty: "ضمان سنتين",
      returns: "استرجاع خلال 7 أيام",
      emptyWishTitle: "قائمة المفضلة بانتظارك",
      emptyWish: "احفظ المنتجات التي أعجبتك لتجدها هنا.",
      browse: "استكشف المنتجات",
      savedCount: "منتجات محفوظة",
      moveToBag: "أضف إلى السلة",
      remove: "إزالة",
      emptyCartTitle: "سلتك فارغة",
      emptyCart: "أضف المنتجات التي تعجبك لتبدأ.",
      continue: "متابعة التسوق",
      orderSummary: "ملخص الطلب",
      subtotal: "المجموع الفرعي",
      shippingCost: "التوصيل",
      free: "مجاني",
      total: "الإجمالي",
      checkout: "متابعة إلى الدفع",
      shippingNote: "التوصيل مجاني للطلبات فوق 299 ر.س. الضرائب مشمولة.",
      bag: "سلة التسوق",
      bagIntro: "راجع المنتجات قبل إتمام الطلب.",
      checkoutTitle: "إتمام الطلب",
      checkoutIntro: "أدخل بيانات الاستلام أدناه لتجهيز شحنتك فوراً وتوصيلها مع التأمين الشامل.",
      checkoutStep1: "وجهة التوصيل والاستلام",
      checkoutStep2: "طريقة الدفع والتأكيد",
      checkoutTrust1: "طلب آمن ومشفر 256-Bit",
      checkoutTrust2: "ضمان رسمي شامل سنتين",
      checkoutTrust3: "استرجاع مجاني خلال 7 أيام",
      checkoutReviewTitle: "نظرة على السلة",
      codBadge: "الدفع عند الاستلام (كاش أو مدى/بطاقة)",
      codNotice: "يتم تحصيل المبلغ عند باب منزلك بكل أمان عبر جهاز مدى للبطاقات أو نقداً.",
      orderConfirmedBadge: "تم تأكيد وتسجيل الطلب رسميًا",
      orderCelebration: "تهانينا! تم تأكيد طلبك بنجاح",
      orderSubtitle: "شكرًا لثقتك في WEEXEY. تم إدراج طلبك في نظام التجهيز الفوري وجارٍ تحضيره للشحن السريع والمؤمّن.",
      orderNumberLabel: "رقم الطلب الرسمي",
      orderCopyBtn: "نسخ",
      orderCopiedBtn: "تم النسخ!",
      orderStatusTitle: "مراحل الشحن والتوصيل",
      stepConfirmed: "تأكيد الطلب",
      stepConfirmedDesc: "الدفع عند الاستلام",
      stepProcessing: "التجهيز والفحص",
      stepProcessingDesc: "في مستودعات WEEXEY",
      stepShipping: "جاري التوصيل",
      stepShippingDesc: "مع مندوب الشحن السريع",
      stepDelivered: "الاستلام والتسليم",
      stepDeliveredDesc: "المعاينة والدفع عند الباب",
      orderItemsTitle: "المنتجات المطلوبة",
      deliveryDetailsTitle: "عنوان وبيانات التوصيل",
      recipientLabel: "اسم المستلم",
      contactLabel: "رقم التواصل",
      addressLabel: "عنوان التوصيل",
      notesLabel: "ملاحظات التوصيل",
      receiptTitle: "الفاتورة الرقمية المعتمدة",
      paymentMethodLabel: "طريقة الدفع",
      orderDateLabel: "تاريخ الطلب",
      estDeliveryLabel: "موعد التوصيل المتوقع",
      estDeliveryVal: "خلال 1–2 يوم عمل",
      printReceipt: "طباعة الفاتورة",
      viewMyOrders: "عرض الطلب في حسابي",
      continueShopping: "متابعة التسوق",
      warrantyNote: "مشمول بالضمان الذهبي لمدة سنتين",
      conciergeNote: "هل لديك أي استفسار حول شحنتك؟ فريق خدمة العملاء متاح لمساعدتك على مدار الساعة.",
      contact: "بيانات التواصل",
      fullName: "الاسم الكامل",
      email: "البريد الإلكتروني",
      phone: "رقم الجوال",
      deliveryAddress: "عنوان التوصيل",
      city: "المدينة",
      address: "عنوان الشارع",
      postal: "الرمز البريدي",
      notes: "ملاحظات التوصيل (اختياري)",
      payment: "طريقة الدفع",
      cod: "الدفع عند الاستلام",
      codNote: "ادفع نقدًا أو بالبطاقة عند وصول الطلب.",
      confirmOrder: "تأكيد الطلب",
      noPayment:
        "هذه النسخة التجريبية لا تجمع المدفوعات الإلكترونية ولا تعالجها.",
      checkoutUnavailable: "إتمام الطلب غير متاح مؤقتًا. حاول مرة أخرى لاحقًا.",
      checkoutFailed: "تعذر تسجيل طلبك. لم تتغير السلة؛ يرجى المحاولة مجددًا.",
      orderPlaced: "تم تأكيد الطلب",
      thankYou: "شكرًا لك. تم حفظ طلبك.",
      orderNumber: "رقم الطلب",
      viewAccount: "عرض طلباتك",
      profile: "الملف الشخصي",
      settings: "التفضيلات",
      orders: "الطلبات",
      saveProfile: "حفظ الملف الشخصي",
      profileSaved: "تم حفظ بياناتك.",
      updates: "تحديثات الطلبات",
      updatesNote: "استقبل تحديثات التوصيل وحالة الطلب.",
      offers: "العروض والمنتجات الجديدة",
      offersNote: "استقبل أخبار المنتجات والعروض من وقت لآخر.",
      saveSettings: "حفظ التفضيلات",
      settingsSaved: "تم حفظ تفضيلاتك.",
      noOrders: "لا توجد طلبات بعد",
      noOrdersNote: "ستظهر طلباتك المكتملة هنا.",
      status: "مؤكد",
      helpTitle: "كيف يمكننا مساعدتك؟",
      helpIntro: "إجابات واضحة حول التوصيل والدفع والاسترجاع وحسابك.",
      faq: "الأسئلة الشائعة",
      deliveryTitle: "التوصيل",
      deliveryBody:
        "نوصل إلى جميع مناطق المملكة. يصل التوصيل المعتاد خلال يوم إلى يومي عمل. التوصيل مجاني للطلبات فوق 299 ر.س، وتُضاف رسوم 25 ر.س للطلبات الأقل.",
      paymentsTitle: "الدفع",
      paymentsBody:
        "اختر الدفع نقدًا أو بالبطاقة عند الاستلام. الدفع الإلكتروني غير مفعل في هذه النسخة التجريبية.",
      returnsTitle: "الاسترجاع والضمان",
      returnsBody:
        "يمكنك طلب استرجاع المنتجات المؤهلة خلال 7 أيام من الاستلام وبحالتها الأصلية. تشمل المنتجات ضمانًا لمدة سنتين ضد عيوب التصنيع.",
      accountTitle: "الطلبات والحساب",
      accountBody:
        "يتم حفظ ملفك وتفضيلاتك ومفضلتك وسجل الطلبات التجريبي في هذا المتصفح. لا يتم إنشاء حساب أو سجل عميل على خادم.",
      faqDelivery: "كم يستغرق التوصيل؟",
      faqDeliveryAnswer:
        "تصل معظم الطلبات خلال يوم إلى يومي عمل. قد يستغرق التوصيل للمناطق البعيدة وقتًا أطول، ويسعد فريق الدعم بمساعدتك.",
      faqReturn: "كيف أطلب استرجاعًا؟",
      faqReturnAnswer:
        "تواصل معنا خلال 7 أيام من استلام المنتج المؤهل. حافظ على المنتج وملحقاته بحالتها الأصلية.",
      faqWarranty: "ما الذي يشمله الضمان؟",
      faqWarrantyAnswer:
        "يغطي الضمان لمدة سنتين عيوب التصنيع. لا يشمل التلف العرضي أو الاستهلاك المعتاد.",
      contactTitle: "تواصل مع WEEXEY",
      contactIntro: "أرسل رسالتك وسيتواصل معك فريق الدعم.",
      message: "رسالتك",
      sendMessage: "إرسال الرسالة",
      messageSent: "تم تجهيز رسالتك. للتواصل الفعلي راسل hello@noursstore.com.",
      termsTitle: "شروط الاستخدام",
      termsBody:
        "الأسعار والتوفر ومواعيد التوصيل المعروضة للتوضيح وقد تتغير. تُحفظ الطلبات التجريبية في متصفحك فقط ولا تُرسل إلى متجر. يتطلب الشراء الفعلي ربط خدمات التجارة والدفع.",
      privacyTitle: "سياسة الخصوصية",
      privacyBody:
        "تحفظ هذه النسخة التجريبية المفضلة والسلة والملف الشخصي والتفضيلات وسجل الطلبات في تخزين المتصفح المحلي. لا ترسل نماذج التواصل الرسائل. يؤدي مسح بيانات المتصفح إلى حذف المعلومات المحفوظة محليًا.",
      helpLink: "المساعدة وسياسات المتجر",
      qty: "الكمية",
      item: "منتج",
      items: "منتجات",
      cityDefault: "الرياض",
      supportPhone: "+966 50 000 0000",
      supportEmail: "hello@noursstore.com",
      lowStock: "بقيت قطعة واحدة فقط",
      languageSaved: "حُفظ اختيار اللغة في هذا المتصفح.",
      categoryNames: {
        phones: "الهواتف",
        laptops: "اللابتوبات",
        audio: "الصوتيات",
        wearables: "الأجهزة القابلة للارتداء",
      },
    },
    fr: {
      home: "Accueil", products: "Boutique", wishlist: "Favoris", cart: "Panier", account: "Compte", support: "Aide", switch: "العربية", rights: "© 2026 WEEXEY. Tous droits réservés.", terms: "Conditions", privacy: "Confidentialité", shippingInfo: "Livraison", about: "À propos", currencyLabel: "Changer de devise", previousImage: "Image précédente", nextImage: "Image suivante", chooseVariant: "Choisir une option", storage: "Stockage", size: "Taille", color: "Couleur", category: "Catégorie", detailedSpecs: "Voir les caractéristiques détaillées", hideSpecs: "Masquer les caractéristiques", detailsTitle: "Caractéristiques détaillées", aboutTitle: "La technologie, choisie avec soin.", aboutIntro: "WEEXEY réunit technologie réfléchie et service attentif pour que chaque appareil soit le bon choix.", aboutStory: "Nous avons créé WEEXEY avec une conviction simple : acheter de la technologie doit être clair, réfléchi et fiable. Notre sélection privilégie l’innovation utile, les marques reconnues et un accompagnement qui continue après la livraison.", aboutValues: ["Technologie utile et soigneusement sélectionnée", "Un service clair de la commande à la livraison", "Une assistance toujours à vos côtés"], eyebrow: "WEEXEY · la technologie en toute confiance", product: "Détails du produit", notFound: "Ce produit est introuvable.", backShop: "Retour aux produits", inStock: "En stock · prêt à expédier", outStock: "Actuellement indisponible", add: "Ajouter au panier", added: "Ajouté au panier", saved: "Enregistré", save: "Ajouter aux favoris", rating: "avis clients", features: "Points forts", delivery: "Livraison offerte dès 299 SAR", warranty: "Garantie de 2 ans", returns: "Retours sous 7 jours", emptyWishTitle: "Votre liste de favoris vous attend", emptyWish: "Enregistrez vos produits préférés pour les retrouver ici.", browse: "Découvrir les produits", savedCount: "produits enregistrés", moveToBag: "Ajouter au panier", remove: "Supprimer", emptyCartTitle: "Votre panier est vide", emptyCart: "Ajoutez un produit pour commencer.", continue: "Continuer les achats", orderSummary: "Récapitulatif de commande", subtotal: "Sous-total", shippingCost: "Livraison", free: "Offerte", total: "Total", checkout: "Continuer vers le paiement", shippingNote: "Livraison offerte dès 299 SAR. Taxes comprises.", bag: "Panier", bagIntro: "Vérifiez vos articles avant de commander.", checkoutTitle: "Finaliser la commande", checkoutIntro: "Quelques informations et votre commande est prête.", contact: "Coordonnées", fullName: "Nom complet", email: "Adresse e-mail", phone: "Téléphone portable", deliveryAddress: "Adresse de livraison", city: "Ville", address: "Adresse", postal: "Code postal", notes: "Instructions de livraison (facultatif)", payment: "Mode de paiement", cod: "Paiement à la livraison", codNote: "Payez en espèces ou par carte à la réception.", confirmOrder: "Confirmer la commande", noPayment: "Cette démo ne collecte ni ne traite les paiements en ligne.", orderPlaced: "Commande confirmée", thankYou: "Merci. Votre commande a été enregistrée.", orderNumber: "Numéro de commande", viewAccount: "Voir vos commandes", profile: "Profil", settings: "Préférences", orders: "Commandes", saveProfile: "Enregistrer le profil", profileSaved: "Votre profil a été enregistré.", updates: "Suivi des commandes", updatesNote: "Recevez des nouvelles sur la livraison et le statut de vos commandes.", offers: "Offres et nouveautés", offersNote: "Recevez occasionnellement des actualités et des offres.", saveSettings: "Enregistrer les préférences", settingsSaved: "Vos préférences ont été enregistrées.", noOrders: "Aucune commande", noOrdersNote: "Vos commandes terminées apparaîtront ici.", status: "Confirmée", helpTitle: "Comment pouvons-nous vous aider ?", helpIntro: "Des réponses claires sur la livraison, le paiement, les retours et votre compte.", faq: "Questions fréquentes", deliveryTitle: "Livraison", deliveryBody: "Nous livrons dans toute l’Arabie saoudite. La livraison standard prend généralement 1 à 2 jours ouvrés. Elle est offerte dès 299 SAR ; sinon, des frais de 25 SAR s’appliquent.", paymentsTitle: "Paiement", paymentsBody: "Choisissez le paiement en espèces ou par carte à la livraison. Le paiement en ligne n’est pas disponible dans cette démo.", returnsTitle: "Retours et garantie", returnsBody: "Vous pouvez demander le retour des articles éligibles sous 7 jours, dans leur état d’origine. Les produits bénéficient d’une garantie de 2 ans contre les défauts de fabrication.", accountTitle: "Commandes et compte", accountBody: "Votre profil, vos préférences, vos favoris et l’historique de démonstration sont enregistrés dans ce navigateur. Aucun compte ni dossier client n’est créé sur un serveur.", faqDelivery: "Quel est le délai de livraison ?", faqDeliveryAnswer: "La plupart des commandes arrivent sous 1 à 2 jours ouvrés. Les zones éloignées peuvent nécessiter plus de temps.", faqReturn: "Comment demander un retour ?", faqReturnAnswer: "Contactez-nous sous 7 jours après la réception d’un produit éligible et gardez-le avec ses accessoires dans leur état d’origine.", faqWarranty: "Que couvre la garantie ?", faqWarrantyAnswer: "La garantie de 2 ans couvre les défauts de fabrication, mais pas les dommages accidentels ni l’usure normale.", contactTitle: "Contacter WEEXEY", contactIntro: "Envoyez-nous un message, notre équipe vous répondra.", message: "Votre message", sendMessage: "Envoyer le message", messageSent: "Votre message est prêt. Pour une réponse, écrivez à hello@noursstore.com.", termsTitle: "Conditions d’utilisation", termsBody: "Les disponibilités, prix et délais affichés sont indicatifs et peuvent changer. Les commandes de démonstration restent dans ce navigateur et ne sont pas transmises à un commerçant. Un achat réel nécessite un service de commerce et de paiement connecté.", privacyTitle: "Avis de confidentialité", privacyBody: "Cette démo conserve favoris, panier, profil, préférences et commandes dans le stockage local du navigateur. Le formulaire de contact n’envoie pas de messages. Effacer les données du navigateur supprimera ces informations.", helpLink: "Aide et politiques du magasin", qty: "Quantité", item: "article", items: "articles", cityDefault: "Riyad", supportPhone: "+966 50 000 0000", supportEmail: "hello@noursstore.com", lowStock: "Plus qu’un exemplaire", languageSaved: "La langue a été enregistrée dans ce navigateur.", categoryNames: { phones: "Téléphones", laptops: "Ordinateurs portables", audio: "Audio", wearables: "Objets connectés" },
    },
    es: {
      home: "Inicio", products: "Tienda", wishlist: "Favoritos", cart: "Carrito", account: "Cuenta", support: "Ayuda", switch: "العربية", rights: "© 2026 WEEXEY. Todos los derechos reservados.", terms: "Condiciones", privacy: "Privacidad", shippingInfo: "Envío", about: "Sobre nosotros", currencyLabel: "Cambiar moneda", previousImage: "Imagen anterior", nextImage: "Imagen siguiente", chooseVariant: "Elige una opción", storage: "Almacenamiento", size: "Tamaño", color: "Color", category: "Categoría", detailedSpecs: "Ver especificaciones detalladas", hideSpecs: "Ocultar especificaciones", detailsTitle: "Especificaciones detalladas", aboutTitle: "Tecnología elegida con cuidado.", aboutIntro: "WEEXEY une tecnología bien pensada y un servicio atento para ayudarte a elegir el dispositivo adecuado.", aboutStory: "Creamos WEEXEY con una idea sencilla: comprar tecnología debe ser fácil, consciente y fiable. Nuestra selección prioriza la innovación útil, las marcas de confianza y el soporte que continúa después de la entrega.", aboutValues: ["Tecnología útil y cuidadosamente seleccionada", "Servicio claro desde el pedido hasta la entrega", "Asistencia que sigue contigo"], eyebrow: "WEEXEY · tecnología con criterio", product: "Detalles del producto", notFound: "No encontramos este producto.", backShop: "Volver a productos", inStock: "Disponible · listo para enviar", outStock: "No disponible actualmente", add: "Añadir al carrito", added: "Añadido al carrito", saved: "Guardado", save: "Guardar en favoritos", rating: "opiniones de clientes", features: "Características", delivery: "Envío gratis a partir de 299 SAR", warranty: "Garantía de 2 años", returns: "Devoluciones en 7 días", emptyWishTitle: "Tu lista de favoritos te espera", emptyWish: "Guarda tus productos favoritos y encuéntralos aquí.", browse: "Explorar productos", savedCount: "productos guardados", moveToBag: "Añadir al carrito", remove: "Eliminar", emptyCartTitle: "Tu carrito está vacío", emptyCart: "Añade algo que te guste para empezar.", continue: "Seguir comprando", orderSummary: "Resumen del pedido", subtotal: "Subtotal", shippingCost: "Envío", free: "Gratis", total: "Total", checkout: "Continuar al pago", shippingNote: "Envío gratis en pedidos superiores a 299 SAR. Impuestos incluidos.", bag: "Carrito", bagIntro: "Revisa tus artículos antes de finalizar el pedido.", checkoutTitle: "Finalizar compra", checkoutIntro: "Completa unos datos y prepararemos tu pedido.", contact: "Datos de contacto", fullName: "Nombre completo", email: "Correo electrónico", phone: "Móvil", deliveryAddress: "Dirección de entrega", city: "Ciudad", address: "Dirección", postal: "Código postal", notes: "Notas de entrega (opcional)", payment: "Método de pago", cod: "Pago contra entrega", codNote: "Paga en efectivo o con tarjeta cuando llegue tu pedido.", confirmOrder: "Confirmar pedido", noPayment: "Esta demostración no recopila ni procesa pagos en línea.", orderPlaced: "Pedido confirmado", thankYou: "Gracias. Tu pedido se ha guardado.", orderNumber: "Número de pedido", viewAccount: "Ver tus pedidos", profile: "Perfil", settings: "Preferencias", orders: "Pedidos", saveProfile: "Guardar perfil", profileSaved: "Tu perfil se ha guardado.", updates: "Actualizaciones del pedido", updatesNote: "Recibe novedades sobre la entrega y el estado del pedido.", offers: "Ofertas y novedades", offersNote: "Recibe ocasionalmente noticias y ofertas de la tienda.", saveSettings: "Guardar preferencias", settingsSaved: "Tus preferencias se han guardado.", noOrders: "Aún no hay pedidos", noOrdersNote: "Aquí aparecerán tus pedidos completados.", status: "Confirmado", helpTitle: "¿Cómo podemos ayudarte?", helpIntro: "Respuestas claras sobre envíos, pagos, devoluciones y tu cuenta.", faq: "Preguntas frecuentes", deliveryTitle: "Envío", deliveryBody: "Enviamos a toda Arabia Saudí. La entrega estándar suele tardar entre 1 y 2 días laborables. El envío es gratis a partir de 299 SAR; en pedidos menores se aplican 25 SAR.", paymentsTitle: "Pago", paymentsBody: "Puedes pagar en efectivo o con tarjeta al recibir el pedido. El pago en línea no está habilitado en esta demostración.", returnsTitle: "Devoluciones y garantía", returnsBody: "Puedes solicitar la devolución de productos elegibles en un plazo de 7 días y en su estado original. Los productos incluyen 2 años de garantía frente a defectos de fabricación.", accountTitle: "Pedidos y cuenta", accountBody: "Tu perfil, preferencias, favoritos e historial de pedidos de prueba se guardan en este navegador. No se crea una cuenta ni un registro de cliente en un servidor.", faqDelivery: "¿Cuánto tarda el envío?", faqDeliveryAnswer: "La mayoría de los pedidos llegan en 1 o 2 días laborables. Las zonas remotas pueden tardar algo más.", faqReturn: "¿Cómo solicito una devolución?", faqReturnAnswer: "Contáctanos dentro de los 7 días posteriores a recibir un producto elegible y conserva el artículo con sus accesorios en su estado original.", faqWarranty: "¿Qué cubre la garantía?", faqWarrantyAnswer: "La garantía de 2 años cubre defectos de fabricación; no incluye daños accidentales ni desgaste normal.", contactTitle: "Contacta con WEEXEY", contactIntro: "Envíanos un mensaje y nuestro equipo de soporte te responderá.", message: "Tu mensaje", sendMessage: "Enviar mensaje", messageSent: "Tu mensaje está preparado. Para recibir respuesta, escribe a hello@noursstore.com.", termsTitle: "Condiciones de uso", termsBody: "La disponibilidad, los precios y los plazos de entrega son orientativos y pueden cambiar. Los pedidos de prueba se guardan solo en este navegador y no se envían a ningún comercio. Una compra real requiere servicios de comercio y pago conectados.", privacyTitle: "Aviso de privacidad", privacyBody: "Esta demostración guarda favoritos, carrito, perfil, preferencias e historial en el almacenamiento local del navegador. El formulario de contacto no envía mensajes. Al borrar los datos del navegador se eliminará esta información.", helpLink: "Ayuda y políticas de la tienda", qty: "Cantidad", item: "artículo", items: "artículos", cityDefault: "Riad", supportPhone: "+966 50 000 0000", supportEmail: "hello@noursstore.com", lowStock: "Solo queda una unidad", languageSaved: "El idioma se ha guardado en este navegador.", categoryNames: { phones: "Móviles", laptops: "Portátiles", audio: "Audio", wearables: "Dispositivos vestibles" },
    },
    zh: {
      home: "首页", products: "选购", wishlist: "心愿单", cart: "购物袋", account: "账户", support: "帮助", switch: "العربية", rights: "© 2026 WEEXEY。保留所有权利。", terms: "条款", privacy: "隐私", shippingInfo: "配送", about: "关于我们", currencyLabel: "更改货币", previousImage: "上一张图片", nextImage: "下一张图片", chooseVariant: "选择选项", storage: "存储容量", size: "尺寸", color: "颜色", category: "分类", detailedSpecs: "查看详细规格", hideSpecs: "隐藏详细规格", detailsTitle: "详细规格", aboutTitle: "用心甄选科技。", aboutIntro: "WEEXEY 将精心挑选的科技产品与贴心服务结合，助你找到合适的设备。", aboutStory: "WEEXEY 源于一个简单信念：购买科技产品应当清晰、周到且可靠。我们精选实用创新与可信品牌，并在配送后持续提供支持。", aboutValues: ["精心挑选的实用科技", "从下单到配送，服务清晰可靠", "始终陪伴你的支持服务"], eyebrow: "WEEXEY · 用心甄选科技", product: "商品详情", notFound: "找不到该商品。", backShop: "返回商品列表", inStock: "有货 · 即刻发货", outStock: "暂时缺货", add: "加入购物袋", added: "已加入购物袋", saved: "已保存", save: "加入心愿单", rating: "客户评价", features: "产品亮点", delivery: "订单满 299 SAR 免运费", warranty: "两年保修", returns: "七天退货", emptyWishTitle: "你的心愿单已准备就绪", emptyWish: "保存喜欢的商品，之后可在这里查看。", browse: "浏览商品", savedCount: "件已保存商品", moveToBag: "加入购物袋", remove: "移除", emptyCartTitle: "购物袋为空", emptyCart: "添加喜欢的商品即可开始。", continue: "继续购物", orderSummary: "订单摘要", subtotal: "小计", shippingCost: "配送", free: "免费", total: "总计", checkout: "继续结账", shippingNote: "订单满 299 SAR 免运费，税费已包含。", bag: "购物袋", bagIntro: "结账前请确认商品。", checkoutTitle: "结账", checkoutIntro: "填写少量信息即可提交订单。", contact: "联系方式", fullName: "姓名", email: "电子邮箱", phone: "手机号码", deliveryAddress: "配送信息", city: "城市", address: "街道地址", postal: "邮政编码", notes: "配送备注（选填）", payment: "支付方式", cod: "货到付款", codNote: "收到商品时可使用现金或银行卡支付。", confirmOrder: "提交订单", noPayment: "此演示不会收集或处理在线支付。", orderPlaced: "订单已确认", thankYou: "谢谢，订单已保存。", orderNumber: "订单编号", viewAccount: "查看订单", profile: "个人资料", settings: "偏好设置", orders: "订单", saveProfile: "保存资料", profileSaved: "个人资料已保存。", updates: "订单更新", updatesNote: "接收配送与订单状态更新。", offers: "优惠与新品", offersNote: "不定期接收商品资讯和店铺优惠。", saveSettings: "保存偏好", settingsSaved: "偏好设置已保存。", noOrders: "暂无订单", noOrdersNote: "已完成的订单会显示在这里。", status: "已确认", helpTitle: "需要什么帮助？", helpIntro: "关于配送、支付、退货和账户的清晰解答。", faq: "常见问题", deliveryTitle: "配送", deliveryBody: "我们配送至沙特阿拉伯各地。标准配送通常需要 1 至 2 个工作日。订单满 299 SAR 免运费；不足时收取 25 SAR 配送费。", paymentsTitle: "支付", paymentsBody: "结账时可选择货到付款或刷卡。此演示暂不支持在线银行卡支付。", returnsTitle: "退货与保修", returnsBody: "符合条件的商品可在收货后 7 天内按原状申请退货。商品享有两年制造缺陷保修。", accountTitle: "订单与账户", accountBody: "个人资料、偏好、心愿单和演示订单历史保存在当前浏览器中，不会在服务器上创建账户或客户记录。", faqDelivery: "配送需要多长时间？", faqDeliveryAnswer: "大多数订单会在 1 至 2 个工作日内送达。偏远地区可能需要更长时间。", faqReturn: "如何申请退货？", faqReturnAnswer: "请在收到符合条件的商品后 7 天内联系我们，并保持商品及配件原有状态。", faqWarranty: "保修包含哪些内容？", faqWarrantyAnswer: "两年保修涵盖制造缺陷，不包括意外损坏和正常磨损。", contactTitle: "联系 WEEXEY", contactIntro: "发送消息，我们的支持团队会回复你。", message: "你的消息", sendMessage: "发送消息", messageSent: "消息已准备好。如需实际回复，请联系 hello@noursstore.com。", termsTitle: "使用条款", termsBody: "此处显示的库存、价格和配送时间仅供参考，可能会发生变化。演示订单只保存在当前浏览器，不会发送给零售商。实际购买需要接入电商和支付服务。", privacyTitle: "隐私声明", privacyBody: "此演示将心愿单、购物袋、个人资料、偏好和订单历史保存在浏览器本地。联系表单不会发送消息。清除浏览器数据会删除这些信息。", helpLink: "帮助与店铺政策", qty: "数量", item: "件", items: "件", cityDefault: "利雅得", supportPhone: "+966 50 000 0000", supportEmail: "hello@noursstore.com", lowStock: "仅剩一件", languageSaved: "语言偏好已保存在此浏览器。", categoryNames: { phones: "手机", laptops: "笔记本电脑", audio: "音频", wearables: "可穿戴设备" },
    },
  };
  const supplementalText = {
    en: { navLabel: "Main navigation", openMenu: "Open menu", closeMenu: "Close menu", decreaseQuantity: "Decrease quantity", increaseQuantity: "Increase quantity", ratingLabel: "Rating", productReference: "Product reference", aboutStoryTitle: "Clearer choices. A store you can trust.", aboutValuesTitle: "WHAT WE VALUE", aboutContactEyebrow: "HERE WHEN YOU NEED US", productDetailStory: "Designed for reliable performance and a balanced everyday experience, with considered build quality and thoughtful details." },
    fr: { navLabel: "Navigation principale", openMenu: "Ouvrir le menu", closeMenu: "Fermer le menu", decreaseQuantity: "Diminuer la quantité", increaseQuantity: "Augmenter la quantité", ratingLabel: "Note", productReference: "Référence du produit", aboutStoryTitle: "Des choix clairs. Une boutique de confiance.", aboutValuesTitle: "NOS VALEURS", aboutContactEyebrow: "À VOTRE ÉCOUTE", productDetailStory: "Conçu pour offrir des performances fiables et un usage équilibré au quotidien, avec une fabrication soignée et des détails réfléchis." },
    es: { navLabel: "Navegación principal", openMenu: "Abrir menú", closeMenu: "Cerrar menú", decreaseQuantity: "Reducir cantidad", increaseQuantity: "Aumentar cantidad", ratingLabel: "Valoración", productReference: "Referencia del producto", aboutStoryTitle: "Elecciones claras. Una tienda de confianza.", aboutValuesTitle: "NUESTROS VALORES", aboutContactEyebrow: "AQUÍ CUANDO NOS NECESITES", productDetailStory: "Diseñado para ofrecer un rendimiento fiable y una experiencia equilibrada cada día, con una fabricación cuidada y detalles bien pensados." },
    zh: { navLabel: "主导航", openMenu: "打开菜单", closeMenu: "关闭菜单", decreaseQuantity: "减少数量", increaseQuantity: "增加数量", ratingLabel: "评分", productReference: "商品编号", aboutStoryTitle: "选择更清晰，购物更安心。", aboutValuesTitle: "我们的价值观", aboutContactEyebrow: "随时为你提供帮助", productDetailStory: "精心打造，带来可靠性能与平衡的日常体验，并注重品质与细节。" },
    ar: { navLabel: "التنقل الرئيسي", openMenu: "فتح القائمة", closeMenu: "إغلاق القائمة", decreaseQuantity: "تقليل الكمية", increaseQuantity: "زيادة الكمية", ratingLabel: "التقييم", productReference: "رقم المنتج", aboutStoryTitle: "اختيارات أوضح، وتجربة يمكن الوثوق بها.", aboutValuesTitle: "ما نؤمن به", aboutContactEyebrow: "نحن هنا لمساعدتك", productDetailStory: "صُمم ليقدم أداءً موثوقًا وتجربة يومية متوازنة، مع جودة تصنيع وعناية بالتفاصيل." },
  };
  const footerText = {
    en: { footerCopy: "A premium electronics store combining performance, design, and trust in every order.", footerLinks: "Quick links", footerNew: "New arrivals", footerCategories: "Categories", footerOffers: "Offers", footerSupport: "Support", footerPayment: "Secure payment", footerFastShipping: "Fast shipping", footerContactUs: "Contact us", footerContact: "Contact", footerLegal: "Legal information", footerReturns: "Returns", footerLocation: "Riyadh - Saudi Arabia" },
    ar: { footerCopy: "متجر إلكترونيات فاخر يجمع بين الأداء، التصميم، والثقة في كل طلب.", footerLinks: "روابط سريعة", footerNew: "منتجات جديدة", footerCategories: "التصنيفات", footerOffers: "العروض", footerSupport: "الدعم", footerPayment: "الدفع الآمن", footerFastShipping: "شحن سريع", footerContactUs: "تواصل معنا", footerContact: "التواصل", footerLegal: "معلومات قانونية", footerReturns: "الاسترجاع", footerLocation: "الرياض - المملكة العربية السعودية" },
    fr: { footerCopy: "Une boutique d’électronique haut de gamme qui allie performance, design et confiance.", footerLinks: "Liens rapides", footerNew: "Nouveautés", footerCategories: "Catégories", footerOffers: "Offres", footerSupport: "Assistance", footerPayment: "Paiement sécurisé", footerFastShipping: "Livraison rapide", footerContactUs: "Nous contacter", footerContact: "Contact", footerLegal: "Informations légales", footerReturns: "Retours", footerLocation: "Riyad - Arabie saoudite" },
    es: { footerCopy: "Una tienda de electrónica premium que combina rendimiento, diseño y confianza.", footerLinks: "Enlaces rápidos", footerNew: "Novedades", footerCategories: "Categorías", footerOffers: "Ofertas", footerSupport: "Ayuda", footerPayment: "Pago seguro", footerFastShipping: "Envío rápido", footerContactUs: "Contáctanos", footerContact: "Contacto", footerLegal: "Información legal", footerReturns: "Devoluciones", footerLocation: "Riad - Arabia Saudí" },
    zh: { footerCopy: "臻选电子产品，兼顾性能、设计与安心服务。", footerLinks: "快捷链接", footerNew: "新品上架", footerCategories: "商品分类", footerOffers: "优惠活动", footerSupport: "客户支持", footerPayment: "安全支付", footerFastShipping: "快速配送", footerContactUs: "联系我们", footerContact: "联系方式", footerLegal: "法律信息", footerReturns: "退货政策", footerLocation: "沙特阿拉伯利雅得" },
  };
  let t;
  const reviewPhotoMessages = {
    en: { photoTooLarge: "Choose an image smaller than 8 MB.", photoType: "Please choose an image file." },
    ar: { photoTooLarge: "اختر صورة أقل من 8 ميغابايت.", photoType: "اختر ملف صورة." },
    fr: { photoTooLarge: "Choisissez une image de moins de 8 Mo.", photoType: "Choisissez un fichier image." },
    es: { photoTooLarge: "Elige una imagen de menos de 8 MB.", photoType: "Elige un archivo de imagen." },
    zh: { photoTooLarge: "请选择小于 8 MB 的图片。", photoType: "请选择图片文件。" },
  }[language] || { photoTooLarge: "Choose an image smaller than 8 MB.", photoType: "Please choose an image file." };
  const reviewMessages = {
    en: { localNote: "Reviews shared with all customers", loading: "Loading customer reviews…", unavailable: "Shared reviews are temporarily unavailable.", thanks: "Thank you. Your review is now public.", failed: "We couldn't publish your review. Please try again." },
    ar: { localNote: "مراجعات منشورة لجميع العملاء", loading: "جارٍ تحميل مراجعات العملاء…", unavailable: "التقييمات المشتركة غير متاحة مؤقتاً.", thanks: "شكرًا لك، أصبح تقييمك منشورًا للجميع.", failed: "تعذر نشر تقييمك. حاول مرة أخرى." },
    fr: { localNote: "Avis visibles par tous les clients", loading: "Chargement des avis…", unavailable: "Les avis partagés sont temporairement indisponibles.", thanks: "Merci. Votre avis est maintenant publié.", failed: "Impossible de publier votre avis. Réessayez." },
    es: { localNote: "Reseñas compartidas con todos los clientes", loading: "Cargando reseñas…", unavailable: "Las reseñas compartidas no están disponibles temporalmente.", thanks: "Gracias. Tu reseña ya está publicada.", failed: "No se pudo publicar tu reseña. Inténtalo de nuevo." },
    zh: { localNote: "所有顾客均可查看的评价", loading: "正在加载客户评价…", unavailable: "共享评价暂时不可用。", thanks: "谢谢，你的评价已公开发布。", failed: "评价发布失败，请重试。" },
  }[language] || { localNote: "Reviews shared with all customers", loading: "Loading customer reviews…", unavailable: "Shared reviews are temporarily unavailable.", thanks: "Thank you. Your review is now public.", failed: "We couldn't publish your review. Please try again." };
  const reviewDialogLabels = {
    en: { open: "View all reviews", close: "Close reviews" },
    ar: { open: "عرض قائمة التعليقات", close: "إغلاق التعليقات" },
    fr: { open: "Voir tous les avis", close: "Fermer les avis" },
    es: { open: "Ver todas las reseñas", close: "Cerrar reseñas" },
    zh: { open: "查看全部评价", close: "关闭评价" },
  }[language] || { open: "View all reviews", close: "Close reviews" };
  const reviewVoteMessages = {
    en: {
      like: "Helpful",
      dislike: "Not helpful",
      signInTitle: "Sign in to rate this review",
      signInDescription: "Sign in or create an account with your email. We’ll send you a secure link.",
      email: "Email address",
      sendLink: "Send sign-in link",
      close: "Not now",
      linkSent: "Check your inbox for the sign-in link, then return here to vote.",
      signInFailed: "We couldn’t send the sign-in link. Please try again.",
      loadFailed: "Review votes are temporarily unavailable.",
      voteFailed: "We couldn’t save your vote. Please try again.",
      accountBody: "Profile details and order history stay in this browser. Review voting uses a secure email account and stores your votes with the review service.",
      privacyBody: "This store saves wishlists, bags, profiles, preferences, and order history in your browser. Review-vote accounts and votes are securely stored by the sign-in and review services. The contact form does not send messages.",
    },
    ar: {
      like: "مفيد",
      dislike: "غير مفيد",
      signInTitle: "سجّل الدخول لتقييم هذا التعليق",
      signInDescription: "سجّل الدخول أو أنشئ حسابًا ببريدك الإلكتروني، وسنرسل إليك رابطًا آمنًا.",
      email: "البريد الإلكتروني",
      sendLink: "إرسال رابط الدخول",
      close: "ليس الآن",
      linkSent: "تحقق من بريدك لفتح رابط الدخول، ثم عُد إلى هنا للتصويت.",
      signInFailed: "تعذر إرسال رابط الدخول. حاول مرة أخرى.",
      loadFailed: "التصويت على التعليقات غير متاح مؤقتًا.",
      voteFailed: "تعذر حفظ تصويتك. حاول مرة أخرى.",
      accountBody: "تبقى بيانات الملف الشخصي وسجل الطلبات في هذا المتصفح. يتطلب التصويت على التعليقات حسابًا آمنًا بالبريد الإلكتروني، وتُحفظ الأصوات مع خدمة التعليقات.",
      privacyBody: "يحفظ المتجر قوائم الرغبات والسلة والملف الشخصي والتفضيلات وسجل الطلبات في متصفحك. تُحفظ حسابات التصويت وأصوات التعليقات بأمان لدى خدمات تسجيل الدخول والتعليقات. لا يرسل نموذج التواصل الرسائل.",
    },
    fr: {
      like: "Utile",
      dislike: "Pas utile",
      signInTitle: "Connectez-vous pour évaluer cet avis",
      signInDescription: "Connectez-vous ou créez un compte avec votre e-mail. Nous vous enverrons un lien sécurisé.",
      email: "Adresse e-mail",
      sendLink: "Envoyer le lien de connexion",
      close: "Pas maintenant",
      linkSent: "Consultez votre boîte de réception, puis revenez ici pour voter.",
      signInFailed: "Impossible d’envoyer le lien. Veuillez réessayer.",
      loadFailed: "Les votes sont temporairement indisponibles.",
      voteFailed: "Impossible d’enregistrer votre vote. Veuillez réessayer.",
      accountBody: "Les coordonnées du profil et l’historique des commandes restent dans ce navigateur. Le vote utilise un compte e-mail sécurisé et les votes sont conservés avec le service d’avis.",
      privacyBody: "Les favoris, le panier, le profil, les préférences et l’historique des commandes sont enregistrés dans votre navigateur. Les comptes de vote et les votes sont stockés en toute sécurité par les services de connexion et d’avis. Le formulaire de contact n’envoie pas de messages.",
    },
    es: {
      like: "Útil",
      dislike: "No útil",
      signInTitle: "Inicia sesión para valorar esta reseña",
      signInDescription: "Inicia sesión o crea una cuenta con tu correo. Te enviaremos un enlace seguro.",
      email: "Correo electrónico",
      sendLink: "Enviar enlace de acceso",
      close: "Ahora no",
      linkSent: "Revisa tu correo y vuelve aquí después de abrir el enlace para votar.",
      signInFailed: "No se pudo enviar el enlace. Inténtalo de nuevo.",
      loadFailed: "Los votos no están disponibles temporalmente.",
      voteFailed: "No se pudo guardar tu voto. Inténtalo de nuevo.",
      accountBody: "Los datos del perfil y el historial de pedidos permanecen en este navegador. Para votar se usa una cuenta segura por correo y los votos se guardan con el servicio de reseñas.",
      privacyBody: "La lista de deseos, la cesta, el perfil, las preferencias y el historial de pedidos se guardan en tu navegador. Las cuentas y los votos de reseñas se almacenan de forma segura en los servicios de acceso y reseñas. El formulario de contacto no envía mensajes.",
    },
    zh: {
      like: "有帮助",
      dislike: "没有帮助",
      signInTitle: "登录后评价此评论",
      signInDescription: "使用电子邮箱登录或创建账户，我们会发送安全登录链接。",
      email: "电子邮箱",
      sendLink: "发送登录链接",
      close: "暂不登录",
      linkSent: "请查收登录链接，完成登录后返回此处投票。",
      signInFailed: "登录链接发送失败，请重试。",
      loadFailed: "投票暂时不可用。",
      voteFailed: "投票保存失败，请重试。",
      accountBody: "个人资料和订单记录保存在此浏览器中。评价投票使用安全的邮箱账户，投票会保存在评价服务中。",
      privacyBody: "心愿单、购物袋、个人资料、偏好和订单记录保存在浏览器中。评价账户和投票由登录与评价服务安全保存。联系表单不会发送消息。",
    },
  }[language] || {
    like: "Helpful",
    dislike: "Not helpful",
    signInTitle: "Sign in to rate this review",
    signInDescription: "Sign in or create an account with your email. We’ll send you a secure link.",
    email: "Email address",
    sendLink: "Send sign-in link",
    close: "Not now",
    linkSent: "Check your inbox for the sign-in link, then return here to vote.",
    signInFailed: "We couldn’t send the sign-in link. Please try again.",
    loadFailed: "Review votes are temporarily unavailable.",
    voteFailed: "We couldn’t save your vote. Please try again.",
    accountBody: "Profile details and order history stay in this browser. Review voting uses a secure email account and stores your votes with the review service.",
    privacyBody: "This store saves wishlists, bags, profiles, preferences, and order history in your browser. Review-vote accounts and votes are securely stored by the sign-in and review services. The contact form does not send messages.",
  };
  t = {
    ...(text[language] || text.en),
    ...supplementalText[language],
    ...footerText[language],
    accountBody: reviewVoteMessages.accountBody,
    privacyBody: reviewVoteMessages.privacyBody,
  };
  const currencyRates = { SAR: 1, USD: 1 / 3.75, EUR: 0.245 };
  const localeByLanguage = {
    en: "en-SA",
    fr: "fr-FR",
    es: "es-ES",
    zh: "zh-CN",
    ar: "ar-SA",
  };
  const variantTranslations = {
    fr: { Black: "Noir", Silver: "Argent", White: "Blanc", Small: "Petit", Large: "Grand" },
    es: { Black: "Negro", Silver: "Plateado", White: "Blanco", Small: "Pequeño", Large: "Grande" },
    zh: { Black: "黑色", Silver: "银色", White: "白色", Small: "小号", Large: "大号" },
    ar: { Black: "أسود", Silver: "فضي", White: "أبيض", Small: "صغير", Large: "كبير" },
  };
  const displayVariant = (label) => variantTranslations[language]?.[label] || label;
  const optionGroupLabel = (group) => window.RUQO_PRODUCT_OPTION_GROUP_LABELS?.[language]?.[group]
    || window.RUQO_PRODUCT_OPTION_GROUP_LABELS?.en?.[group]
    || ({ storage: t.storage, size: t.size, color: t.color, material: "Material" })[group]
    || t.chooseVariant;
  const productOptionGroups = window.RUQO_PRODUCT_OPTION_GROUPS || ["size", "storage", "color", "material"];
  const colorPalette = window.RUQO_PRODUCT_COLOR_PALETTE || [];
  const money = (amount) => {
    const currency = store.getCurrency();
    const locale = localeByLanguage[language] || localeByLanguage.en;
    return new Intl.NumberFormat(locale, {
      style: "currency",
      currency,
      maximumFractionDigits: currency === "SAR" ? 0 : 2,
    }).format(amount * currencyRates[currency]);
  };
  const canonicalOptionValue = (group, value) => {
    const normalized = String(value ?? "").trim();
    if (group !== "color") return normalized;
    return colorPalette.find((color) => [color.value, color.label].some((candidate) => candidate.toLowerCase() === normalized.toLowerCase()))?.value || normalized;
  };
  const optionValuesForVariant = (variant) => {
    const values = variant.option_values && Object.keys(variant.option_values).length
      ? variant.option_values
      : variant.option_group && variant.option_value
        ? { [variant.option_group]: variant.option_value }
        : {};
    return Object.fromEntries(productOptionGroups.filter((group) => values[group])
      .map((group) => [group, canonicalOptionValue(group, values[group])]));
  };
  const optionValueLabel = (group, value) => group === "color"
    ? colorPalette.find((color) => color.value === value)?.label || displayVariant(value)
    : displayVariant(value);
  const combinationLabel = (optionValues) => productOptionGroups
    .filter((group) => optionValues[group])
    .map((group) => `${optionGroupLabel(group)}: ${optionValueLabel(group, optionValues[group])}`)
    .join(" · ");
  const optionSet = (product) => {
    const allVariants = product.variants || [];
    const activeVariants = allVariants.filter((variant) => variant.is_active !== false
      && (variant.stock_quantity === null || variant.stock_quantity === undefined || Number(variant.stock_quantity) > 0));
    const savedOptionGroups = product.product_option_values || {};
    if (allVariants.length || Object.keys(savedOptionGroups).length) {
      const values = productOptionGroups.map((group) => [
        group,
        savedOptionGroups[group]?.length
          ? savedOptionGroups[group].map((value) => canonicalOptionValue(group, value))
          : [...new Set(allVariants.map((variant) => optionValuesForVariant(variant)[group]).filter(Boolean))],
      ]);
      const valuesByGroup = Object.fromEntries(values);
      return {
        groups: productOptionGroups
          .filter((group) => valuesByGroup[group].length)
          .map((group) => ({ group, label: optionGroupLabel(group), values: valuesByGroup[group] })),
        variants: activeVariants,
        allVariants,
        hasConfiguredVariants: true,
      };
    }
    if (!Array.isArray(product.variants)) {
      if (["phones", "laptops"].includes(product.category)) {
        const values = product.category === "phones"
          ? product.id === "ipad-air" ? ["128GB", "256GB", "512GB"] : ["256GB", "512GB", "1TB"]
          : ["512GB", "1TB", "2TB"];
        const phoneBaseIndex = product.id === "galaxy-s25" ? 1 : 0;
        const adjustmentStep = product.category === "phones" ? 500 : 700;
        return {
          groups: [{ group: "storage", label: optionGroupLabel("storage"), values }],
          variants: [],
          hasConfiguredVariants: false,
          fallbackAdjustments: Object.fromEntries(values.map((value, index) => [value, (index - (product.category === "phones" ? phoneBaseIndex : 0)) * adjustmentStep])),
        };
      }
      if (product.category === "wearables") {
        const values = product.id === "apple-watch" ? ["42mm", "46mm"] : product.id === "fitbit-sense" ? ["Small", "Large"] : ["40mm", "44mm"];
        return {
          groups: [{ group: "size", label: optionGroupLabel("size"), values }],
          variants: [],
          hasConfiguredVariants: false,
          fallbackAdjustments: Object.fromEntries(values.map((value, index) => [value, product.id === "fitbit-sense" ? 0 : index * 100])),
        };
      }
      const values = ["black", "silver", "white"];
      return { groups: [{ group: "color", label: optionGroupLabel("color"), values }], variants: [], hasConfiguredVariants: false, fallbackAdjustments: Object.fromEntries(values.map((value) => [value, 0])) };
    }
    return {
      groups: [],
      variants: [],
      hasConfiguredVariants: false,
    };
  };
  const selectedOption = (product, preferredVariantKey = null) => {
    const config = optionSet(product);
    const savedValues = store.getProductOptionSelections?.(product.id) || {};
    const legacySavedValue = store.getProductVariant(product.id);
    if (typeof legacySavedValue === "string") {
      const legacyGroup = config.groups.find(({ group, values }) =>
        values.includes(canonicalOptionValue(group, legacySavedValue)),
      );
      if (legacyGroup && !savedValues[legacyGroup.group]) {
        savedValues[legacyGroup.group] = canonicalOptionValue(legacyGroup.group, legacySavedValue);
      }
    }
    const preferredVariant = preferredVariantKey
      ? (config.allVariants || config.variants).find((variant) => variant.variant_key === preferredVariantKey)
      : null;
    const hasSavedSelection = config.groups.some(({ group }) => savedValues[group]);
    const selectedVariant = preferredVariant || (preferredVariantKey ? null : config.variants.find((variant) =>
      config.groups.every(({ group }) => {
        const availableValue = optionValuesForVariant(variant)[group];
        return !savedValues[group] || savedValues[group] === availableValue;
      }),
    ) || (hasSavedSelection ? null : config.variants[0]));
    const selectedValues = selectedVariant
      ? optionValuesForVariant(selectedVariant)
      : Object.fromEntries(config.groups.map(({ group, values }) => {
        const savedValue = savedValues[group] || (config.groups.length === 1 ? legacySavedValue : null);
        return [group, values.includes(savedValue) ? savedValue : values[0]];
      }));
    const regularBasePrice = Number(product.regularPrice ?? product.price) || 0;
    const adjustment = selectedVariant
      ? selectedVariant.final_price !== null && selectedVariant.final_price !== undefined
        ? Number(selectedVariant.final_price) - regularBasePrice
        : Number(selectedVariant.price_adjustment) || 0
      : Object.entries(selectedValues).reduce((total, [group, value]) => total + (config.fallbackAdjustments?.[value] || 0), 0);
    const label = combinationLabel(selectedValues);
    return {
      optionValues: selectedValues,
      variantKey: preferredVariantKey || selectedVariant?.variant_key || null,
      variant: selectedVariant || null,
      unavailable: Boolean(preferredVariantKey && (!selectedVariant || !config.variants.some((variant) => variant.variant_key === preferredVariantKey)))
        || Boolean(config.hasConfiguredVariants && !selectedVariant),
      adjustment,
      label: label || (config.groups.length ? t.chooseVariant : ""),
      canonicalLabel: label,
      config,
    };
  };
  const icon = (name) => `<i data-lucide="${name}" aria-hidden="true"></i>`;
  const escapeHtml = (value) =>
    String(value ?? "").replace(
      /[&<>"']/g,
      (char) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[char],
    );
  const productUrl = (id) => `/product.html?id=${encodeURIComponent(id)}`;
  const localizeProduct = (product) =>
    window.NoursData.localizeProduct?.(product, language) || product;
  const productById = (id) => {
    const product = products.find((item) => item.id === id);
    return product ? localizeProduct(product) : undefined;
  };
  const header = document.querySelector("[data-site-header]");
  const footer = document.querySelector("[data-site-footer]");
  const syncCheckoutHeaderScroll = () => {
    header
      .querySelector(".commerce-header")
      ?.classList.toggle("is-scrolled", window.scrollY > 12);
  };

  function renderShell() {
    const storeName = window.RUQO_STORE_SETTINGS?.store_name || "WEEXEY";
    header.innerHTML = `<header class="commerce-header"><div class="container commerce-nav"><a class="brand" href="/" aria-label="${escapeHtml(storeName)}"><img class="brand-logo" src="${defaultLightLogoUrl}" alt="${escapeHtml(storeName)}" /></a><nav class="commerce-links" aria-label="${language === "ar" ? "التنقل الرئيسي" : "Main navigation"}"><a href="/">${t.home}</a><a href="/products.html">${t.products}</a><a href="/wishlist.html">${t.wishlist}</a><a href="/account.html">${t.account}</a><a href="/support.html">${t.support}</a></nav><div class="commerce-actions"><button class="commerce-icon-button theme-toggle" type="button" data-theme-toggle aria-pressed="false"><i data-lucide="moon" aria-hidden="true"></i></button><select class="commerce-currency currency-select" data-currency-select aria-label="${t.currencyLabel || "Currency"}" title="${t.currencyLabel || "Currency"}"><option value="USD">USD dollar</option><option value="SAR">SAR</option><option value="EUR">EUR</option></select><select class="commerce-lang language-select" data-language-select aria-label="Language" title="Language"><option value="en">EN</option><option value="fr">FR</option><option value="es">ES</option><option value="zh">ZH</option><option value="ar">عربي</option></select><a class="commerce-icon-button" href="/cart.html" aria-label="${t.cart}, ${store.cartCount()} ${t.items}">${icon("shopping-bag")}</a></div></div></header>`;
    if (page === "checkout") {
      syncCheckoutHeaderScroll();
      if (header.dataset.checkoutScrollListener !== "true") {
        window.addEventListener("scroll", syncCheckoutHeaderScroll, { passive: true });
        header.dataset.checkoutScrollListener = "true";
      }
    }
    footer.innerHTML = `
      <footer id="support" class="site-footer">
        <div class="container footer-grid">
          <div>
            <a href="/" class="brand footer-brand" aria-label="${escapeHtml(storeName)}">
              <img class="brand-logo" src="${defaultLightLogoUrl}" alt="${escapeHtml(storeName)}" />
            </a>
            <p class="footer-copy" data-footer-label="footer.copy">${escapeHtml(t.footerCopy)}</p>
          </div>
          <div>
            <h4 data-footer-label="footer.linksTitle">${escapeHtml(t.footerLinks)}</h4>
            <ul>
              <li><a href="/#new" data-footer-label="footer.link1" data-footer-link="new">${escapeHtml(t.footerNew)}</a></li>
              <li><a href="/#categories" data-footer-label="footer.link2" data-footer-link="categories">${escapeHtml(t.footerCategories)}</a></li>
              <li><a href="/#deals" data-footer-label="footer.link3" data-footer-link="deals">${escapeHtml(t.footerOffers)}</a></li>
              <li><a href="/about.html" data-footer-label="footer.about" data-footer-link="about">${escapeHtml(t.about)}</a></li>
            </ul>
          </div>
          <div>
            <h4 data-footer-label="footer.supportTitle">${escapeHtml(t.footerSupport)}</h4>
            <ul>
              <li><a href="/support.html#payment" data-footer-label="footer.support1" data-footer-link="payment">${escapeHtml(t.footerPayment)}</a></li>
              <li><a href="/support.html#delivery" data-footer-label="footer.support2" data-footer-link="shipping">${escapeHtml(t.footerFastShipping)}</a></li>
              <li><a href="/support.html#contact" data-footer-label="footer.support3" data-footer-link="contact">${escapeHtml(t.footerContactUs)}</a></li>
            </ul>
          </div>
          <div>
            <h4 data-footer-label="footer.contactTitle">${escapeHtml(t.footerContact)}</h4>
            <ul>
              <li><a href="tel:+966500000000">+966 50 000 0000</a></li>
              <li><a href="mailto:hello@noursstore.com">hello@noursstore.com</a></li>
              <li data-footer-label="footer.location">${escapeHtml(t.footerLocation)}</li>
            </ul>
          </div>
          <div>
            <h4 data-footer-label="footer.legalTitle">${escapeHtml(t.footerLegal)}</h4>
            <ul class="footer-policies">
              <li><a href="/support.html#terms" data-footer-label="footer.policy1" data-footer-link="terms">${escapeHtml(t.terms)}</a></li>
              <li><a href="/support.html#returns" data-footer-label="footer.policy2" data-footer-link="returns">${escapeHtml(t.footerReturns)}</a></li>
              <li><a href="/support.html#privacy" data-footer-label="footer.policy3" data-footer-link="privacy">${escapeHtml(t.privacy)}</a></li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <div class="container footer-bottom-inner">
            <span data-footer-label="footer.rights">${t.rights.replace("WEEXEY", escapeHtml(storeName))}</span>
          </div>
        </div>
      </footer>`;
    window.RUQO_APPLY_FOOTER_SETTINGS?.(footer, language);
    const nav = header.querySelector(".commerce-links");
    nav.id = "commerce-navigation";
    nav.setAttribute("aria-label", t.navLabel);
    const cartLink = header.querySelector('a[href="/cart.html"]');
    cartLink.classList.add("commerce-cart-link");
    const cartBadge = document.createElement("span");
    cartBadge.className = "commerce-cart-count";
    cartBadge.dataset.cartCount = "";
    cartBadge.textContent = store.cartCount();
    cartLink.append(cartBadge);
    store.syncTheme();
    store.syncCartCount();
    const currencySelect = header.querySelector("[data-currency-select]");
    if (currencySelect) {
      currencySelect.value = store.getCurrency();
      currencySelect.addEventListener("change", (event) => {
        store.setCurrency(event.currentTarget.value);
        render();
      });
    }
    const languageSelect = header.querySelector("[data-language-select]");
    languageSelect.value = language;
    languageSelect.setAttribute(
      "aria-label",
      { en: "Language", fr: "Langue", es: "Idioma", zh: "语言", ar: "اللغة" }[language] || "Language",
    );
    languageSelect.addEventListener("change", (event) => {
      store.setLanguage(event.currentTarget.value);
      location.reload();
    });
    store.syncDropdowns();
    const searchButton = document.createElement("button");
    searchButton.type = "button";
    searchButton.className = "commerce-icon-button";
    searchButton.dataset.siteSearch = "";
    const searchLabel = { ar: "البحث عن منتجات", en: "Search products", fr: "Rechercher des produits", es: "Buscar productos", zh: "搜索商品" }[language] || "Search products";
    searchButton.setAttribute("aria-label", searchLabel);
    searchButton.title = searchLabel;
    searchButton.innerHTML = icon("search");
    header.querySelector(".commerce-actions").prepend(searchButton);
    const menuButton = document.createElement("button");
    menuButton.className = "commerce-icon-button commerce-menu";
    menuButton.type = "button";
    menuButton.setAttribute("aria-label", t.openMenu);
    menuButton.setAttribute("aria-controls", nav.id);
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.innerHTML = `${icon("menu")}${icon("x")}`;
    if (page === "product") {
      menuButton.classList.add("commerce-menu--product-page");
    }
    header.querySelector(".commerce-actions").prepend(menuButton);
    setupProductSideMenu(menuButton);
  }

  function toast(message) {
    let node = document.querySelector(".commerce-toast");
    if (!node) {
      node = document.createElement("div");
      node.className = "commerce-toast";
      node.setAttribute("role", "status");
      document.body.append(node);
    }
    node.textContent = message;
    node.classList.add("is-visible");
    clearTimeout(toast.timer);
    toast.timer = setTimeout(() => node.classList.remove("is-visible"), 2200);
  }

  function productCard(product) {
    product = localizeProduct(product);
    const saved = store.wishlist().includes(product.id);
    return `<article class="commerce-product-card"><a href="${productUrl(product.id)}"><img src="${product.image}" alt="${escapeHtml(product.name)}" loading="lazy" /></a><div class="commerce-product-info"><span class="commerce-product-brand">${escapeHtml(product.brand)}</span><h2><a href="${productUrl(product.id)}">${escapeHtml(product.name)}</a></h2><p>${escapeHtml(product.description[language])}</p><div class="commerce-product-actions"><strong class="commerce-price">${money(product.price)}</strong><button class="commerce-button" type="button" data-add="${product.id}" ${product.stock ? "" : "disabled"}>${icon("shopping-bag")}<span>${t.moveToBag}</span></button><button class="commerce-danger" type="button" data-remove-wish="${product.id}" aria-label="${t.remove}">${icon(saved ? "heart-off" : "heart")}</button></div></div></article>`;
  }

  let relatedProductsObserver;
  let cleanupProductShare;
  let cleanupDetailViewer;

  function setupMobileDetailViewer(slides, detail, imageCopy) {
    const mobile = window.matchMedia("(max-width: 850px)");
    const copy = {
      en: { zoom: "Zoom in", reset: "Reset zoom", failed: "Couldn't load this image." },
      ar: { zoom: "تكبير الصورة", reset: "إعادة الحجم الأصلي", failed: "تعذّر تحميل هذه الصورة." },
      fr: { zoom: "Agrandir", reset: "Réinitialiser le zoom", failed: "Impossible de charger cette image." },
      es: { zoom: "Ampliar", reset: "Restablecer zoom", failed: "No se pudo cargar esta imagen." },
      zh: { zoom: "放大", reset: "重置缩放", failed: "无法加载此图片。" },
    }[language] || { zoom: "Zoom in", reset: "Reset zoom", failed: "Couldn't load this image." };
    const viewer = document.createElement("dialog");
    viewer.className = "detail-images-lightbox";
    viewer.setAttribute("aria-label", imageCopy.title);
    viewer.innerHTML = `<div class="detail-images-toolbar"><button type="button" data-detail-viewer-zoom aria-label="${copy.zoom}">${icon("zoom-in")}</button><button type="button" data-detail-viewer-close aria-label="${detail.close}">${icon("x")}</button></div><div class="detail-images-stage"><img alt="" draggable="false" /><p role="status" hidden>${copy.failed}</p></div><div class="product-detail-carousel-controls"><button type="button" class="product-detail-carousel-button" data-detail-viewer-step="-1" aria-label="${imageCopy.previous}">${icon(language === "ar" ? "chevron-right" : "chevron-left")}</button><span class="product-detail-carousel-count" aria-live="polite"></span><button type="button" class="product-detail-carousel-button" data-detail-viewer-step="1" aria-label="${imageCopy.next}">${icon(language === "ar" ? "chevron-left" : "chevron-right")}</button></div>`;
    root.append(viewer);
    const stage = viewer.querySelector(".detail-images-stage");
    const image = stage.querySelector("img");
    const errorMessage = stage.querySelector("[role='status']");
    const zoomButton = viewer.querySelector("[data-detail-viewer-zoom]");
    const counter = viewer.querySelector(".product-detail-carousel-count");
    const pointers = new Map();
    let index = 0;
    let scale = 1;
    let x = 0;
    let y = 0;
    let gesture;
    let swipe;
    let opener;
    const applyTransform = () => {
      const fit = image.naturalWidth && image.naturalHeight
        ? Math.min(stage.clientWidth / image.naturalWidth, stage.clientHeight / image.naturalHeight)
        : 0;
      const maxX = Math.max(0, (image.naturalWidth * fit * scale - stage.clientWidth) / 2);
      const maxY = Math.max(0, (image.naturalHeight * fit * scale - stage.clientHeight) / 2);
      x = Math.min(maxX, Math.max(-maxX, x));
      y = Math.min(maxY, Math.max(-maxY, y));
      image.style.transform = `translate(${x}px, ${y}px) scale(${scale})`;
      zoomButton.setAttribute("aria-label", scale > 1 ? copy.reset : copy.zoom);
      zoomButton.setAttribute("aria-pressed", String(scale > 1));
    };
    const resetZoom = () => {
      scale = 1;
      x = y = 0;
      gesture = swipe = null;
      pointers.clear();
      applyTransform();
    };
    const showImage = (next) => {
      index = (next + slides.length) % slides.length;
      resetZoom();
      errorMessage.hidden = true;
      const source = slides[index].querySelector("img");
      image.alt = source.alt;
      image.src = source.currentSrc || source.src;
      counter.textContent = `${index + 1} / ${slides.length}`;
    };
    const openImage = (next, source) => {
      if (!mobile.matches) return;
      opener = source;
      showImage(next);
      viewer.showModal();
    };
    const updateMobile = () => {
      slides.forEach((slide) => {
        const source = slide.querySelector("img");
        if (mobile.matches) {
          source.tabIndex = 0;
          source.setAttribute("role", "button");
          source.setAttribute("aria-haspopup", "dialog");
          source.setAttribute("aria-label", `${detail.zoom}: ${source.alt}`);
        } else {
          source.removeAttribute("tabindex");
          source.removeAttribute("role");
          source.removeAttribute("aria-haspopup");
          source.removeAttribute("aria-label");
        }
      });
      if (!mobile.matches && viewer.open) viewer.close();
      if (viewer.open) resetZoom();
    };
    slides.forEach((slide, next) => {
      const source = slide.querySelector("img");
      source.addEventListener("click", () => openImage(next, source));
      source.addEventListener("keydown", (event) => {
        if (!mobile.matches || !["Enter", " "].includes(event.key)) return;
        event.preventDefault();
        openImage(next, source);
      });
    });
    viewer.querySelector("[data-detail-viewer-close]").addEventListener("click", () => viewer.close());
    viewer.querySelectorAll("[data-detail-viewer-step]").forEach((button) => {
      button.hidden = slides.length < 2;
      button.addEventListener("click", () => showImage(index + Number(button.dataset.detailViewerStep)));
    });
    zoomButton.addEventListener("click", () => {
      if (scale > 1) resetZoom();
      else {
        scale = 2;
        applyTransform();
      }
    });
    image.addEventListener("load", applyTransform);
    image.addEventListener("error", () => { errorMessage.hidden = false; });
    viewer.addEventListener("close", () => {
      resetZoom();
      if (opener?.isConnected) opener.focus({ preventScroll: true });
    });
    viewer.addEventListener("keydown", (event) => {
      if (!["ArrowLeft", "ArrowRight"].includes(event.key)) return;
      event.preventDefault();
      showImage(index + (event.key === "ArrowRight" ? 1 : -1) * (language === "ar" ? -1 : 1));
    });
    const startGesture = () => {
      const points = [...pointers.values()];
      if (points.length >= 2) {
        const bounds = stage.getBoundingClientRect();
        const midX = (points[0].x + points[1].x) / 2 - bounds.left - bounds.width / 2;
        const midY = (points[0].y + points[1].y) / 2 - bounds.top - bounds.height / 2;
        gesture = {
          distance: Math.hypot(points[1].x - points[0].x, points[1].y - points[0].y),
          scale, anchorX: (midX - x) / scale, anchorY: (midY - y) / scale,
        };
        swipe = null;
      } else if (points.length) {
        gesture = { start: points[0], x, y };
      }
    };
    stage.addEventListener("pointerdown", (event) => {
      if (event.pointerType === "mouse" && event.button !== 0) return;
      stage.setPointerCapture(event.pointerId);
      pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
      if (pointers.size === 1 && scale === 1) swipe = { x: event.clientX, y: event.clientY };
      startGesture();
    });
    stage.addEventListener("pointermove", (event) => {
      if (!pointers.has(event.pointerId)) return;
      pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
      const points = [...pointers.values()];
      if (points.length >= 2 && gesture?.distance > 0) {
        const bounds = stage.getBoundingClientRect();
        scale = Math.min(4, Math.max(1, gesture.scale * Math.hypot(points[1].x - points[0].x, points[1].y - points[0].y) / gesture.distance));
        x = (points[0].x + points[1].x) / 2 - bounds.left - bounds.width / 2 - gesture.anchorX * scale;
        y = (points[0].y + points[1].y) / 2 - bounds.top - bounds.height / 2 - gesture.anchorY * scale;
      } else if (points.length === 1 && gesture?.start && scale > 1) {
        x = gesture.x + event.clientX - gesture.start.x;
        y = gesture.y + event.clientY - gesture.start.y;
      }
      applyTransform();
    });
    const endPointer = (event) => {
      if (!pointers.has(event.pointerId)) return;
      pointers.delete(event.pointerId);
      if (!pointers.size) {
        const dx = swipe ? event.clientX - swipe.x : 0;
        const dy = swipe ? event.clientY - swipe.y : 0;
        if (event.type === "pointerup" && scale === 1 && Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.2) {
          showImage(index + (dx < 0 ? 1 : -1) * (language === "ar" ? -1 : 1));
        }
        gesture = swipe = null;
      } else startGesture();
    };
    stage.addEventListener("pointerup", endPointer);
    stage.addEventListener("pointercancel", endPointer);
    stage.addEventListener("lostpointercapture", endPointer);
    mobile.addEventListener("change", updateMobile);
    updateMobile();
    return () => {
      mobile.removeEventListener("change", updateMobile);
      if (viewer.open) viewer.close();
    };
  }

  let trackedProductViewSlug = null;

  function renderProduct() {
    relatedProductsObserver?.disconnect();
    cleanupProductShare?.();
    cleanupDetailViewer?.();
    const isPremiumProduct =
      document.body.dataset.productDesign === "premium";
    const product = productById(new URLSearchParams(location.search).get("id"));
    if (!product) {
      root.innerHTML = `<section class="commerce-empty">${icon("package-x")}<h1>${t.notFound}</h1><a class="commerce-button" href="/products.html">${t.backShop}</a></section>`;
      return;
    }
    if (trackedProductViewSlug !== product.id) {
      trackedProductViewSlug = product.id;
      store.trackEvent?.("product_view", { productSlug: product.id });
    }
    document.title = `${product.name} | ${window.RUQO_STORE_SETTINGS?.store_name || "WEEXEY"}`;
    const isSaved = store.wishlist().includes(product.id);
    const detail = {
      en: {
        gallery: "Product gallery",
        galleryNote:
          "Select a thumbnail to explore a closer crop of the product image.",
        previousImage: "Previous image",
        nextImage: "Next image",
        view: "View",
        zoom: "View larger image",
        specs: "Specifications",
        detailedSpecs: "View detailed specifications",
        detailsTitle: "Detailed specifications",
        labels: {
          phones: [
            "Camera / platform",
            "Storage / display",
            "Core technology",
            "Design / experience",
          ],
          laptops: [
            "Display",
            "Processor",
            "Memory / design",
            "Power / connectivity",
          ],
          audio: ["Sound", "Noise control", "Connectivity", "Comfort"],
          wearables: ["Health", "Tracking", "Connectivity", "Design"],
        },
        arrival: "Estimated delivery",
        arrivalValue: "1–2 business days",
        secure: "Secure checkout",
        returnsInfo: "7-day return window",
        reviewTitle: "Ratings & reviews",
        basedOn: "Based on customer ratings",
        reviewForm: "Share your experience",
        reviewName: "Your name",
        reviewText: "Your review",
        reviewSubmit: "Submit review",
        reviewThanks: "Thanks. Your review is saved on this device.",
        recentReviews: "Recent reviews",
        verified: "Customer review",
        related: "You may also like",
        keepBrowsing: "View all products",
        image: "Collection image",
        quantity: "Quantity",
        close: "Close image",
        noReviews:
          "Written review excerpts are not available yet. Share your experience below.",
      },
      ar: {
        gallery: "معرض صور المنتج",
        galleryNote: "اختر صورة مصغرة لاستكشاف تفاصيل أقرب لصورة المنتج.",
        previousImage: "الصورة السابقة",
        nextImage: "الصورة التالية",
        view: "عرض",
        zoom: "تكبير الصورة",
        specs: "المواصفات",
        detailedSpecs: "عرض المواصفات التفصيلية",
        detailsTitle: "المواصفات التفصيلية",
        labels: {
          phones: [
            "الكاميرا / المنصة",
            "التخزين / الشاشة",
            "التقنية الأساسية",
            "التصميم / التجربة",
          ],
          laptops: [
            "الشاشة",
            "المعالج",
            "الذاكرة / التصميم",
            "الطاقة / الاتصال",
          ],
          audio: ["الصوت", "عزل الضجيج", "الاتصال", "الراحة"],
          wearables: ["الصحة", "المتابعة", "الاتصال", "التصميم"],
        },
        arrival: "موعد التوصيل المتوقع",
        arrivalValue: "خلال يوم إلى يومي عمل",
        secure: "إتمام شراء آمن",
        returnsInfo: "استرجاع خلال 7 أيام",
        reviewTitle: "التقييمات والمراجعات",
        basedOn: "بناءً على تقييمات العملاء",
        reviewForm: "شاركنا تجربتك",
        reviewName: "اسمك",
        reviewText: "مراجعتك",
        reviewSubmit: "إرسال التقييم",
        reviewThanks: "شكرًا لك، تم حفظ مراجعتك على هذا الجهاز.",
        recentReviews: "أحدث المراجعات",
        verified: "مراجعة عميل",
        related: "قد يعجبك أيضًا",
        keepBrowsing: "عرض كل المنتجات",
        image: "صورة من الفئة",
        quantity: "الكمية",
        close: "إغلاق الصورة",
        noReviews: "لا تتوفر مراجعات مكتوبة للعرض حاليًا. شارك تجربتك أدناه.",
      },
      fr: {
        gallery: "Galerie du produit", galleryNote: "Choisissez une miniature pour explorer un recadrage rapproché du produit.", previousImage: "Image précédente", nextImage: "Image suivante", view: "Voir", zoom: "Agrandir l’image", specs: "Caractéristiques", detailedSpecs: "Voir les caractéristiques détaillées", detailsTitle: "Caractéristiques détaillées", labels: { phones: ["Appareil photo / plateforme", "Stockage / écran", "Technologie principale", "Design / expérience"], laptops: ["Écran", "Processeur", "Mémoire / design", "Alimentation / connectivité"], audio: ["Son", "Réduction du bruit", "Connectivité", "Confort"], wearables: ["Santé", "Suivi", "Connectivité", "Design"] }, arrival: "Livraison estimée", arrivalValue: "1 à 2 jours ouvrés", secure: "Paiement sécurisé", returnsInfo: "Retours sous 7 jours", reviewTitle: "Notes et avis", basedOn: "Selon les avis clients", reviewForm: "Partagez votre expérience", reviewName: "Votre nom", reviewText: "Votre avis", reviewSubmit: "Envoyer l’avis", reviewThanks: "Merci. Votre avis est enregistré sur cet appareil.", recentReviews: "Avis récents", verified: "Avis client", related: "Vous aimerez aussi", keepBrowsing: "Voir tous les produits", quantity: "Quantité", close: "Fermer l’image", noReviews: "Aucun avis écrit n’est encore disponible. Partagez votre expérience ci-dessous.",
      },
      es: {
        gallery: "Galería del producto", galleryNote: "Elige una miniatura para ver un recorte más cercano del producto.", previousImage: "Imagen anterior", nextImage: "Imagen siguiente", view: "Ver", zoom: "Ampliar imagen", specs: "Especificaciones", detailedSpecs: "Ver especificaciones detalladas", detailsTitle: "Especificaciones detalladas", labels: { phones: ["Cámara / plataforma", "Almacenamiento / pantalla", "Tecnología principal", "Diseño / experiencia"], laptops: ["Pantalla", "Procesador", "Memoria / diseño", "Potencia / conectividad"], audio: ["Sonido", "Control de ruido", "Conectividad", "Comodidad"], wearables: ["Salud", "Seguimiento", "Conectividad", "Diseño"] }, arrival: "Entrega estimada", arrivalValue: "1–2 días laborables", secure: "Pago seguro", returnsInfo: "Devoluciones en 7 días", reviewTitle: "Valoraciones y reseñas", basedOn: "Según las valoraciones de clientes", reviewForm: "Comparte tu experiencia", reviewName: "Tu nombre", reviewText: "Tu opinión", reviewSubmit: "Enviar reseña", reviewThanks: "Gracias. Tu reseña se ha guardado en este dispositivo.", recentReviews: "Reseñas recientes", verified: "Opinión de cliente", related: "También te puede gustar", keepBrowsing: "Ver todos los productos", quantity: "Cantidad", close: "Cerrar imagen", noReviews: "Aún no hay reseñas escritas. Comparte tu experiencia a continuación.",
      },
      zh: {
        gallery: "商品图片集", galleryNote: "选择缩略图查看商品图片的局部细节。", previousImage: "上一张图片", nextImage: "下一张图片", view: "查看", zoom: "放大图片", specs: "规格", detailedSpecs: "查看详细规格", detailsTitle: "详细规格", labels: { phones: ["相机 / 平台", "存储 / 屏幕", "核心技术", "设计 / 体验"], laptops: ["显示屏", "处理器", "内存 / 设计", "电源 / 连接"], audio: ["音质", "降噪", "连接方式", "佩戴舒适度"], wearables: ["健康", "追踪", "连接方式", "设计"] }, arrival: "预计送达", arrivalValue: "1 至 2 个工作日", secure: "安全结账", returnsInfo: "七天退货期限", reviewTitle: "评分与评价", basedOn: "根据客户评分", reviewForm: "分享你的体验", reviewName: "你的姓名", reviewText: "你的评价", reviewSubmit: "提交评价", reviewThanks: "谢谢，评价已保存在此设备上。", recentReviews: "最近评价", verified: "客户评价", related: "你可能也喜欢", keepBrowsing: "查看全部商品", quantity: "数量", close: "关闭图片", noReviews: "暂时没有文字评价，欢迎在下方分享你的体验。",
      },
    }[language] || {
      gallery: "Product gallery", galleryNote: "Select a thumbnail to explore a closer crop of the product image.", previousImage: "Previous image", nextImage: "Next image", view: "View", zoom: "View larger image", specs: "Specifications", detailedSpecs: "View detailed specifications", detailsTitle: "Detailed specifications", labels: { phones: ["Camera / platform", "Storage / display", "Core technology", "Design / experience"], laptops: ["Display", "Processor", "Memory / design", "Power / connectivity"], audio: ["Sound", "Noise control", "Connectivity", "Comfort"], wearables: ["Health", "Tracking", "Connectivity", "Design"] }, arrival: "Estimated delivery", arrivalValue: "1–2 business days", secure: "Secure checkout", returnsInfo: "7-day return window", reviewTitle: "Ratings & reviews", basedOn: "Based on customer ratings", reviewForm: "Share your experience", reviewName: "Your name", reviewText: "Your review", reviewSubmit: "Submit review", reviewThanks: "Thanks. Your review is saved on this device.", recentReviews: "Recent reviews", verified: "Customer review", related: "You may also like", keepBrowsing: "View all products", quantity: "Quantity", close: "Close image", noReviews: "Written review excerpts are not available yet. Share your experience below.",
    };
    const reviewUi = {
      en: { written: "Written reviews", localNote: "Reviews submitted from this browser", all: "All ratings", newest: "Newest", highest: "Highest rated", lowest: "Lowest rated", filter: "Filter", sort: "Sort", rating: "Your rating", ratingHint: "Select a star rating", chars: "characters", emptyFiltered: "No written reviews match these filters.", empty: "No written reviews yet. Be the first to share your experience.", photoFilter: "Photos", withPhoto: "With photos", withoutPhoto: "Without photos", attachPhoto: "Add product photos (up to 6 photos - optional)", addMorePhotos: "Add more photos", maxPhotosReached: "Maximum of 6 photos reached", photosCount: "{count} / 6 photos", removePhoto: "Remove photo", photoTooLarge: "Choose an image under 8 MB.", photoType: "Choose an image file.", lowStock: "Only {count} left · order soon", availableNow: "In stock · ready to ship" },
      ar: { written: "المراجعات المكتوبة", localNote: "المراجعات المرسلة من هذا المتصفح", all: "كل التقييمات", newest: "الأحدث", highest: "الأعلى تقييماً", lowest: "الأقل تقييماً", filter: "تصفية", sort: "ترتيب", rating: "تقييمك", ratingHint: "اختر عدد النجوم", chars: "حرفاً", emptyFiltered: "لا توجد مراجعات تطابق هذه الفلاتر.", empty: "لا توجد مراجعات مكتوبة بعد. كن أول من يشارك تجربته.", photoFilter: "الصور", withPhoto: "مع صور", withoutPhoto: "بدون صور", attachPhoto: "أضف صوراً للمنتج (حتى 6 صور - اختياري)", addMorePhotos: "أضف المزيد من الصور", maxPhotosReached: "تم بلوغ الحد الأقصى (6 صور)", photosCount: "{count} / 6 صور", removePhoto: "حذف الصورة", photoTooLarge: "اختر صورة أقل من 8 ميغابايت.", photoType: "اختر ملف صورة.", lowStock: "متبقي {count} فقط · اطلبه الآن", availableNow: "متوفر · جاهز للشحن" },
      fr: { written: "Avis écrits", localNote: "Avis envoyés depuis ce navigateur", all: "Toutes les notes", newest: "Plus récents", highest: "Mieux notés", lowest: "Moins bien notés", filter: "Filtrer", sort: "Trier", rating: "Votre note", ratingHint: "Choisissez une note", chars: "caractères", emptyFiltered: "Aucun avis ne correspond à ces filtres.", empty: "Aucun avis écrit pour le moment. Soyez le premier à partager votre expérience.", photoFilter: "Photos", withPhoto: "Avec photos", withoutPhoto: "Sans photos", attachPhoto: "Ajouter des photos (jusqu'à 6 photos - facultatif)", addMorePhotos: "Ajouter d'autres photos", maxPhotosReached: "Limite maximale atteinte (6 photos)", photosCount: "{count} / 6 photos", removePhoto: "Supprimer la photo", photoTooLarge: "Choisissez une image de moins de 8 Mo.", photoType: "Choisissez un fichier image.", lowStock: "Plus que {count} · commandez vite", availableNow: "En stock · prêt à expédier" },
      es: { written: "Reseñas escritas", localNote: "Reseñas enviadas desde este navegador", all: "Todas las valoraciones", newest: "Más recientes", highest: "Mejor valoradas", lowest: "Peor valoradas", filter: "Filtrar", sort: "Ordenar", rating: "Tu valoración", ratingHint: "Elige una valoración", chars: "caracteres", emptyFiltered: "No hay reseñas que coincidan con estos filtros.", empty: "Todavía no hay reseñas escritas. Sé la primera persona en compartir su experiencia.", photoFilter: "Fotos", withPhoto: "Con fotos", withoutPhoto: "Sin fotos", attachPhoto: "Añadir fotos del producto (hasta 6 fotos - opcional)", addMorePhotos: "Añadir más fotos", maxPhotosReached: "Límite máximo alcanzado (6 fotos)", photosCount: "{count} / 6 fotos", removePhoto: "Eliminar foto", photoTooLarge: "Elige una imagen de menos de 8 MB.", photoType: "Elige un archivo de imagen.", lowStock: "Solo quedan {count} · pide pronto", availableNow: "Disponible · listo para enviar" },
      zh: { written: "文字评价", localNote: "从此浏览器提交的评价", all: "全部评分", newest: "最新", highest: "评分最高", lowest: "评分最低", filter: "筛选", sort: "排序", rating: "你的评分", ratingHint: "请选择星级", chars: "字", emptyFiltered: "没有符合这些筛选条件的评价。", empty: "暂无文字评价，欢迎分享你的使用体验。", photoFilter: "图片", withPhoto: "有图片", withoutPhoto: "无图片", attachPhoto: "添加商品图片（最多 6 张 - 可选）", addMorePhotos: "添加更多图片", maxPhotosReached: "已达上限（最多 6 张）", photosCount: "{count} / 6 张图片", removePhoto: "删除图片", photoTooLarge: "请选择小于 8 MB 的图片。", photoType: "请选择图片文件。", lowStock: "仅剩 {count} 件 · 尽快下单", availableNow: "有货 · 可立即发货" },
    }[language] || { written: "Written reviews", localNote: "Reviews submitted from this browser", all: "All ratings", newest: "Newest", highest: "Highest rated", lowest: "Lowest rated", filter: "Filter", sort: "Sort", rating: "Your rating", ratingHint: "Select a star rating", chars: "characters", emptyFiltered: "No written reviews match these filters.", empty: "No written reviews yet. Be the first to share your experience.", photoFilter: "Photos", withPhoto: "With photos", withoutPhoto: "Without photos", attachPhoto: "Add product photos (up to 6 photos - optional)", addMorePhotos: "Add more photos", maxPhotosReached: "Maximum of 6 photos reached", photosCount: "{count} / 6 photos", removePhoto: "Remove photo", photoTooLarge: "Choose an image under 8 MB.", photoType: "Choose an image file.", lowStock: "Only {count} left · order soon", availableNow: "In stock · ready to ship" };

    reviewUi.localNote = reviewMessages.localNote;
    const productImages = product.images?.filter(Boolean) || [product.image];
    const gallery = productImages.length > 1
      ? productImages.map((image) => ({ ...product, image, position: "center" }))
      : [
          { ...product, image: productImages[0], position: "center" },
          { ...product, image: productImages[0], position: "left top" },
          { ...product, image: productImages[0], position: "right top" },
          { ...product, image: productImages[0], position: "center bottom" },
        ];
    const galleryMarkup = gallery
      .map(
        (item, index) =>
          `<button class="product-gallery-thumb${index === 0 ? " is-active" : ""}" type="button" data-gallery-image="${item.image}" data-gallery-position="${item.position || "center"}" data-gallery-alt="${escapeHtml(item.name)}" aria-label="${detail.view} ${index + 1}" aria-pressed="${index === 0}"><img src="${item.image}" alt="" style="object-position:${item.position || "center"}" loading="lazy" /></button>`,
      )
      .join("");
    const discount = product.oldPrice
      ? Math.round((1 - product.price / product.oldPrice) * 100)
      : 0;
    const related = products
      .filter(
        (item) => item.category === product.category && item.id !== product.id,
      )
      .slice(0, isPremiumProduct ? 8 : 3)
      .map(localizeProduct);
    const reviewKey = `nours-reviews-${product.id}`;
    const reviews = store.read(reviewKey, []);
    const client = window.RUQO_SUPABASE;
    const reviewVoteClient = getReviewVoteAuthClient();
    const reviewVoteSummaries = new Map();
    const pendingReviewVotes = new Set();
    let reviewVotesLoaded = false;
    let reviewVoteUserId = null;
    let reviewsLoading = Boolean(window.RUQO_SUPABASE);
    const reviewTotal = product.reviews + reviews.length;
    const reviewScore =
      reviews.reduce(
        (sum, review) => sum + Number(review.rating),
        product.rating * product.reviews,
      ) / reviewTotal;
    const ratingPercent = Math.round((reviewScore / 5) * 100);
    const labels = detail.labels[product.category];
    const localizedSpecifications = product.specifications?.[language];
    const customSpecifications = localizedSpecifications?.length
      ? localizedSpecifications
      : product.specifications?.en || [];
    const specs = customSpecifications.length
      ? customSpecifications
        .map((specification) =>
          `<div class="product-spec-row"><span>${escapeHtml(specification.title)}</span><strong>${escapeHtml(specification.description)}</strong></div>`,
        )
        .join("")
      : (product.features?.[language] || product.features?.en || [])
        .map((feature, index) =>
          `<div class="product-spec-row"><span>${labels[index] || detail.specs}</span><strong>${escapeHtml(feature)}</strong></div>`,
        )
        .join("");
    const recommendationItems = isPremiumProduct
      ? [
          ...related,
          ...products
            .filter(
              (item) =>
                item.id !== product.id && item.category !== product.category,
            )
            .slice(0, Math.max(0, 8 - related.length))
            .map(localizeProduct),
        ]
      : related.length
        ? related
        : products
            .filter((item) => item.id !== product.id)
            .slice(0, 3)
            .map(localizeProduct);
    const recommendations = recommendationItems
      .map(
        (item) =>
          `<article class="commerce-product-card"><a href="${productUrl(item.id)}"><img src="${item.image}" alt="${escapeHtml(item.name)}" loading="lazy" /></a><div class="commerce-product-info"><span class="commerce-product-brand">${escapeHtml(item.brand)}</span><h2><a href="${productUrl(item.id)}">${escapeHtml(item.name)}</a></h2><p>${escapeHtml(item.description[language])}</p><div class="commerce-product-actions"><strong class="commerce-price">${money(item.price)}</strong><a class="commerce-button-secondary" href="${productUrl(item.id)}">${detail.view}</a></div></div></article>`,
      )
      .join("");
    root.innerHTML = `<div class="commerce-breadcrumb"><a href="/">${t.home}</a> / <a href="/products.html">${t.products}</a> / ${escapeHtml(product.name)}</div><section class="product-detail-layout product-detail-page"><div class="product-detail-gallery"><div class="product-detail-image"><img data-detail-image src="${product.image}" alt="${escapeHtml(product.name)}" fetchpriority="high" /><span class="detail-image-label">${escapeHtml(product.brand)}</span>${isPremiumProduct ? "" : `<button class="detail-zoom" type="button" data-gallery-zoom aria-label="${detail.zoom}">${icon("expand")}</button>`}</div><div class="product-gallery-thumbs" aria-label="${detail.gallery}">${galleryMarkup}</div><p class="gallery-caption">${detail.galleryNote}</p></div><div class="product-detail-copy"><div class="detail-reveal detail-reveal-1"><span class="commerce-eyebrow">${escapeHtml(product.brand)} · ${t.categoryNames[product.category]}</span><h1>${escapeHtml(product.name)}</h1><p class="detail-description">${escapeHtml(product.description[language])}</p><a class="detail-rating-link" href="#product-reviews"><span class="product-detail-rating">${icon("star")} ${product.rating.toFixed(1)}</span><span>${product.reviews} ${t.rating}</span><span class="detail-rating-arrow">↓</span></a></div><div class="detail-price-block detail-reveal detail-reveal-2"><div class="product-detail-price"><strong>${money(product.price)}</strong>${product.oldPrice ? `<del>${money(product.oldPrice)}</del>` : ""}${discount ? `<span class="detail-discount">-${discount}%</span>` : ""}</div><p class="detail-tax-note">${detail.secure} · ${detail.returnsInfo}</p></div><div class="product-detail-stock detail-reveal detail-reveal-2 ${product.stock ? "" : "is-out"}"><span class="stock-pulse"></span>${product.stock ? t.inStock : t.outStock}</div><div class="product-purchase-row detail-reveal detail-reveal-3"><div class="product-quantity"><span>${detail.quantity}</span><div class="quantity-control"><button type="button" data-detail-quantity="-1" aria-label="Decrease quantity">−</button><output data-detail-quantity-value>1</output><button type="button" data-detail-quantity="1" aria-label="Increase quantity">+</button></div></div><button class="commerce-button detail-add-button" type="button" data-add="${product.id}" ${product.stock ? "" : "disabled"}>${icon("shopping-bag")} ${t.add}</button><button class="commerce-button-secondary detail-wish-button" type="button" data-toggle-wish="${product.id}" aria-label="${isSaved ? t.saved : t.save}">${icon(isSaved ? "heart-off" : "heart")}</button></div><div class="detail-delivery detail-reveal detail-reveal-3"><span>${icon("truck")}<span><strong>${detail.arrival}</strong><small>${detail.arrivalValue}</small></span></span><span>${icon("shield-check")}<span><strong>${t.warranty}</strong><small>${detail.secure}</small></span></span><span>${icon("rotate-ccw")}<span><strong>${detail.returnsInfo}</strong><small>${t.returns}</small></span></span></div></div></section><section class="product-detail-lower"><div class="product-information-block detail-scroll-reveal"><div class="product-section-heading"><span class="commerce-eyebrow">${t.features}</span><h2>${detail.specs}</h2></div><p class="product-long-description">${escapeHtml(product.description[language])} ${language === "ar" ? "صُمم ليقدم أداءً موثوقًا وتجربة يومية متوازنة، مع جودة تصنيع وعناية بالتفاصيل." : "Designed for dependable performance and a balanced everyday experience, with considered materials and attention to detail."}</p><div class="product-spec-table">${specs}<div class="product-spec-row"><span>${language === "ar" ? "العلامة التجارية" : "Brand"}</span><strong>${escapeHtml(product.brand)}</strong></div><div class="product-spec-row"><span>${language === "ar" ? "الفئة" : "Category"}</span><strong>${t.categoryNames[product.category]}</strong></div><div class="product-spec-row"><span>${language === "ar" ? "رقم المنتج" : "Product reference"}</span><strong>${product.id.toUpperCase()}</strong></div></div></div><aside class="product-rating-panel detail-scroll-reveal"><span class="commerce-eyebrow">${detail.basedOn}</span><div class="rating-panel-score"><strong>${product.rating.toFixed(1)}</strong><span>${icon("star")}<span>${product.reviews} ${t.rating}</span></span></div><div class="rating-meter"><span style="--rating-fill:${ratingPercent}%"></span></div><p>${detail.basedOn}</p><a href="#review-form" class="commerce-button-secondary">${detail.reviewForm}</a></aside></section><section class="product-reviews-section detail-scroll-reveal" id="product-reviews"><div class="product-section-heading"><span class="commerce-eyebrow">${product.reviews} ${t.rating}</span><h2>${detail.reviewTitle}</h2></div><div class="product-review-layout"><div class="product-review-list">${
      reviews.length
        ? `<h3>${detail.recentReviews}</h3>${reviews
            .slice()
            .reverse()
            .map(
              (review) =>
                `<article class="product-review"><div class="review-author"><strong>${escapeHtml(review.name)}</strong><span>${detail.verified}</span><span class="review-stars">${"★".repeat(review.rating)}${"☆".repeat(5 - review.rating)}</span></div><p>${escapeHtml(review.text)}</p></article>`,
            )
            .join("")}`
        : `<div class="review-empty">${icon("message-circle")}<p>${detail.noReviews}</p></div>`
    }</div><form class="product-review-form" id="review-form" data-product-review><h3>${detail.reviewForm}</h3><label class="commerce-field">${detail.reviewName}<input name="name" maxlength="60" required /></label><label class="commerce-field">${language === "ar" ? "التقييم" : "Rating"}<select name="rating"><option value="5">5 ★</option><option value="4">4 ★</option><option value="3">3 ★</option><option value="2">2 ★</option><option value="1">1 ★</option></select></label><label class="commerce-field">${detail.reviewText}<textarea name="text" minlength="8" maxlength="600" required></textarea></label><div class="form-feedback" data-review-feedback aria-live="polite"></div><button class="commerce-button" type="submit">${detail.reviewSubmit}</button></form></div></section><section class="related-products-section detail-scroll-reveal"><div class="product-section-heading"><div><span class="commerce-eyebrow">${escapeHtml(product.brand)}</span><h2>${detail.related}</h2></div><a href="/products.html?category=${product.category}" class="section-link">${detail.keepBrowsing} ${icon("arrow-up-left")}</a></div><div class="commerce-product-grid">${recommendations}</div></section><dialog class="product-lightbox" data-product-lightbox><button type="button" data-close-lightbox aria-label="${detail.close}">${icon("x")}</button><img src="${product.image}" alt="${escapeHtml(product.name)}" /></dialog>`;
    const detailImageCopy = {
      en: { title: "More Image Details", previous: "Previous detail image", next: "Next detail image" },
      ar: { title: "تفاصيل إضافية", previous: "الصورة السابقة", next: "الصورة التالية" },
      fr: { title: "Plus de détails", previous: "Image précédente", next: "Image suivante" },
      es: { title: "Más detalles", previous: "Imagen anterior", next: "Imagen siguiente" },
      zh: { title: "更多详情", previous: "上一张详情图片", next: "下一张详情图片" },
    }[language] || { title: "More Image Details", previous: "Previous detail image", next: "Next detail image" };
    if (isPremiumProduct) {
      const section = root.querySelector(".related-products-section");
      const track = section.querySelector(".commerce-product-grid");
      const cards = [...track.children];
      track.classList.add("related-products-track");
      track.tabIndex = 0;
      track.setAttribute("role", "region");
      track.setAttribute("aria-label", detail.related);
      const navigationCopy = {
        en: ["Previous products", "Next products"],
        ar: ["المنتجات السابقة", "المنتجات التالية"],
        fr: ["Produits précédents", "Produits suivants"],
        es: ["Productos anteriores", "Productos siguientes"],
        zh: ["上一组商品", "下一组商品"],
      }[language] || ["Previous products", "Next products"];
      const controls = document.createElement("div");
      controls.className = "product-detail-carousel-controls related-products-controls";
      controls.setAttribute("role", "group");
      controls.setAttribute("aria-label", detail.related);
      const buttons = [-1, 1].map((step, index) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "product-detail-carousel-button";
        button.setAttribute("aria-label", navigationCopy[index]);
        button.title = navigationCopy[index];
        button.innerHTML = icon((step < 0) !== (language === "ar") ? "chevron-left" : "chevron-right");
        button.addEventListener("click", () => scrollProducts(step));
        controls.append(button);
        return button;
      });
      section.append(controls);
      const updateNavigation = () => {
        const bounds = track.getBoundingClientRect();
        const rtl = getComputedStyle(track).direction === "rtl";
        controls.hidden = track.scrollWidth <= track.clientWidth + 1;
        const first = cards[0]?.getBoundingClientRect();
        const last = cards[cards.length - 1]?.getBoundingClientRect();
        buttons[0].disabled = !first || (rtl ? first.right <= bounds.right + 1 : first.left >= bounds.left - 1);
        buttons[1].disabled = !last || (rtl ? last.left >= bounds.left - 1 : last.right <= bounds.right + 1);
      };
      const scrollProducts = (step) => {
        const stride = cards.length > 1
          ? Math.abs(cards[1].offsetLeft - cards[0].offsetLeft)
          : track.clientWidth;
        track.scrollBy({
          left: step * stride * (getComputedStyle(track).direction === "rtl" ? -1 : 1),
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
        });
      };
      track.addEventListener("scroll", updateNavigation, { passive: true });
      track.addEventListener("keydown", (event) => {
        if (event.target !== track || !["ArrowLeft", "ArrowRight"].includes(event.key)) return;
        event.preventDefault();
        scrollProducts((event.key === "ArrowRight" ? 1 : -1) * (getComputedStyle(track).direction === "rtl" ? -1 : 1));
      });
      relatedProductsObserver = new ResizeObserver(updateNavigation);
      relatedProductsObserver.observe(track);
      updateNavigation();
    }
    const detailImages = (product.detailImages || []).filter(Boolean);
    if (detailImages.length) {
      const detailSection = document.createElement("section");
      detailSection.className = "product-detail-lower product-detail-images-section";
      const previousIcon = language === "ar" ? "chevron-right" : "chevron-left";
      const nextIcon = language === "ar" ? "chevron-left" : "chevron-right";
      const imageCountMarkup = isPremiumProduct
        ? `<span class="product-detail-image-count">(${detailImages.length})</span>`
        : ` (${detailImages.length})`;
      detailSection.innerHTML = `<div class="product-section-heading"><h2 id="product-details-title">${detailImageCopy.title}${imageCountMarkup}</h2></div><div class="product-detail-carousel" data-detail-carousel><div class="product-detail-carousel-track" data-detail-track role="region" aria-label="${detailImageCopy.title}" tabindex="0">${detailImages.map((image, index) => `<figure class="product-detail-carousel-slide"><img src="${escapeHtml(image)}" alt="${escapeHtml(`${product.name} ${index + 1}`)}" loading="${index ? "lazy" : "eager"}" /></figure>`).join("")}</div>${detailImages.length > 1 ? `<button class="product-detail-carousel-button is-previous" type="button" data-detail-step="-1" aria-label="${detailImageCopy.previous}" title="${detailImageCopy.previous}">${icon(previousIcon)}</button><button class="product-detail-carousel-button is-next" type="button" data-detail-step="1" aria-label="${detailImageCopy.next}" title="${detailImageCopy.next}">${icon(nextIcon)}</button><span class="product-detail-carousel-count" data-detail-count aria-live="polite">1 / ${detailImages.length}</span>` : ""}</div>`;
      root.querySelector(".product-detail-page").insertAdjacentElement("afterend", detailSection);
      const track = detailSection.querySelector("[data-detail-track]");
      const slides = [...track.querySelectorAll(".product-detail-carousel-slide")];
      const count = detailSection.querySelector("[data-detail-count]");
      if (isPremiumProduct && count) {
        const controls = document.createElement("div");
        controls.className = "product-detail-carousel-controls";
        controls.setAttribute("role", "group");
        controls.setAttribute("aria-label", detailImageCopy.title);
        controls.append(
          detailSection.querySelector('[data-detail-step="-1"]'),
          count,
          detailSection.querySelector('[data-detail-step="1"]'),
        );
        detailSection.querySelector("[data-detail-carousel]").after(controls);
      }
      let activeSlide = 0;
      let settleTimer;
      let morphCleanupTimer;
      const updateCount = () => {
        if (count) count.textContent = `${activeSlide + 1} / ${slides.length}`;
      };
      const updateSlideHeight = (animateElastic = false) => {
        const image = slides[activeSlide].querySelector("img");
        if (!image.naturalWidth || !track.clientWidth) return;
        const targetHeight = Math.round((track.clientWidth * image.naturalHeight) / image.naturalWidth);
        const currentHeight = Math.round(track.getBoundingClientRect().height);
        window.clearTimeout(morphCleanupTimer);

        if (animateElastic && currentHeight > 0 && Math.abs(targetHeight - currentHeight) > 2 && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          track.style.height = `${currentHeight}px`;
          void track.offsetHeight;
          track.classList.add("is-elastic-morphing");
          detailSection.querySelector("[data-detail-carousel]")?.classList.add("is-elastic-morphing");
          slides.forEach((s, idx) => s.classList.toggle("is-elastic-active", idx === activeSlide));
          track.style.height = `${targetHeight}px`;
          morphCleanupTimer = window.setTimeout(() => {
            track.classList.remove("is-elastic-morphing");
            detailSection.querySelector("[data-detail-carousel]")?.classList.remove("is-elastic-morphing");
          }, 680);
        } else {
          track.style.height = `${targetHeight}px`;
          slides.forEach((s, idx) => s.classList.toggle("is-elastic-active", idx === activeSlide));
        }
      };
      const loadSlide = (index) => {
        const image = slides[index].querySelector("img");
        if (image.loading === "lazy") image.loading = "eager";
      };
      slides.forEach((slide, index) => {
        slide.classList.toggle("is-elastic-active", index === 0);
        slide.querySelector("img").addEventListener("load", () => {
          if (index === activeSlide) updateSlideHeight(true);
        });
      });
      updateSlideHeight(false);
      window.addEventListener("resize", () => updateSlideHeight(false), { passive: true });
      const showSlide = (index) => {
        activeSlide = (index + slides.length) % slides.length;
        loadSlide(activeSlide);
        updateSlideHeight(true);
        track.scrollTo({
          left: slides[activeSlide].offsetLeft - slides[0].offsetLeft,
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
        });
        updateCount();
      };
      detailSection.querySelectorAll("[data-detail-step]").forEach((button) => {
        button.addEventListener("click", () => showSlide(activeSlide + Number(button.dataset.detailStep)));
      });
      track.addEventListener("scroll", () => {
        window.clearTimeout(settleTimer);
        settleTimer = window.setTimeout(() => {
          const trackRect = track.getBoundingClientRect();
          const rtl = getComputedStyle(track).direction === "rtl";
          activeSlide = slides.reduce((closest, slide, index) => {
            const rect = slide.getBoundingClientRect();
            const distance = rtl ? Math.abs(trackRect.right - rect.right) : Math.abs(rect.left - trackRect.left);
            const closestRect = slides[closest].getBoundingClientRect();
            const closestDistance = rtl ? Math.abs(trackRect.right - closestRect.right) : Math.abs(closestRect.left - trackRect.left);
            return distance < closestDistance ? index : closest;
          }, 0);
          loadSlide(activeSlide);
          updateSlideHeight(true);
          updateCount();
        }, 90);
      });
      track.addEventListener("keydown", (event) => {
        if (event.key === "ArrowRight") showSlide(activeSlide + (language === "ar" ? -1 : 1));
        if (event.key === "ArrowLeft") showSlide(activeSlide + (language === "ar" ? 1 : -1));
      });
      if (isPremiumProduct) cleanupDetailViewer = setupMobileDetailViewer(slides, detail, detailImageCopy);
    }
    const upperDescription = root.querySelector(".detail-description");
    if (upperDescription) upperDescription.textContent = product.descriptionName[language];

    const reviewList = root.querySelector(".product-review-list");
    const reviewHeader = document.createElement("div");
    reviewHeader.className = "review-list-header";
    reviewHeader.innerHTML = `<div><h3>${reviewUi.written}</h3><p>${reviewUi.localNote}</p></div><span class="review-written-count">${reviews.length}</span>`;
    const reviewTools = document.createElement("div");
    reviewTools.className = "review-toolbar";
    reviewTools.innerHTML = `<label class="review-tool"><span>${reviewUi.filter}</span><select data-review-filter aria-label="${reviewUi.filter}"><option value="all">${reviewUi.all}</option>${[5, 4, 3, 2, 1].map((value) => `<option value="${value}">${value} ★</option>`).join("")}</select></label><label class="review-tool"><span>${reviewUi.sort}</span><select data-review-sort aria-label="${reviewUi.sort}"><option value="newest">${reviewUi.newest}</option><option value="highest">${reviewUi.highest}</option><option value="lowest">${reviewUi.lowest}</option></select></label><label class="review-tool"><span>${reviewUi.photoFilter}</span><select data-review-photo-filter aria-label="${reviewUi.photoFilter}"><option value="all">${reviewUi.all}</option><option value="with-photo">${reviewUi.withPhoto}</option><option value="without-photo">${reviewUi.withoutPhoto}</option></select></label>`;
    const reviewEntries = document.createElement("div");
    reviewEntries.className = "review-entries";
    reviewEntries.setAttribute("role", "region");
    reviewEntries.setAttribute("aria-label", reviewUi.written);
    reviewEntries.tabIndex = 0;
    const reviewPhotoLightbox = document.createElement("dialog");
    reviewPhotoLightbox.className = "review-photo-lightbox";
    reviewPhotoLightbox.dir = "ltr";
    reviewPhotoLightbox.setAttribute("aria-label", language === "ar" ? "معرض صور المراجعة" : "Review photo gallery");
    reviewPhotoLightbox.innerHTML = `<button class="review-photo-lightbox-close" type="button" aria-label="${detail.close}">${icon("x")}</button><div class="review-photo-lightbox-media"><div class="review-photo-lightbox-stage"><img class="review-photo-lightbox-image" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1 1'%3E%3C/svg%3E" alt="" /><button type="button" class="review-photo-nav is-prev" aria-label="${detail.previousImage}">${icon(language === "ar" ? "chevron-right" : "chevron-left")}</button><button type="button" class="review-photo-nav is-next" aria-label="${detail.nextImage}">${icon(language === "ar" ? "chevron-left" : "chevron-right")}</button><span class="review-photo-counter" aria-live="polite"></span></div><div class="review-photo-lightbox-strip" role="tablist" aria-label="Review photo thumbnails"></div></div><section class="review-photo-lightbox-copy"><div class="review-photo-lightbox-author"><strong></strong><time></time></div><span class="review-photo-lightbox-stars" aria-label=""></span><p></p></section>`;
    root.append(reviewPhotoLightbox);
    let currentLightboxPhotos = [];
    let currentLightboxIndex = 0;
    const reviewPhotoLightboxImage = reviewPhotoLightbox.querySelector(".review-photo-lightbox-image");
    const reviewPhotoLightboxAuthor = reviewPhotoLightbox.querySelector(".review-photo-lightbox-author strong");
    const reviewPhotoLightboxDate = reviewPhotoLightbox.querySelector(".review-photo-lightbox-author time");
    const reviewPhotoLightboxStars = reviewPhotoLightbox.querySelector(".review-photo-lightbox-stars");
    const reviewPhotoLightboxText = reviewPhotoLightbox.querySelector(".review-photo-lightbox-copy p");
    const lightboxPrev = reviewPhotoLightbox.querySelector(".review-photo-nav.is-prev");
    const lightboxNext = reviewPhotoLightbox.querySelector(".review-photo-nav.is-next");
    const lightboxCounter = reviewPhotoLightbox.querySelector(".review-photo-counter");
    const lightboxStrip = reviewPhotoLightbox.querySelector(".review-photo-lightbox-strip");

    const updateLightboxPhoto = (nextIndex) => {
      if (!currentLightboxPhotos.length) return;
      currentLightboxIndex = (nextIndex + currentLightboxPhotos.length) % currentLightboxPhotos.length;
      reviewPhotoLightboxImage.src = currentLightboxPhotos[currentLightboxIndex];
      lightboxCounter.textContent = `${currentLightboxIndex + 1} / ${currentLightboxPhotos.length}`;
      lightboxStrip.querySelectorAll(".review-strip-thumb").forEach((thumb, i) => {
        thumb.classList.toggle("is-active", i === currentLightboxIndex);
        thumb.setAttribute("aria-selected", String(i === currentLightboxIndex));
      });
    };

    lightboxPrev.addEventListener("click", () => updateLightboxPhoto(currentLightboxIndex - 1));
    lightboxNext.addEventListener("click", () => updateLightboxPhoto(currentLightboxIndex + 1));
    reviewPhotoLightbox.querySelector(".review-photo-lightbox-close").addEventListener("click", () => reviewPhotoLightbox.close());
    reviewPhotoLightbox.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        reviewPhotoLightbox.close();
      } else if (event.key === "ArrowLeft") {
        updateLightboxPhoto(currentLightboxIndex + (language === "ar" ? 1 : -1));
      } else if (event.key === "ArrowRight") {
        updateLightboxPhoto(currentLightboxIndex + (language === "ar" ? -1 : 1));
      }
    });
    reviewPhotoLightbox.addEventListener("click", (event) => {
      if (event.target === reviewPhotoLightbox) reviewPhotoLightbox.close();
    });

    const openReviewLightbox = (review, initialIndex, formattedDate) => {
      currentLightboxPhotos = parseReviewPhotos(review.photos || review.photo);
      currentLightboxIndex = initialIndex || 0;
      reviewPhotoLightboxAuthor.textContent = review.name;
      reviewPhotoLightboxDate.dateTime = review.date || "";
      reviewPhotoLightboxDate.textContent = formattedDate;
      reviewPhotoLightboxDate.hidden = !formattedDate;
      reviewPhotoLightboxStars.textContent = `${"★".repeat(Number(review.rating))}${"☆".repeat(5 - Number(review.rating))}`;
      reviewPhotoLightboxStars.setAttribute(
        "aria-label",
        language === "ar" ? `${review.rating} من 5 نجوم` : `${review.rating} out of 5 stars`,
      );
      reviewPhotoLightboxText.textContent = review.text;
      reviewPhotoLightbox.querySelector(".review-photo-lightbox-copy").dir = language === "ar" ? "rtl" : "ltr";

      const hasMultiple = currentLightboxPhotos.length > 1;
      lightboxPrev.hidden = !hasMultiple;
      lightboxNext.hidden = !hasMultiple;
      lightboxCounter.hidden = !hasMultiple;
      lightboxStrip.hidden = !hasMultiple;
      lightboxStrip.replaceChildren();

      if (hasMultiple) {
        currentLightboxPhotos.forEach((src, idx) => {
          const thumbBtn = document.createElement("button");
          thumbBtn.type = "button";
          thumbBtn.className = `review-strip-thumb${idx === currentLightboxIndex ? " is-active" : ""}`;
          thumbBtn.setAttribute("role", "tab");
          thumbBtn.setAttribute("aria-label", language === "ar" ? `صورة ${idx + 1}` : `Photo ${idx + 1}`);
          const img = document.createElement("img");
          img.src = src;
          img.alt = "";
          thumbBtn.append(img);
          thumbBtn.addEventListener("click", () => updateLightboxPhoto(idx));
          lightboxStrip.append(thumbBtn);
        });
      }

      updateLightboxPhoto(currentLightboxIndex);
      reviewPhotoLightbox.showModal();
    };
    reviewEntries.classList.add("review-preview");
    const openReviewsButton = document.createElement("button");
    openReviewsButton.type = "button";
    openReviewsButton.className = "commerce-button-secondary review-list-open";
    openReviewsButton.setAttribute("aria-haspopup", "dialog");
    openReviewsButton.setAttribute("aria-controls", "all-product-reviews");
    openReviewsButton.innerHTML = `${icon("messages-square")}<span>${reviewDialogLabels.open}</span>`;
    const reviewsDialog = document.createElement("dialog");
    reviewsDialog.id = "all-product-reviews";
    reviewsDialog.className = "review-list-dialog";
    reviewsDialog.setAttribute("aria-labelledby", "all-product-reviews-title");
    reviewsDialog.innerHTML = `<header class="review-dialog-header"><h2 id="all-product-reviews-title">${reviewUi.written}</h2><button type="button" class="commerce-icon-button" data-close-reviews aria-label="${reviewDialogLabels.close}" title="${reviewDialogLabels.close}">${icon("x")}</button></header>`;
    const reviewVoteStatus = document.createElement("p");
    reviewVoteStatus.className = "review-vote-status";
    reviewVoteStatus.setAttribute("role", "status");
    const dialogVoteStatus = document.createElement("p");
    dialogVoteStatus.className = "review-vote-status";
    dialogVoteStatus.setAttribute("role", "status");
    const setReviewVoteStatus = (message) => {
      reviewVoteStatus.textContent = message;
      dialogVoteStatus.textContent = message;
      reviewVoteStatus.hidden = !message;
      dialogVoteStatus.hidden = !message;
    };
    const dialogEntries = document.createElement("div");
    dialogEntries.className = "review-entries review-dialog-entries";
    reviewsDialog.append(reviewTools, dialogVoteStatus, dialogEntries);
    const reviewVoteLoginDialog = document.createElement("dialog");
    reviewVoteLoginDialog.className = "review-vote-login-dialog";
    reviewVoteLoginDialog.dir = language === "ar" ? "rtl" : "ltr";
    reviewVoteLoginDialog.setAttribute("aria-labelledby", "review-vote-login-title");
    reviewVoteLoginDialog.innerHTML = `<form class="review-vote-login-form"><h2 id="review-vote-login-title">${escapeHtml(reviewVoteMessages.signInTitle)}</h2><p>${escapeHtml(reviewVoteMessages.signInDescription)}</p><label for="review-vote-email">${escapeHtml(reviewVoteMessages.email)}</label><input id="review-vote-email" type="email" name="email" autocomplete="email" maxlength="254" required /><p class="review-vote-login-feedback" role="status" aria-live="polite"></p><div class="review-vote-login-actions"><button class="commerce-button" type="submit">${escapeHtml(reviewVoteMessages.sendLink)}</button><button class="commerce-button-secondary" type="button" data-close-review-vote-login>${escapeHtml(reviewVoteMessages.close)}</button></div></form>`;
    root.append(reviewsDialog, reviewVoteLoginDialog);
    reviewList.replaceChildren(reviewHeader, openReviewsButton, reviewVoteStatus, reviewEntries);
    openReviewsButton.addEventListener("click", () => reviewsDialog.showModal());
    reviewsDialog.querySelector("[data-close-reviews]").addEventListener("click", () => reviewsDialog.close());
    reviewsDialog.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        reviewsDialog.close();
      }
    });
    reviewsDialog.addEventListener("click", (event) => {
      if (event.target === reviewsDialog) {
        const bounds = reviewsDialog.getBoundingClientRect();
        if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) reviewsDialog.close();
      }
    });
    reviewVoteLoginDialog.querySelector("[data-close-review-vote-login]").addEventListener("click", () => reviewVoteLoginDialog.close());
    const reviewVoteLoginForm = reviewVoteLoginDialog.querySelector("form");
    const reviewVoteLoginFeedback = reviewVoteLoginDialog.querySelector(".review-vote-login-feedback");
    reviewVoteLoginForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (!reviewVoteLoginForm.reportValidity()) return;
      const submitButton = reviewVoteLoginForm.querySelector('[type="submit"]');
      submitButton.disabled = true;
      reviewVoteLoginFeedback.textContent = "";
      try {
        if (!reviewVoteClient) throw new Error("Supabase authentication is not configured.");
        const { error } = await reviewVoteClient.auth.signInWithOtp({
          email: reviewVoteLoginForm.elements.email.value.trim(),
          options: {
            emailRedirectTo: location.href,
            shouldCreateUser: true,
          },
        });
        if (error) throw error;
        reviewVoteLoginFeedback.textContent = reviewVoteMessages.linkSent;
      } catch (error) {
        console.warn("Could not send product review sign-in link.", error.message);
        reviewVoteLoginFeedback.textContent = reviewVoteMessages.signInFailed;
      } finally {
        submitButton.disabled = false;
      }
    });
    const updateReviewVoteButtons = (reviewId) => {
      const summary = reviewVoteSummaries.get(reviewId) || { likes: 0, dislikes: 0, userVote: null };
      root.querySelectorAll(".review-vote-button").forEach((button) => {
        if (button.dataset.reviewId !== reviewId) return;
        const value = Number(button.dataset.reviewVote);
        const count = value === 1 ? summary.likes : summary.dislikes;
        const displayedCount = reviewVotesLoaded
          ? count.toLocaleString(localeByLanguage[language] || localeByLanguage.en)
          : "–";
        const selected = summary.userVote === value;
        button.disabled = !reviewVotesLoaded || pendingReviewVotes.has(reviewId);
        button.classList.toggle("is-selected", selected);
        button.setAttribute("aria-pressed", String(selected));
        button.setAttribute("aria-label", `${value === 1 ? reviewVoteMessages.like : reviewVoteMessages.dislike}: ${displayedCount}`);
        button.querySelector(".review-vote-count").textContent = displayedCount;
      });
    };
    const loadReviewVoteSummaries = async (reviewIds) => {
      if (!reviewVoteClient) throw new Error("Supabase authentication is not configured.");
      const { data: sessionData, error: userError } = await reviewVoteClient.auth.getSession();
      if (userError) throw userError;
      reviewVoteUserId = sessionData.session?.user?.id || null;
      const { data, error } = await reviewVoteClient.rpc("get_product_review_vote_summaries", {
        p_review_ids: reviewIds,
      });
      if (error) throw error;
      (data || []).forEach((summary) => {
        reviewVoteSummaries.set(summary.review_id, {
          likes: Number(summary.like_count) || 0,
          dislikes: Number(summary.dislike_count) || 0,
          userVote: summary.user_vote === null ? null : Number(summary.user_vote),
        });
      });
      reviewVotesLoaded = true;
      setReviewVoteStatus("");
      reviewIds.forEach(updateReviewVoteButtons);
    };
    const castReviewVote = async (reviewId, value) => {
      if (!reviewVoteClient) {
        setReviewVoteStatus(reviewVoteMessages.loadFailed);
        return;
      }
      let previous;
      let optimisticApplied = false;
      try {
        const { data: sessionData, error: userError } = await reviewVoteClient.auth.getSession();
        if (userError) throw userError;
        const user = sessionData.session?.user;
        if (!user) {
          reviewVoteLoginFeedback.textContent = "";
          reviewVoteLoginDialog.showModal();
          return;
        }
        if (reviewVoteUserId !== user.id) {
          const visibleReviewIds = reviews.filter((review) => review.published && review.id).map((review) => review.id);
          await loadReviewVoteSummaries(visibleReviewIds);
        }
        previous = reviewVoteSummaries.get(reviewId) || { likes: 0, dislikes: 0, userVote: null };
        const nextVote = previous.userVote === value ? null : value;
        const optimistic = { ...previous };
        if (previous.userVote === 1) optimistic.likes = Math.max(0, optimistic.likes - 1);
        if (previous.userVote === -1) optimistic.dislikes = Math.max(0, optimistic.dislikes - 1);
        if (nextVote === 1) optimistic.likes += 1;
        if (nextVote === -1) optimistic.dislikes += 1;
        optimistic.userVote = nextVote;
        reviewVoteSummaries.set(reviewId, optimistic);
        optimisticApplied = true;
        pendingReviewVotes.add(reviewId);
        updateReviewVoteButtons(reviewId);

        const result = nextVote === null
          ? await reviewVoteClient.from("product_review_votes")
            .delete()
            .eq("product_review_id", reviewId)
            .eq("user_id", user.id)
          : await reviewVoteClient.from("product_review_votes")
            .upsert({
              product_review_id: reviewId,
              user_id: user.id,
              vote_value: nextVote,
            }, { onConflict: "product_review_id,user_id" });
        if (result.error) throw result.error;
        reviewVoteUserId = user.id;
        try {
          await loadReviewVoteSummaries([reviewId]);
        } catch (refreshError) {
          console.warn("Could not refresh product review vote totals.", refreshError.message);
          setReviewVoteStatus(reviewVoteMessages.loadFailed);
        }
      } catch (error) {
        if (optimisticApplied) reviewVoteSummaries.set(reviewId, previous);
        console.warn("Could not save product review vote.", error.message);
        setReviewVoteStatus(reviewVoteMessages.voteFailed);
      } finally {
        pendingReviewVotes.delete(reviewId);
        updateReviewVoteButtons(reviewId);
      }
    };
    const renderReviewEntries = (reviewEntries, preview = false) => {
      const selectedRating = preview ? "all" : reviewTools.querySelector("[data-review-filter]").value;
      const sortOrder = preview ? "newest" : reviewTools.querySelector("[data-review-sort]").value;
      const photoFilter = preview ? "all" : reviewTools.querySelector("[data-review-photo-filter]").value;
      const visibleReviews = reviews
        .filter((review) => selectedRating === "all" || Number(review.rating) === Number(selectedRating))
        .filter((review) => {
          const count = parseReviewPhotos(review.photos || review.photo).length;
          return photoFilter === "all" || (photoFilter === "with-photo" ? count > 0 : count === 0);
        })
        .slice()
        .sort((left, right) => {
          if (sortOrder === "highest") return Number(right.rating) - Number(left.rating);
          if (sortOrder === "lowest") return Number(left.rating) - Number(right.rating);
          return String(right.date || "").localeCompare(String(left.date || ""));
        })
        .slice(0, preview ? 3 : undefined);
      reviewEntries.replaceChildren();
      if (!visibleReviews.length) {
        reviewEntries.classList.add("is-empty");
        const empty = document.createElement("div");
        empty.className = "review-empty";
        const emptyIcon = document.createElement("span");
        emptyIcon.innerHTML = icon("message-circle");
        empty.append(emptyIcon.firstElementChild);
        const message = document.createElement("p");
        message.textContent = reviewsLoading ? reviewMessages.loading : reviews.length ? reviewUi.emptyFiltered : reviewUi.empty;
        empty.append(message);
        reviewEntries.append(empty);
        window.lucide?.createIcons();
        return;
      }
      reviewEntries.classList.toggle("is-single", visibleReviews.length === 1);
      reviewEntries.classList.remove("is-empty");
      for (const review of visibleReviews) {
        const card = document.createElement("article");
        card.className = "product-review";
        const head = document.createElement("div");
        head.className = "review-author";
        const author = document.createElement("strong");
        author.textContent = review.name;
        const source = document.createElement("span");
        source.className = "review-source-label";
        source.textContent = detail.verified;
        const stars = document.createElement("span");
        stars.className = "review-stars";
        stars.textContent = `${"★".repeat(Number(review.rating))}${"☆".repeat(5 - Number(review.rating))}`;
        const date = document.createElement("time");
        date.className = "review-date";
        date.dateTime = review.date || "";
        const formattedReviewDate = review.date
          ? new Intl.DateTimeFormat(localeByLanguage[language] || localeByLanguage.en, { dateStyle: "medium" }).format(new Date(review.date))
          : "";
        date.textContent = formattedReviewDate;
        head.append(author, stars, source, date);
        const body = document.createElement("p");
        body.textContent = review.text;
        card.append(head, body);
        const reviewPhotos = parseReviewPhotos(review.photos || review.photo);
        if (reviewPhotos.length > 0) {
          const gallery = document.createElement("div");
          gallery.className = "review-photos-grid";
          gallery.dataset.photoCount = String(reviewPhotos.length);
          reviewPhotos.forEach((photoUrl, photoIndex) => {
            const photoLink = document.createElement("button");
            photoLink.className = "review-photo-link";
            photoLink.type = "button";
            photoLink.setAttribute(
              "aria-label",
              language === "ar"
                ? `عرض الصورة ${photoIndex + 1} من ${reviewPhotos.length}`
                : `View photo ${photoIndex + 1} of ${reviewPhotos.length}`,
            );
            const photo = document.createElement("img");
            photo.className = "review-photo-thumb";
            photo.src = photoUrl;
            photo.alt = language === "ar" ? `صورة مرفقة ${photoIndex + 1}` : `Photo attached to review ${photoIndex + 1}`;
            photo.loading = "lazy";
            photoLink.append(photo);
            photoLink.addEventListener("click", () => {
              openReviewLightbox(review, photoIndex, formattedReviewDate);
            });
            gallery.append(photoLink);
          });
          card.append(gallery);
        }
        if (client && review.id && review.published) {
          const voteControls = document.createElement("div");
          voteControls.className = "review-vote-controls";
          [
            { value: 1, iconName: "thumbs-up", label: reviewVoteMessages.like },
            { value: -1, iconName: "thumbs-down", label: reviewVoteMessages.dislike },
          ].forEach(({ value, iconName, label }) => {
            const button = document.createElement("button");
            button.className = "review-vote-button";
            button.type = "button";
            button.dataset.reviewId = review.id;
            button.dataset.reviewVote = String(value);
            button.setAttribute("aria-label", label);
            button.setAttribute("aria-pressed", "false");
            button.disabled = !reviewVotesLoaded;
            button.innerHTML = `${icon(iconName)}<span class="review-vote-count">–</span>`;
            button.addEventListener("click", () => void castReviewVote(review.id, value));
            voteControls.append(button);
          });
          card.append(voteControls);
          updateReviewVoteButtons(review.id);
        }
        reviewEntries.append(card);
      }
      window.lucide?.createIcons();
      reviewEntries.scrollTo({ left: 0, behavior: "auto" });
    };
    const renderLocalReviews = () => {
      renderReviewEntries(reviewEntries, true);
      renderReviewEntries(dialogEntries);
    };
    reviewTools.querySelectorAll("select").forEach((select) => select.addEventListener("change", renderLocalReviews));
    renderLocalReviews();
    if (!client) {
      reviewsLoading = false;
      reviewHeader.querySelector("p").textContent = language === "ar" ? "المراجعات المحفوظة على هذا الجهاز" : "Reviews saved on this device";
      renderLocalReviews();
    } else {
      const fetchSharedReviews = () => client
        .from("product_reviews")
        .select("id, reviewer_name, rating, review_text, photo_url, created_at")
        .eq("product_slug", product.id)
        .order("created_at", { ascending: false });
      void (async () => {
        const localReviews = store.read(reviewKey, []);
        localReviews.forEach((review) => {
          if (!review.id) review.id = crypto.randomUUID();
        });
        store.write(reviewKey, localReviews);
        try {
          let { data, error } = await fetchSharedReviews();
          if (error) throw error;
          const publishedIds = new Set((data || []).map((review) => review.id));
          for (const review of localReviews) {
            if (review.published || publishedIds.has(review.id)) {
              review.published = true;
              continue;
            }
            let photoUrl = null;
            try {
              const reviewPhotos = parseReviewPhotos(review.photos || review.photo);
              if (reviewPhotos.length > 0) {
                const uploaded = [];
                for (const p of reviewPhotos) {
                  if (p.startsWith("http")) {
                    uploaded.push(p);
                  } else {
                    const pId = crypto.randomUUID();
                    const up = await uploadReviewPhoto(p, product.id, pId);
                    uploaded.push(up);
                  }
                }
                photoUrl = uploaded.length === 1 ? uploaded[0] : JSON.stringify(uploaded);
              }
            } catch (photoError) {
              console.warn("Could not migrate review photos.", photoError.message);
            }
            const { error: insertError } = await client.from("product_reviews").insert({
              id: review.id,
              product_slug: product.id,
              reviewer_name: review.name,
              rating: Number(review.rating),
              review_text: review.text,
              photo_url: photoUrl,
              ...(review.date ? { created_at: review.date } : {}),
            });
            if (!insertError || insertError.code === "23505") {
              review.published = true;
              publishedIds.add(review.id);
            } else {
              console.warn("Could not publish a saved review.", insertError.message);
            }
          }
          store.write(reviewKey, localReviews);
          ({ data, error } = await fetchSharedReviews());
          if (error) throw error;
          const merged = new Map();
          localReviews.filter((review) => !review.published).forEach((review) => {
            const photos = parseReviewPhotos(review.photos || review.photo);
            merged.set(review.id, {
              ...review,
              photo: photos[0] || null,
              photos: photos,
            });
          });
          (data || []).forEach((review) => {
            const photos = parseReviewPhotos(review.photo_url);
            merged.set(review.id, {
              id: review.id,
              name: review.reviewer_name,
              rating: Number(review.rating),
              text: review.review_text,
              photo: photos[0] || null,
              photos: photos,
              date: review.created_at,
              published: true,
            });
          });
          reviews.splice(0, reviews.length, ...[...merged.values()].sort((left, right) => String(right.date || "").localeCompare(String(left.date || ""))));
          const voteReviewIds = reviews.filter((review) => review.published && review.id).map((review) => review.id);
          if (voteReviewIds.length) {
            try {
              await loadReviewVoteSummaries(voteReviewIds);
            } catch (voteError) {
              console.warn("Could not load product review vote totals.", voteError.message);
              setReviewVoteStatus(reviewVoteMessages.loadFailed);
            }
          } else {
            reviewVotesLoaded = true;
          }
        } catch (error) {
          console.warn("Could not load shared product reviews.", error.message);
          reviewHeader.querySelector("p").textContent = reviewMessages.unavailable;
        } finally {
          reviewsLoading = false;
          reviewHeader.querySelector(".review-written-count").textContent = String(reviews.length);
          const countLabel = root.querySelector(".detail-rating-link > span:nth-child(2)");
          if (countLabel) countLabel.textContent = `${product.reviews + reviews.length} ${t.rating}`;
          renderLocalReviews();
        }
      })();
    }

    const reviewForm = root.querySelector("[data-product-review]");
    const nativeRating = reviewForm.elements.rating;
    nativeRating.hidden = true;
    const starPicker = document.createElement("div");
    starPicker.className = "review-star-picker";
    starPicker.setAttribute("role", "radiogroup");
    starPicker.setAttribute("aria-label", reviewUi.rating);
    const starValue = document.createElement("strong");
    starValue.className = "review-star-value";
    const updateStarPicker = (rating) => {
      nativeRating.value = String(rating);
      starValue.textContent = `${rating} / 5`;
      starPicker.querySelectorAll("button").forEach((button) => {
        const active = Number(button.dataset.reviewRating) <= rating;
        button.classList.toggle("is-active", active);
        button.setAttribute("aria-checked", String(Number(button.dataset.reviewRating) === rating));
      });
    };
    for (let rating = 1; rating <= 5; rating += 1) {
      const button = document.createElement("button");
      button.type = "button";
      button.dataset.reviewRating = String(rating);
      button.setAttribute("role", "radio");
      button.setAttribute("aria-label", `${rating} / 5`);
      button.textContent = "★";
      button.addEventListener("click", () => updateStarPicker(rating));
      starPicker.append(button);
    }
    starPicker.append(starValue);
    nativeRating.parentElement.append(starPicker);
    updateStarPicker(Number(nativeRating.value) || 5);

    const reviewTextarea = reviewForm.elements.text;
    const characterCounter = document.createElement("small");
    characterCounter.className = "review-character-count";
    const updateCharacterCount = () => {
      characterCounter.textContent = `${reviewTextarea.value.length} / ${reviewTextarea.maxLength} ${reviewUi.chars}`;
    };
    reviewTextarea.after(characterCounter);
    reviewTextarea.addEventListener("input", updateCharacterCount);
    updateCharacterCount();

    const photoField = document.createElement("div");
    photoField.className = "commerce-field review-photo-field";
    photoField.innerHTML = `
      <span class="review-photo-label">${reviewUi.attachPhoto}</span>
      <div class="review-photo-picker-row">
        <label class="review-photo-picker">
          <i data-lucide="image-plus" aria-hidden="true"></i>
          <span data-review-picker-text>${reviewUi.attachPhoto}</span>
          <input type="file" name="photos" accept="image/*" multiple data-review-photo />
        </label>
        <span class="review-photo-limit-badge" data-review-limit-badge hidden>0 / 6</span>
      </div>
      <div class="review-photo-preview" data-review-photo-preview hidden></div>
    `;
    reviewTextarea.closest(".commerce-field").after(photoField);
    const photoInput = photoField.querySelector("[data-review-photo]");
    const photoPreview = photoField.querySelector("[data-review-photo-preview]");
    const photoPicker = photoField.querySelector(".review-photo-picker");
    const photoPickerText = photoField.querySelector("[data-review-picker-text]");
    const photoLimitBadge = photoField.querySelector("[data-review-limit-badge]");
    const reviewFeedback = root.querySelector("[data-review-feedback]");

    const renderPhotoPreviews = () => {
      photoPreview.replaceChildren();
      const count = selectedReviewPhotos.length;
      photoLimitBadge.hidden = count === 0;
      photoLimitBadge.textContent = reviewUi.photosCount.replace("{count}", String(count));
      photoPreview.hidden = count === 0;

      if (count >= 6) {
        photoPicker.classList.add("is-max");
        photoPickerText.textContent = reviewUi.maxPhotosReached;
        photoInput.disabled = true;
      } else {
        photoPicker.classList.remove("is-max");
        photoInput.disabled = false;
        photoPickerText.textContent = count > 0 ? `${reviewUi.addMorePhotos} (${count}/6)` : reviewUi.attachPhoto;
      }

      selectedReviewPhotos.forEach((item, index) => {
        const itemBox = document.createElement("div");
        itemBox.className = "review-photo-preview-item";

        const img = document.createElement("img");
        img.src = item.previewUrl;
        img.alt = "";

        const numBadge = document.createElement("span");
        numBadge.className = "review-photo-num-badge";
        numBadge.textContent = String(index + 1);

        const removeBtn = document.createElement("button");
        removeBtn.type = "button";
        removeBtn.className = "review-photo-remove-btn";
        removeBtn.title = reviewUi.removePhoto;
        removeBtn.setAttribute("aria-label", `${reviewUi.removePhoto} ${index + 1}`);
        removeBtn.innerHTML = "×";
        removeBtn.addEventListener("click", (e) => {
          e.preventDefault();
          e.stopPropagation();
          selectedReviewPhotos.splice(index, 1);
          reviewFeedback.textContent = "";
          renderPhotoPreviews();
        });

        itemBox.append(img, numBadge, removeBtn);
        photoPreview.append(itemBox);
      });
      window.lucide?.createIcons();
    };

    photoInput.addEventListener("change", () => {
      reviewFeedback.textContent = "";
      const files = Array.from(photoInput.files || []);
      if (!files.length) return;

      let limitHit = false;
      for (const file of files) {
        if (selectedReviewPhotos.length >= 6) {
          limitHit = true;
          break;
        }
        if (!file.type.startsWith("image/")) {
          reviewFeedback.textContent = reviewUi.photoType;
          continue;
        }
        if (file.size > 8 * 1024 * 1024) {
          reviewFeedback.textContent = reviewUi.photoTooLarge;
          continue;
        }
        selectedReviewPhotos.push({
          file,
          previewUrl: URL.createObjectURL(file),
          id: crypto.randomUUID(),
        });
      }

      if (limitHit) {
        reviewFeedback.textContent = reviewUi.maxPhotosReached;
      }

      photoInput.value = "";
      renderPhotoPreviews();
    });
    renderPhotoPreviews();
    window.lucide?.createIcons();

    root.querySelector(
      ".product-review-form .commerce-field:nth-of-type(2)",
    ).childNodes[0].textContent = `${t.ratingLabel} `;
    const currentOption = selectedOption(product);
    const selectedVariant = currentOption.variant;
    const variantStock = selectedVariant?.stock_quantity;
    const hasInventoryCount = variantStock !== null && variantStock !== undefined && Number.isFinite(Number(variantStock));
    const inventoryCount = hasInventoryCount ? Number(variantStock) : null;
    const addToBagButton = root.querySelector(".product-purchase-row [data-add]");
    const stockStatus = root.querySelector(".product-detail-stock");
    const ratingLink = root.querySelector(".detail-rating-link");
    const metaRow = document.createElement("div");
    metaRow.className = "product-detail-meta-row";
    ratingLink.before(metaRow);
    metaRow.append(ratingLink, stockStatus);
    if (product.stock && (currentOption.unavailable || inventoryCount === 0)) {
      stockStatus.classList.add("is-out");
      stockStatus.lastChild.textContent = t.outStock;
      if (addToBagButton) addToBagButton.disabled = true;
    }
    const optionConfig = optionSet(product);
    const optionPickers = document.createElement("div");
    optionPickers.className = "product-variant-pickers";
    optionConfig.groups.forEach(({ group, label, values }) => {
      const picker = document.createElement("fieldset");
      picker.className = `product-variant-picker${group === "color" ? " is-color" : ""}`;
      picker.dataset.optionGroup = group;
      const legend = document.createElement("legend");
      legend.textContent = label;
      const options = document.createElement("div");
      options.className = "product-variant-options";
      options.setAttribute("role", "radiogroup");
      options.setAttribute("aria-label", label);
      options.innerHTML = values.map((value) => {
        const selected = currentOption.optionValues[group] === value;
        const color = group === "color" ? colorPalette.find((item) => item.value === value) : null;
        const hasValidCombination = !optionConfig.hasConfiguredVariants || optionConfig.variants.some((variant) =>
          optionValuesForVariant(variant)[group] === value,
        );
        const swatch = color
          ? `<span class="variant-swatch" style="--option-color:${color.hex}"></span>`
          : "";
        return `<button type="button" class="product-variant-option${selected ? " is-selected" : ""}" role="radio" aria-checked="${selected}" aria-disabled="${!hasValidCombination}" ${hasValidCombination ? "" : "disabled"} data-option-group="${group}" data-option-value="${escapeHtml(value)}">${swatch}<span>${escapeHtml(optionValueLabel(group, value))}</span></button>`;
      }).join("");
      picker.append(legend, options);
      optionPickers.append(picker);
    });
    const quantityBlock = root.querySelector(".product-quantity");
    const optionGroupNames = optionConfig.groups.map(({ label }) => label);
    const optionGroupNamesText = optionGroupNames.join(" / ");
    const purchaseControlCopy = {
      en: { quantity: "Choose quantity", remaining: "left", option: `Choose ${optionGroupNamesText.toLowerCase()}`, inStock: "In stock · dispatches in 1–2 business days" },
      ar: { quantity: "اختر الكمية", remaining: "متبقي", option: `اختر ${optionGroupNamesText}`, inStock: "متوفر · الشحن خلال يوم إلى يومي عمل" },
      fr: { quantity: "Choisir la quantité", remaining: "restants", option: `Choisir : ${optionGroupNamesText.toLowerCase()}`, inStock: "En stock · expédition sous 1 à 2 jours ouvrés" },
      es: { quantity: "Elige la cantidad", remaining: "disponibles", option: `Elige ${optionGroupNamesText.toLowerCase()}`, inStock: "Disponible · envío en 1–2 días laborables" },
      zh: { quantity: "选择数量", remaining: "件剩余", option: `选择${optionGroupNamesText}`, inStock: "有货 · 1–2 个工作日内发货" },
    }[language] || { quantity: "Choose quantity", remaining: "left", option: `Choose ${optionGroupNamesText.toLowerCase()}`, inStock: "In stock · dispatches in 1–2 business days" };
    const quantityLabel = quantityBlock.querySelector(":scope > span");
    quantityLabel.textContent = purchaseControlCopy.quantity;
    const quantityHeading = document.createElement("div");
    quantityHeading.className = "product-quantity-heading";
    const stockCountBadge = document.createElement("span");
    stockCountBadge.className = "product-stock-count";
    stockCountBadge.hidden = !hasInventoryCount;
    if (hasInventoryCount) {
      const count = document.createElement("strong");
      count.textContent = String(inventoryCount);
      const remaining = document.createElement("span");
      remaining.textContent = purchaseControlCopy.remaining;
      stockCountBadge.append(count, remaining);
    }
    quantityLabel.replaceWith(quantityHeading);
    quantityHeading.append(quantityLabel, stockCountBadge);
    if (optionConfig.groups.length) optionPickers.setAttribute("aria-label", purchaseControlCopy.option);
    if (product.stock && !currentOption.unavailable && inventoryCount !== 0) {
      stockStatus.lastChild.textContent = purchaseControlCopy.inStock;
    }
    if (product.stock && inventoryCount !== null && inventoryCount > 0 && inventoryCount <= 3) {
      const notice = document.createElement("p");
      notice.className = "product-low-stock-note";
      notice.innerHTML = `${icon("flame")}<span>${reviewUi.lowStock.replace("{count}", String(inventoryCount))}</span>`;
      stockStatus.after(notice);
    }
    const optionColumn = document.createElement("div");
    optionColumn.className = "product-buy-config";
    quantityBlock.before(optionColumn);
    optionColumn.append(quantityBlock);
    if (optionConfig.groups.length) optionColumn.append(optionPickers);

    const currencyEdit = document.createElement("button");
    currencyEdit.className = "currency-edit";
    const productSignals = {
      en: { sale: "Special price", new: "New arrival", popular: "Popular choice" },
      ar: { sale: "سعر خاص", new: "وصل حديثًا", popular: "اختيار شائع" },
      fr: { sale: "Prix spécial", new: "Nouveauté", popular: "Populaire" },
      es: { sale: "Precio especial", new: "Recién llegado", popular: "Muy popular" },
      zh: { sale: "特惠价", new: "新品上市", popular: "热门选择" },
    }[language] || { sale: "Special price", new: "New arrival", popular: "Popular choice" };
    if (product.badge && productSignals[product.badge]) {
      const signal = document.createElement("span");
      signal.className = `product-signal-pill${product.badge === "sale" ? " is-sale" : ""}`;
      signal.textContent = productSignals[product.badge];
      root.querySelector(".detail-reveal-1").prepend(signal);
    }
    currencyEdit.type = "button";
    currencyEdit.title = t.currencyLabel;
    currencyEdit.setAttribute("aria-label", t.currencyLabel);
    currencyEdit.innerHTML = icon("coins");
    const currencySelect = document.createElement("select");
    currencySelect.className = "currency-select";
    currencySelect.setAttribute("aria-label", t.currencyLabel);
    currencySelect.hidden = true;
    currencySelect.innerHTML =
      '<option value="USD">USD ($)</option><option value="SAR">SAR (ر.س)</option><option value="EUR">EUR (€)</option>';
    currencySelect.value = store.getCurrency();
    root
      .querySelector(".product-detail-price")
      .append(currencyEdit, currencySelect);
    const detailPriceBlock = root.querySelector(".detail-price-block");
    metaRow.after(detailPriceBlock);
    const deliveryDetails = root.querySelector(".detail-delivery");
    const defaultBenefits = [
      { icon: "truck", title: detail.arrival, description: detail.arrivalValue },
      { icon: "shield-check", title: t.warranty || "2-year warranty", description: detail.secure },
      { icon: "rotate-ccw", title: detail.returnsInfo, description: t.returns || detail.returnsInfo },
    ];
    const availableBenefitIcons = new Set(["truck", "shield-check", "rotate-ccw", "package-check", "badge-check", "headphones", "credit-card", "lock-keyhole", "circle-check", "wrench", "heart", "clock-3"]);
    const benefits = Array.isArray(product.product_benefits) && product.product_benefits.length === 3
      ? product.product_benefits.map((benefit, index) => ({
        icon: availableBenefitIcons.has(benefit.icon) ? benefit.icon : defaultBenefits[index].icon,
        title: benefit.title_translations?.[language] || benefit.title_translations?.en || defaultBenefits[index].title,
        description: benefit.description_translations?.[language] || benefit.description_translations?.en || defaultBenefits[index].description,
      }))
      : defaultBenefits;
    deliveryDetails.replaceChildren(...benefits.map((benefit) => {
      const card = document.createElement("span");
      card.innerHTML = `${icon(benefit.icon)}<span><strong>${escapeHtml(benefit.title)}</strong><small>${escapeHtml(benefit.description)}</small></span>`;
      return card;
    }));
    const galleryDeliveryDetails = deliveryDetails.cloneNode(true);
    galleryDeliveryDetails.classList.add("detail-delivery-gallery");
    root.querySelector(".product-detail-gallery").append(galleryDeliveryDetails);
    const ratingPanel = root.querySelector(".product-rating-panel");
    const galleryDeliveryLayout = window.matchMedia("(min-width: 1200px)");
    const placeRatingPanel = () => {
      const visibleBenefits = galleryDeliveryLayout.matches
        ? galleryDeliveryDetails
        : deliveryDetails;
      visibleBenefits.insertAdjacentElement("afterend", ratingPanel);
    };
    placeRatingPanel();
    galleryDeliveryLayout.addEventListener("change", placeRatingPanel);
    root.querySelector(".product-detail-lower:not(.product-detail-images-section)")?.remove();
    const finalPrice = product.price + currentOption.adjustment;
    root.querySelector(".product-detail-price > strong").textContent = money(finalPrice);
    const oldPrice = root.querySelector(".product-detail-price del");
    if (oldPrice) oldPrice.textContent = money(product.oldPrice + currentOption.adjustment);
    const currentDiscount = oldPrice
      ? Math.round(
          (1 - finalPrice / (product.oldPrice + currentOption.adjustment)) *
            100,
        )
      : 0;
    const discountBadge = root.querySelector(".detail-discount");
    if (discountBadge) discountBadge.textContent = `-${currentDiscount}%`;
    currencyEdit.addEventListener("click", () => {
      currencyEdit.hidden = true;
      currencySelect.hidden = false;
      currencySelect.focus();
    });
    currencySelect.addEventListener("change", () => {
      store.setCurrency(currencySelect.value);
      renderProduct();
    });
    optionPickers.addEventListener("click", (event) => {
      const optionButton = event.target.closest("[data-option-group][data-option-value]");
      if (!optionButton) return;
      const nextSelections = { ...currentOption.optionValues, [optionButton.dataset.optionGroup]: optionButton.dataset.optionValue };
      const matchingCombination = optionConfig.variants.find((variant) => {
        const values = optionValuesForVariant(variant);
        return values[optionButton.dataset.optionGroup] === optionButton.dataset.optionValue
          && optionConfig.groups.every(({ group }) => group === optionButton.dataset.optionGroup || !nextSelections[group] || values[group] === nextSelections[group]);
      }) || optionConfig.variants.find((variant) =>
        optionValuesForVariant(variant)[optionButton.dataset.optionGroup] === optionButton.dataset.optionValue,
      );
      if (matchingCombination) Object.assign(nextSelections, optionValuesForVariant(matchingCombination));
      store.setProductOptionSelections(product.id, nextSelections);
      renderProduct();
    });

    let featureList = root.querySelector(".product-feature-list");
    if (!featureList) {
      const featureHeading = document.createElement("h2");
      featureHeading.className = "product-feature-heading";
      featureHeading.textContent = t.features;
      featureList = document.createElement("ul");
      featureList.className = "product-feature-list";
      const productFeatures = product.features?.[language] || product.features?.en || [];
      featureList.innerHTML = productFeatures
        .map(
          (feature) =>
            `<li>${icon("circle-check")}<span>${escapeHtml(feature)}</span></li>`,
        )
        .join("");
      const productDescription = root.querySelector(".detail-description");
      productDescription.after(metaRow);
      metaRow.after(detailPriceBlock, featureHeading, featureList);
    }

    detailPriceBlock.after(root.querySelector(".product-purchase-row"));

    if (isPremiumProduct) {
      const shareCopy = {
        en: { label: "Share this product", copied: "Product link copied.", manual: "Copy this product link:", failed: "Couldn't share automatically. You can copy the link manually." },
        ar: { label: "مشاركة هذا المنتج", copied: "تم نسخ رابط المنتج.", manual: "انسخ رابط هذا المنتج:", failed: "تعذّرت المشاركة التلقائية. يمكنك نسخ الرابط يدويًا." },
        fr: { label: "Partager ce produit", copied: "Lien du produit copié.", manual: "Copiez le lien de ce produit :", failed: "Le partage automatique a échoué. Copiez le lien manuellement." },
        es: { label: "Compartir este producto", copied: "Enlace del producto copiado.", manual: "Copia el enlace de este producto:", failed: "No se pudo compartir automáticamente. Copia el enlace manualmente." },
        zh: { label: "分享此商品", copied: "商品链接已复制。", manual: "复制此商品链接：", failed: "无法自动分享，请手动复制链接。" },
      }[language] || { label: "Share this product", copied: "Product link copied.", manual: "Copy this product link:", failed: "Couldn't share automatically. You can copy the link manually." };
      const shareButton = document.createElement("button");
      shareButton.type = "button";
      shareButton.className = "product-share-button";
      shareButton.innerHTML = `${icon("share-2")}<span>${escapeHtml(shareCopy.label)}</span>`;
      const mobileShare = window.matchMedia("(max-width: 850px)");
      const placeShareButton = () => {
        const parent = root.querySelector(mobileShare.matches ? ".product-purchase-row" : ".product-detail-page");
        parent.append(shareButton);
      };
      mobileShare.addEventListener("change", placeShareButton);
      cleanupProductShare = () => mobileShare.removeEventListener("change", placeShareButton);
      placeShareButton();
      shareButton.addEventListener("click", async () => {
        const url = new URL("product.html", location.href);
        url.searchParams.set("id", product.id);
        shareButton.disabled = true;
        try {
          if (typeof navigator.share === "function") {
            await navigator.share({ title: product.name, url: url.href });
            store.trackEvent?.("product_share", { productSlug: product.id });
          } else if (navigator.clipboard?.writeText) {
            await navigator.clipboard.writeText(url.href);
            store.trackEvent?.("product_share", { productSlug: product.id });
            toast(shareCopy.copied);
          } else {
            window.prompt(shareCopy.manual, url.href);
            store.trackEvent?.("product_share", { productSlug: product.id });
          }
        } catch (error) {
          if (error.name !== "AbortError") {
            console.error("Could not share product link.", error);
            toast(shareCopy.failed);
            window.prompt(shareCopy.manual, url.href);
          }
        } finally {
          shareButton.disabled = false;
        }
      });
    }

    const detailsDisclosure = document.createElement("details");
    detailsDisclosure.className = "product-spec-disclosure";
    detailsDisclosure.innerHTML = `<summary>${icon("chevron-down")}<span>${detail.detailedSpecs}</span></summary><div class="product-spec-expanded"><h3>${detail.detailsTitle}</h3><p>${escapeHtml(product.description[language] || product.description.en || "")}</p><div class="product-spec-table">${specs}<div class="product-spec-row"><span>${t.category}</span><strong>${t.categoryNames[product.category]}</strong></div><div class="product-spec-row"><span>${language === "ar" ? "رقم المنتج" : "Product reference"}</span><strong>${product.id.toUpperCase()}</strong></div><div class="product-spec-row"><span>${t.warranty}</span><strong>${t.returns}</strong></div><div class="product-spec-row"><span>${optionGroupNamesText || (language === "ar" ? "الخيارات" : "Options")}</span><strong>${escapeHtml(currentOption.label)}</strong></div></div></div>`;
    featureList.after(detailsDisclosure);
    detailsDisclosure.querySelector(".product-spec-row:last-child").hidden =
      optionConfig.groups.length === 0;

    if (isPremiumProduct) {
      const productLayout = root.querySelector(".product-detail-page");
      const featureHeading = root.querySelector(".product-feature-heading");
      if (!productLayout || !featureHeading) {
        throw new Error("Unable to center premium product details.");
      }
      const centeredDetails = document.createElement("section");
      centeredDetails.className = "product-design-centered-details";
      centeredDetails.id = "product-design-centered-details";
      centeredDetails.setAttribute("aria-labelledby", "product-design-highlights");
      featureHeading.id = "product-design-highlights";
      centeredDetails.append(featureHeading, featureList);
      const specifications = document.createElement("section");
      specifications.className = "product-design-centered-details product-design-specifications";
      specifications.id = "product-design-specifications";
      specifications.setAttribute("aria-labelledby", "product-design-specifications-heading");
      const expandedSpecifications = detailsDisclosure.querySelector(".product-spec-expanded");
      expandedSpecifications.querySelector("h3").id = "product-design-specifications-heading";
      specifications.append(expandedSpecifications);
      detailsDisclosure.remove();
      productLayout.append(centeredDetails, specifications);
    }

    const mainImage = root.querySelector("[data-detail-image]");
    const lightbox = root.querySelector("[data-product-lightbox]");
    const lightboxImage = lightbox.querySelector("img");
    const imageStage = root.querySelector(".product-detail-image");
    const zoomPane = document.createElement("div");
    zoomPane.className = "product-image-zoom-pane";
    zoomPane.setAttribute("aria-hidden", "true");
    const zoomPaneImage = document.createElement("img");
    zoomPaneImage.alt = "";
    zoomPaneImage.draggable = false;
    zoomPane.append(zoomPaneImage);
    imageStage.append(zoomPane);
    zoomPaneImage.src = mainImage.currentSrc || mainImage.src;
    const galleryThumbTrack = root.querySelector(".product-gallery-thumbs");
    const galleryThumbCarousel = document.createElement("div");
    galleryThumbCarousel.className = "product-gallery-thumb-carousel";
    const makeGalleryThumbArrow = (step) => {
      const button = document.createElement("button");
      const isRtl = language === "ar";
      const isPrevious = step < 0;
      button.type = "button";
      button.className = `product-gallery-thumb-arrow is-${isPrevious ? "previous" : "next"}`;
      button.setAttribute("aria-label", isPrevious ? detail.previousImage : detail.nextImage);
      button.title = isPrevious ? detail.previousImage : detail.nextImage;
      button.innerHTML = icon(isPrevious === isRtl ? "chevron-right" : "chevron-left");
      button.hidden = true;
      button.addEventListener("click", () => {
        const rtl = getComputedStyle(galleryThumbTrack).direction === "rtl";
        const direction = step * (rtl ? -1 : 1);
        const gap = parseFloat(getComputedStyle(galleryThumbTrack).columnGap) || 0;
        const thumbWidth = galleryThumbTrack.firstElementChild?.getBoundingClientRect().width || 0;
        galleryThumbTrack.scrollBy({
          left: direction * (thumbWidth + gap),
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
        });
      });
      return button;
    };
    const previousGalleryThumbs = makeGalleryThumbArrow(-1);
    const nextGalleryThumbs = makeGalleryThumbArrow(1);
    galleryThumbTrack.before(galleryThumbCarousel);
    galleryThumbCarousel.append(previousGalleryThumbs, galleryThumbTrack, nextGalleryThumbs);
    const galleryButtons = [...root.querySelectorAll("[data-gallery-image]")];
    let galleryIndex = 0;
    const updateGalleryThumbControls = () => {
      const hasOverflow = galleryThumbTrack.scrollWidth > galleryThumbTrack.clientWidth + 3;
      galleryThumbCarousel.classList.toggle("has-overflow", hasOverflow);
      previousGalleryThumbs.hidden = !hasOverflow;
      nextGalleryThumbs.hidden = !hasOverflow;
      if (!hasOverflow) return;
      const rtl = getComputedStyle(galleryThumbTrack).direction === "rtl";
      const trackRect = galleryThumbTrack.getBoundingClientRect();
      const firstRect = galleryThumbTrack.firstElementChild.getBoundingClientRect();
      const lastRect = galleryThumbTrack.lastElementChild.getBoundingClientRect();
      previousGalleryThumbs.disabled = rtl
        ? Math.abs(trackRect.right - firstRect.right) < 2
        : Math.abs(firstRect.left - trackRect.left) < 2;
      nextGalleryThumbs.disabled = rtl
        ? Math.abs(lastRect.left - trackRect.left) < 2
        : Math.abs(trackRect.right - lastRect.right) < 2;
    };
    galleryThumbTrack.addEventListener("scroll", updateGalleryThumbControls, { passive: true });
    window.addEventListener("resize", updateGalleryThumbControls);
    const showGalleryImage = (nextIndex) => {
      galleryIndex = (nextIndex + gallery.length) % gallery.length;
      const selectedImage = gallery[galleryIndex];
      mainImage.classList.add("is-changing");
      window.setTimeout(() => {
        mainImage.src = selectedImage.image;
        mainImage.alt = selectedImage.name;
        mainImage.style.objectPosition = selectedImage.position || "center";
        zoomPaneImage.src = selectedImage.image;
        root.querySelector(".detail-image-label").textContent =
          selectedImage.name;
        lightboxImage.src = selectedImage.image;
        lightboxImage.alt = selectedImage.name;
        lightboxImage.style.objectPosition = selectedImage.position || "center";
        mainImage.classList.remove("is-changing");
      }, 120);
      galleryButtons.forEach((button, index) => {
        button.classList.toggle("is-active", index === galleryIndex);
        button.setAttribute("aria-pressed", String(index === galleryIndex));
      });
      galleryButtons[galleryIndex].scrollIntoView({
        block: "nearest",
        inline: "nearest",
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      });
    };
    const addGalleryArrow = (container, step, className) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = className;
      button.setAttribute(
        "aria-label",
        step < 0 ? detail.previousImage : detail.nextImage,
      );
      button.innerHTML = icon(step < 0 ? "chevron-left" : "chevron-right");
      container.append(button);
      button.addEventListener("click", () =>
        showGalleryImage(galleryIndex + step),
      );
    };
    if (gallery.length > 1) {
      addGalleryArrow(
        root.querySelector(".product-detail-image"),
        -1,
        "gallery-arrow is-previous",
      );
      addGalleryArrow(
        root.querySelector(".product-detail-image"),
        1,
        "gallery-arrow is-next",
      );
      addGalleryArrow(lightbox, -1, "lightbox-arrow is-previous");
      addGalleryArrow(lightbox, 1, "lightbox-arrow is-next");
    }
    galleryButtons.forEach((button, index) =>
      button.addEventListener("click", () => {
        const selectedImage = gallery[index];
        mainImage.style.objectPosition = selectedImage.position || "center";
        lightboxImage.style.objectPosition = selectedImage.position || "center";
        showGalleryImage(index);
      }),
    );
    updateGalleryThumbControls();
    mainImage.addEventListener("click", () => {
      if (mainImage.dataset.suppressClick === "true") {
        mainImage.dataset.suppressClick = "false";
        return;
      }
      lightbox.showModal();
    });
    {
      const zoomFactor = 2.25;
      let lastZoomPointer = null;
      const zoomViewport = window.matchMedia("(min-width: 800px)");
      const resetZoomPane = () => {
        lastZoomPointer = null;
        imageStage.classList.remove("is-zoom-active");
        imageStage.parentElement.classList.remove("is-zoom-active");
      };
      const zoomPaneGap = isPremiumProduct ? 80 : 44;
      const positionFactor = (value, axis) => {
        const token = value.split(" ")[axis] || "50%";
        if (token === "left" || token === "top") return 0;
        if (token === "right" || token === "bottom") return 1;
        if (token === "center") return 0.5;
        return Number.parseFloat(token) / 100 || 0.5;
      };
      const updateZoomPane = (point) => {
        lastZoomPointer = point;
        if (!mainImage.naturalWidth || !mainImage.naturalHeight) return;
        const stageBounds = imageStage.getBoundingClientRect();
        const directionIsRtl = getComputedStyle(imageStage).direction === "rtl";
        const availableWidth = directionIsRtl
          ? stageBounds.left - 24
          : window.innerWidth - stageBounds.right - 24;
        const paneWidth = Math.min(stageBounds.width, availableWidth - zoomPaneGap);
        if (paneWidth < 220) {
          imageStage.classList.remove("is-zoom-active");
          imageStage.parentElement.classList.remove("is-zoom-active");
          return;
        }
        zoomPane.style.width = `${paneWidth}px`;
        const paneBounds = zoomPane.getBoundingClientRect();
        if (!paneBounds.width || !paneBounds.height) return;
        const imageScale = Math.max(
          stageBounds.width / mainImage.naturalWidth,
          stageBounds.height / mainImage.naturalHeight,
        );
        const renderedWidth = mainImage.naturalWidth * imageScale;
        const renderedHeight = mainImage.naturalHeight * imageScale;
        const objectPosition = getComputedStyle(mainImage).objectPosition;
        const cropLeft = (renderedWidth - stageBounds.width) * positionFactor(objectPosition, 0);
        const cropTop = (renderedHeight - stageBounds.height) * positionFactor(objectPosition, 1);
        const pointerX = Math.max(0, Math.min(stageBounds.width, point.clientX - stageBounds.left));
        const pointerY = Math.max(0, Math.min(stageBounds.height, point.clientY - stageBounds.top));
        zoomPaneImage.style.width = `${renderedWidth * zoomFactor}px`;
        zoomPaneImage.style.height = `${renderedHeight * zoomFactor}px`;
        zoomPaneImage.style.left = `${paneBounds.width / 2 - (pointerX + cropLeft) * zoomFactor}px`;
        zoomPaneImage.style.top = `${paneBounds.height / 2 - (pointerY + cropTop) * zoomFactor}px`;
      };
      zoomPaneImage.addEventListener("load", () => {
        if (lastZoomPointer) updateZoomPane(lastZoomPointer);
      });
      imageStage.addEventListener("pointermove", (event) => {
        if (event.pointerType !== "mouse" || !zoomViewport.matches) {
          resetZoomPane();
          return;
        }
        imageStage.classList.add("is-zoom-active");
        imageStage.parentElement.classList.add("is-zoom-active");
        updateZoomPane(event);
      });
      imageStage.addEventListener("pointerdown", (event) => {
        if (event.pointerType !== "mouse") resetZoomPane();
      });
      imageStage.addEventListener("pointerleave", resetZoomPane);
      imageStage.addEventListener("pointercancel", resetZoomPane);
    }
    const enableSwipe = (element) => {
      let startX = null;
      element.addEventListener("pointerdown", (event) => {
        startX = event.clientX;
      });
      element.addEventListener("pointerup", (event) => {
        if (startX === null) return;
        const distance = event.clientX - startX;
        startX = null;
        if (Math.abs(distance) < 45) return;
        showGalleryImage(galleryIndex + (distance < 0 ? 1 : -1));
        if (element === mainImage) {
          mainImage.dataset.suppressClick = "true";
          window.setTimeout(() => {
            mainImage.dataset.suppressClick = "false";
          }, 300);
        }
      });
    };
    enableSwipe(mainImage);
    enableSwipe(lightboxImage);
    lightbox.addEventListener("keydown", (event) => {
      if (event.key === "ArrowRight") showGalleryImage(galleryIndex + 1);
      if (event.key === "ArrowLeft") showGalleryImage(galleryIndex - 1);
    });
    if (!isPremiumProduct) {
      root.querySelector("[data-gallery-zoom]").addEventListener("click", () => {
        lightbox.querySelector("img").src = root.querySelector(
          "[data-detail-image]",
        ).src;
        lightbox.showModal();
      });
    } else {
      mainImage.setAttribute("role", "button");
      mainImage.tabIndex = 0;
      mainImage.setAttribute(
        "aria-label",
        `${detail.zoom}: ${mainImage.alt}`,
      );
      mainImage.addEventListener("keydown", (event) => {
        if (event.key !== "Enter" && event.key !== " ") return;
        event.preventDefault();
        mainImage.click();
      });
    }
    root
      .querySelector("[data-close-lightbox]")
      .addEventListener("click", () => lightbox.close());
    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) lightbox.close();
    });
    root.querySelector("[data-detail-quantity-value]").textContent =
      productQuantity;
    root.querySelector(".product-detail-rating").innerHTML =
      `${icon("star")} ${reviewScore.toFixed(1)}`;
    root.querySelector(".detail-rating-link > span:nth-child(2)").textContent =
      `${reviewTotal} ${t.rating}`;
    root.querySelector(".rating-panel-score > strong").textContent =
      reviewScore.toFixed(1);
    window.lucide?.createIcons();
    root.querySelector("#product-reviews .commerce-eyebrow").textContent =
      `${reviewTotal} ${t.rating}`;
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    root
      .querySelectorAll(".detail-scroll-reveal")
      .forEach((element) => revealObserver.observe(element));
    setupProductSideMenu(document.querySelector(".commerce-menu--product-page"));
  }

  function setupProductSideMenu(button) {
    store.setupProductSideMenu(button);
  }

  function renderWishlist() {
    const saved = store.wishlist().map(productById).filter(Boolean);
    root.innerHTML = `<div class="commerce-heading"><div><span class="commerce-eyebrow">${t.eyebrow}</span><h1>${t.wishlist}</h1><p>${saved.length} ${t.savedCount}</p></div><a class="commerce-button-secondary" href="/products.html">${t.browse}</a></div>${saved.length ? `<section class="commerce-product-grid">${saved.map(productCard).join("")}</section>` : `<section class="commerce-empty">${icon("heart")}<h2>${t.emptyWishTitle}</h2><p>${t.emptyWish}</p><a class="commerce-button" href="/products.html">${t.browse}</a></section>`}`;
  }

  function lineItems() {
    return Object.entries(store.cart())
      .map(([lineKey, quantity]) => {
        const product = productById(store.cartProductId(lineKey));
        const option = product ? selectedOption(product, store.cartVariantKey(lineKey)) : null;
        return {
          lineKey,
          product,
          quantity: Number(quantity) || 0,
          option,
          unitPrice: product ? product.price + (option?.adjustment || 0) : 0,
        };
      })
      .filter((line) => line.product && line.quantity > 0);
  }

  function totals(lines = lineItems()) {
    const subtotal = lines.reduce(
      (sum, line) => sum + line.unitPrice * line.quantity,
      0,
    );
    const settings = window.RUQO_STORE_SETTINGS || {};
    const threshold = Number.isFinite(Number(settings.free_shipping_threshold))
      ? Number(settings.free_shipping_threshold)
      : 299;
    const deliveryFee = Number.isFinite(Number(settings.standard_shipping_fee))
      ? Number(settings.standard_shipping_fee)
      : 25;
    const shipping = subtotal === 0 || subtotal >= threshold ? 0 : deliveryFee;
    return { subtotal, shipping, total: subtotal + shipping };
  }

  function shippingNote() {
    const settings = window.RUQO_STORE_SETTINGS || {};
    const threshold = Number.isFinite(Number(settings.free_shipping_threshold))
      ? Number(settings.free_shipping_threshold)
      : 299;
    const deliveryFee = Number.isFinite(Number(settings.standard_shipping_fee))
      ? Number(settings.standard_shipping_fee)
      : 25;
    const freeAt = money(threshold);
    const fee = money(deliveryFee);
    return {
      en: `Delivery is free on orders over ${freeAt}; a ${fee} fee applies otherwise. Taxes are included.`,
      ar: `التوصيل مجاني للطلبات فوق ${freeAt}، وتُضاف رسوم ${fee} للطلبات الأقل. الضرائب مشمولة.`,
      fr: `Livraison offerte dès ${freeAt}; ${fee} de frais s'appliquent sinon. Taxes incluses.`,
      es: `Envío gratis a partir de ${freeAt}; se aplican ${fee} de envío en pedidos inferiores. Impuestos incluidos.`,
      zh: `订单满 ${freeAt} 免运费；未达门槛收取 ${fee} 配送费。含税。`,
    }[language] || `Delivery is free on orders over ${freeAt}; a ${fee} fee applies otherwise. Taxes are included.`;
  }

  function summaryMarkup(lines, includeButton = true) {
    const total = totals(lines);
    return `<aside class="summary-panel"><h2>${t.orderSummary}</h2><div class="summary-row"><span>${t.subtotal}</span><strong>${money(total.subtotal)}</strong></div><div class="summary-row"><span>${t.shippingCost}</span><strong>${total.shipping ? money(total.shipping) : t.free}</strong></div><div class="summary-row total"><span>${t.total}</span><strong>${money(total.total)}</strong></div>${includeButton ? `<a class="commerce-button" href="/checkout.html">${t.checkout}</a>` : ""}<p class="summary-note">${shippingNote()}</p></aside>`;
  }

  function renderCart() {
    const lines = lineItems();
    if (!lines.length) {
      root.innerHTML = `<div class="commerce-heading"><div><span class="commerce-eyebrow">${t.eyebrow}</span><h1>${t.bag}</h1></div></div><section class="commerce-empty">${icon("shopping-bag")}<h2>${t.emptyCartTitle}</h2><p>${t.emptyCart}</p><a class="commerce-button" href="/products.html">${t.continue}</a></section>`;
      return;
    }
    const lineMarkup = lines
      .map(
        ({ lineKey, product, quantity, option, unitPrice }) =>
          `<article class="cart-line" data-cart-line="${escapeHtml(lineKey)}"><a href="${productUrl(product.id)}"><img src="${product.image}" alt="${escapeHtml(product.name)}" loading="lazy" /></a><div><span class="commerce-product-brand">${escapeHtml(product.brand)}</span><h2><a href="${productUrl(product.id)}">${escapeHtml(product.name)}</a></h2><p>${money(unitPrice)} · ${escapeHtml(option.label)} ${product.stock ? "" : `· ${t.lowStock}`}</p><div class="quantity-control" aria-label="${t.qty}"><button type="button" data-quantity="-1" data-id="${escapeHtml(lineKey)}" aria-label="Decrease quantity">−</button><output>${quantity}</output><button type="button" data-quantity="1" data-id="${escapeHtml(lineKey)}" aria-label="Increase quantity">+</button></div></div><div class="cart-line-end"><strong class="commerce-price">${money(unitPrice * quantity)}</strong><button class="commerce-danger" type="button" data-remove-cart="${escapeHtml(lineKey)}">${icon("trash-2")}<span>${t.remove}</span></button></div></article>`,
      )
      .join("");
    root.innerHTML = `<div class="commerce-heading"><div><span class="commerce-eyebrow">${t.eyebrow}</span><h1>${t.bag}</h1><p>${t.bagIntro}</p></div><a class="commerce-button-secondary" href="/products.html">${t.continue}</a></div><div class="cart-layout"><section class="cart-lines">${lineMarkup}</section>${summaryMarkup(lines)}</div>`;
  }

  const splitPhoneParts = (rawPhone, defaultCode = "01") => {
    const raw = String(rawPhone || "").trim();
    if (!raw) return { code: defaultCode, number: "" };
    const match = raw.match(/^\+\s*(\d{1,4})\s*(.*)$/);
    if (match) return { code: match[1], number: match[2].trim() };
    return { code: defaultCode, number: raw };
  };

  const combinePhoneParts = (rawCode, rawNumber) => {
    const code = String(rawCode || "").replace(/\D/g, "").slice(0, 4);
    const number = String(rawNumber || "").trim();
    if (!number) return "";
    if (number.startsWith("+")) return number;
    return code ? `+${code} ${number}` : number;
  };

  const renderPhoneInputGroup = ({ rawPhone = "", required = false, placeholder = "5xxxxxxxx" } = {}) => {
    const parts = splitPhoneParts(rawPhone, "01");
    const codeLabel = language === "ar" ? "مفتاح الدولة" : "Country code";
    return `<div class="commerce-phone-group" dir="ltr"><span class="commerce-phone-code"><span class="commerce-phone-plus" aria-hidden="true">+</span><input name="phone_code" type="tel" inputmode="numeric" autocomplete="tel-country-code" maxlength="4" pattern="[0-9]{1,4}" aria-label="${codeLabel}" placeholder="01" value="${escapeHtml(parts.code)}" ${required ? "required" : ""} /></span><input name="phone" type="tel" autocomplete="tel-national" inputmode="tel" ${required ? "required" : ""} placeholder="${escapeHtml(placeholder)}" value="${escapeHtml(parts.number)}" /></div>`;
  };

  function renderCheckout() {
    const lines = lineItems();
    if (!lines.length) {
      root.innerHTML = `<section class="commerce-empty">${icon("shopping-bag")}<h2>${t.emptyCartTitle}</h2><p>${t.emptyCart}</p><a class="commerce-button" href="/products.html">${t.browse}</a></section>`;
      return;
    }
    const profile = store.getProfile();
    const orderTotal = totals(lines);
    const checkoutCopy = {
      en: { coupon: "Discount code", apply: "Apply code", discount: "Promotion", applied: "Code applied. Discount will be verified at checkout.", invalid: "This code is invalid, expired, or does not meet the minimum order.", applyFirst: "Apply this code before placing the order." },
      ar: { coupon: "رمز الخصم", apply: "تطبيق الرمز", discount: "الخصم", applied: "تم تطبيق الرمز مبدئياً، وسيُتحقق منه عند تأكيد الطلب.", invalid: "الرمز غير صالح أو منتهي أو لا يحقق الحد الأدنى للطلب.", applyFirst: "طبّق الرمز قبل تأكيد الطلب." },
      fr: { coupon: "Code de réduction", apply: "Appliquer", discount: "Promotion", applied: "Code ajouté. La remise sera vérifiée à la validation.", invalid: "Code invalide, expiré ou minimum de commande non atteint.", applyFirst: "Appliquez ce code avant de commander." },
      es: { coupon: "Código de descuento", apply: "Aplicar código", discount: "Promoción", applied: "Código aplicado. El descuento se verificará al confirmar.", invalid: "Código inválido, caducado o pedido mínimo no alcanzado.", applyFirst: "Aplica el código antes de confirmar el pedido." },
      zh: { coupon: "优惠码", apply: "应用优惠码", discount: "优惠", applied: "已应用代码，结账时将再次验证折扣。", invalid: "优惠码无效、已过期或未达到最低订单金额。", applyFirst: "请先应用优惠码再提交订单。" },
    }[language] || { coupon: "Discount code", apply: "Apply code", discount: "Promotion", applied: "Code applied. Discount will be verified at checkout.", invalid: "This code is invalid, expired, or does not meet the minimum order.", applyFirst: "Apply this code before placing the order." };
    const paymentPerks = {
      en: { cards: "Mada / Visa / Mastercard", cash: "Cash", fees: "No additional fees" },
      ar: { cards: "مدى / فيزا / ماستركارد", cash: "نقدًا", fees: "بدون أي رسوم إضافية" },
      fr: { cards: "Mada / Visa / Mastercard", cash: "Espèces", fees: "Aucun frais supplémentaire" },
      es: { cards: "Mada / Visa / Mastercard", cash: "Efectivo", fees: "Sin cargos adicionales" },
      zh: { cards: "Mada / Visa / Mastercard", cash: "现金", fees: "不收取额外费用" },
    }[language] || { cards: "Mada / Visa / Mastercard", cash: "Cash", fees: "No additional fees" };
    const couponDiscount = checkoutPromotion
      ? checkoutPromotion.discount_type === "percentage"
        ? Math.round(orderTotal.subtotal * Number(checkoutPromotion.discount_value)) / 100
        : Math.min(orderTotal.subtotal, Number(checkoutPromotion.discount_value))
      : 0;
    const displayedTotal = orderTotal.total - couponDiscount;

    const miniLinesMarkup = lines
      .map(
        ({ product, quantity, option, unitPrice }) =>
          `<div class="checkout-mini-line">
            <div class="mini-line-thumb"><img src="${product.image}" alt="${escapeHtml(product.name)}" loading="lazy" /></div>
            <div class="mini-line-details">
              <strong>${escapeHtml(product.name)}</strong>
              <small>${escapeHtml(option.label)} · ×${quantity}</small>
            </div>
            <span class="mini-line-price">${money(unitPrice * quantity)}</span>
          </div>`
      )
      .join("");

    root.innerHTML = `
      <div class="checkout-luxury-header">
        <div class="checkout-header-copy">
          <span class="commerce-eyebrow">${t.eyebrow}</span>
          <h1>${t.checkoutTitle}</h1>
          <p>${t.checkoutIntro}</p>
        </div>
        <div class="checkout-assurance-badges">
          <div class="assurance-pill"><i data-lucide="shield-check" aria-hidden="true"></i><span>${t.checkoutTrust1 || "256-Bit Encrypted Checkout"}</span></div>
          <div class="assurance-pill"><i data-lucide="award" aria-hidden="true"></i><span>${t.checkoutTrust2 || "Official 2-Year Warranty"}</span></div>
          <div class="assurance-pill"><i data-lucide="rotate-ccw" aria-hidden="true"></i><span>${t.checkoutTrust3 || "7-Day Hassle-Free Returns"}</span></div>
        </div>
      </div>

      <form class="checkout-layout luxury-checkout-grid" data-checkout-form>
        <div class="checkout-sections">
          <!-- Step 1: Destination -->
          <section class="commerce-panel checkout-step-panel">
            <div class="panel-step-header">
              <span class="step-number">01</span>
              <div>
                <h2>${t.checkoutStep1 || t.contact}</h2>
                <small class="step-sub">${language === "ar" ? "بيانات المستلم وعنوان التوصيل المباشر" : "Recipient information and direct delivery address"}</small>
              </div>
            </div>

            <div class="commerce-form-grid">
              <label class="commerce-field">
                <span class="field-label-wrap">
                  <i data-lucide="user" aria-hidden="true"></i>
                  <span>${t.fullName}</span>
                </span>
                <input name="name" autocomplete="name" required placeholder="${language === "ar" ? "مثال: عبد العزيز الأحمد" : "e.g. John Doe"}" value="${escapeHtml(profile.name)}" />
              </label>

              <label class="commerce-field">
                <span class="field-label-wrap">
                  <i data-lucide="mail" aria-hidden="true"></i>
                  <span>${t.email}</span>
                </span>
                <input name="email" type="email" autocomplete="email" required placeholder="name@example.com" value="${escapeHtml(profile.email)}" />
              </label>

              <label class="commerce-field">
                <span class="field-label-wrap">
                  <i data-lucide="phone" aria-hidden="true"></i>
                  <span>${t.phone}</span>
                </span>
                ${renderPhoneInputGroup({ rawPhone: profile.phone, required: true, placeholder: "5xxxxxxxx" })}
              </label>

              <label class="commerce-field">
                <span class="field-label-wrap">
                  <i data-lucide="map-pin" aria-hidden="true"></i>
                  <span>${t.city}</span>
                </span>
                <input name="city" autocomplete="address-level2" required placeholder="${language === "ar" ? "أدخل مدينتك" : "Enter your city"}" value="${escapeHtml(profile.city || "")}" />
              </label>

              <label class="commerce-field is-wide">
                <span class="field-label-wrap">
                  <i data-lucide="home" aria-hidden="true"></i>
                  <span>${t.address}</span>
                </span>
                <input name="address" autocomplete="street-address" required placeholder="${language === "ar" ? "اسم الحي، الشارع، رقم المبنى" : "Street, building number, district"}" />
              </label>

              <label class="commerce-field">
                <span class="field-label-wrap">
                  <i data-lucide="hash" aria-hidden="true"></i>
                  <span>${t.postal}</span>
                </span>
                <input name="postal" autocomplete="postal-code" inputmode="numeric" required placeholder="12345" />
              </label>

              <label class="commerce-field is-wide">
                <span class="field-label-wrap">
                  <i data-lucide="message-square" aria-hidden="true"></i>
                  <span>${t.notes}</span>
                </span>
                <textarea name="notes" rows="2" placeholder="${language === "ar" ? "أي تعليمات خاصة بالسائق أو موعد التوصيل المفضل..." : "Delivery notes, gate code, or specific timing instructions..."}"></textarea>
              </label>
            </div>
          </section>

          <!-- Step 2: Payment & Security -->
          <section class="commerce-panel checkout-step-panel">
            <div class="panel-step-header">
              <span class="step-number">02</span>
              <div>
                <h2>${t.checkoutStep2 || t.payment}</h2>
                <small class="step-sub">${language === "ar" ? "طريقة دفع معتمدة ومريحة عند وصول طلبك" : "Guaranteed safe payment upon delivery"}</small>
              </div>
            </div>

            <div class="payment-options">
              <label class="payment-option is-active-option">
                <input type="radio" name="payment" value="cod" checked />
                <div class="payment-option-card">
                  <div class="payment-header-row">
                    <span class="payment-icon-badge"><i data-lucide="banknote" aria-hidden="true"></i></span>
                    <div class="payment-title-wrap">
                      <strong>${t.codBadge || t.cod}</strong>
                      <small>${t.codNote}</small>
                    </div>
                    <span class="payment-check-circle"><i data-lucide="check" aria-hidden="true"></i></span>
                  </div>
                  <div class="payment-perks">
                    <span><i data-lucide="credit-card" aria-hidden="true"></i> ${paymentPerks.cards}</span>
                    <span><i data-lucide="coins" aria-hidden="true"></i> ${paymentPerks.cash}</span>
                    <span><i data-lucide="shield" aria-hidden="true"></i> ${paymentPerks.fees}</span>
                  </div>
                </div>
              </label>
            </div>

            <div class="checkout-security-notice">
              <i data-lucide="lock" aria-hidden="true"></i>
              <p>${t.codNotice || t.noPayment}</p>
            </div>
          </section>

          <div class="form-feedback" data-checkout-feedback aria-live="polite"></div>

          <button class="commerce-button checkout-submit-btn" type="submit">
            <span>${t.confirmOrder}</span>
            <i data-lucide="arrow-right" class="submit-arrow-icon" aria-hidden="true"></i>
          </button>
        </div>

        <!-- Sticky Luxury Summary Card -->
        <aside class="summary-panel luxury-summary-panel">
          <div class="summary-header">
            <h2>${t.orderSummary}</h2>
            <span class="summary-badge">${lines.length} ${lines.length === 1 ? t.item : t.items}</span>
          </div>

          <div class="checkout-items-preview">
            <span class="preview-title">${t.checkoutReviewTitle || "Bag overview"}</span>
            <div class="mini-lines-container">
              ${miniLinesMarkup}
            </div>
          </div>

          <div class="summary-breakdown">
            <div class="summary-row">
              <span>${t.subtotal}</span>
              <strong>${money(orderTotal.subtotal)}</strong>
            </div>
            <div class="summary-row">
              <span>${t.shippingCost}</span>
              <strong class="${orderTotal.shipping ? "" : "text-free"}">${orderTotal.shipping ? money(orderTotal.shipping) : t.free}</strong>
            </div>
            ${couponDiscount > 0 ? `<div class="summary-row checkout-discount-row" data-coupon-summary><span>${checkoutCopy.discount} · ${escapeHtml(checkoutPromotion.coupon_code)}</span><strong>−${money(couponDiscount)}</strong></div>` : ""}
            <div class="summary-row total luxury-total">
              <div>
                <span>${t.total}</span>
                <small class="tax-included-tag">${language === "ar" ? "شامل ضريبة القيمة المضافة" : "VAT included"}</small>
              </div>
              <strong class="total-amount">${money(displayedTotal)}</strong>
            </div>
            <div class="checkout-coupon-entry">
              <span class="checkout-coupon-label">
                <i data-lucide="ticket-percent" aria-hidden="true"></i>
                <span>${checkoutCopy.coupon}</span>
              </span>
              <input class="checkout-coupon-input" name="coupon_code" aria-label="${checkoutCopy.coupon}" maxlength="60" autocomplete="off" value="${escapeHtml(checkoutCouponCode)}" />
              <button class="commerce-button-secondary" type="button" data-apply-coupon>${checkoutCopy.apply}</button>
              <p class="form-feedback${checkoutCouponMessageIsError ? " is-error" : ""}" data-coupon-feedback aria-live="polite">${escapeHtml(checkoutCouponMessage)}</p>
            </div>
          </div>

          <div class="checkout-security-guarantee">
            <div class="guarantee-item">
              <i data-lucide="truck" aria-hidden="true"></i>
              <div>
                <strong>${language === "ar" ? "شحن سريع وآمن" : "Insured Express Delivery"}</strong>
                <small>${language === "ar" ? "خلال 1–2 يوم عمل" : "1–2 business days"}</small>
              </div>
            </div>
            <div class="guarantee-item">
              <i data-lucide="check-check" aria-hidden="true"></i>
              <div>
                <strong>${language === "ar" ? "أجهزة أصلية 100%" : "100% Authentic Guarantee"}</strong>
                <small>${language === "ar" ? "معتمدة من الوكلاء الرسميين" : "From authorized regional distributors"}</small>
              </div>
            </div>
          </div>
          <p class="summary-note">${shippingNote()}</p>
        </aside>
      </form>
    `;
    const updateCouponSummary = () => {
      const currentTotal = totals();
      const discount = checkoutPromotion
        ? checkoutPromotion.discount_type === "percentage"
          ? Math.round(currentTotal.subtotal * Number(checkoutPromotion.discount_value)) / 100
          : Math.min(currentTotal.subtotal, Number(checkoutPromotion.discount_value))
        : 0;
      const summary = root.querySelector(".summary-breakdown");
      summary.querySelector("[data-coupon-summary]")?.remove();
      if (discount > 0) {
        const row = document.createElement("div");
        row.className = "summary-row checkout-discount-row";
        row.dataset.couponSummary = "";
        const label = document.createElement("span");
        label.textContent = `${checkoutCopy.discount} · ${checkoutPromotion.coupon_code}`;
        const amount = document.createElement("strong");
        amount.textContent = `−${money(discount)}`;
        row.append(label, amount);
        summary.querySelector(".luxury-total").before(row);
      }
      summary.querySelector(".total-amount").textContent = money(currentTotal.total - discount);
    };
    const couponInput = root.querySelector('[name="coupon_code"]');
    const couponFeedback = root.querySelector("[data-coupon-feedback]");
    couponInput.addEventListener("input", () => {
      if (couponInput.value.trim().toUpperCase() === checkoutCouponCode) return;
      checkoutPromotion = null;
      checkoutCouponMessage = "";
      checkoutCouponMessageIsError = false;
      couponFeedback.textContent = "";
      couponFeedback.classList.remove("is-error");
      updateCouponSummary();
    });
    root.querySelector("[data-apply-coupon]").addEventListener("click", async (event) => {
      const button = event.currentTarget;
      const code = root.querySelector('[name="coupon_code"]').value.trim().toUpperCase();
      checkoutCouponCode = code;
      checkoutPromotion = null;
      checkoutCouponMessage = "";
      checkoutCouponMessageIsError = false;
      if (!code) {
        checkoutCouponMessage = checkoutCopy.invalid;
        checkoutCouponMessageIsError = true;
        couponFeedback.textContent = checkoutCouponMessage;
        couponFeedback.classList.add("is-error");
        updateCouponSummary();
        return;
      }
      button.disabled = true;
      try {
        const { data, error } = await window.RUQO_SUPABASE
          .from("promotions")
          .select("coupon_code, discount_type, discount_value, minimum_order")
          .eq("coupon_code", code)
          .eq("is_active", true)
          .maybeSingle();
        if (error) throw error;
        if (!data || orderTotal.subtotal < Number(data.minimum_order || 0)) {
          checkoutCouponMessage = checkoutCopy.invalid;
          checkoutCouponMessageIsError = true;
        } else {
          checkoutPromotion = data;
          checkoutCouponMessage = checkoutCopy.applied;
        }
      } catch {
        checkoutCouponMessage = t.checkoutUnavailable;
        checkoutCouponMessageIsError = true;
      }
      button.disabled = false;
      couponFeedback.textContent = checkoutCouponMessage;
      couponFeedback.classList.toggle("is-error", checkoutCouponMessageIsError);
      updateCouponSummary();
    });
    window.lucide?.createIcons();
  }

  function renderOrderSuccess({ order, lines, values, formattedDate }) {
    window.scrollTo({ top: 0, behavior: "smooth" });
    const orderTotal = totals(lines);

    const itemsRows = lines
      .map(
        ({ product, quantity, option, unitPrice }) => `
        <article class="success-item-row">
          <div class="success-item-thumb">
            <img src="${product.image}" alt="${escapeHtml(product.name)}" loading="lazy" />
          </div>
          <div class="success-item-info">
            <span class="success-item-brand">${escapeHtml(product.brand)}</span>
            <h4 class="success-item-name">${escapeHtml(product.name)}</h4>
            <div class="success-item-tags">
              <span class="item-tag">${escapeHtml(option.label)}</span>
              <span class="item-tag-qty">×${quantity}</span>
            </div>
          </div>
          <div class="success-item-pricing">
            <strong class="success-item-total">${money(unitPrice * quantity)}</strong>
            <small class="success-item-unit">${money(unitPrice)} ${language === "ar" ? "للقطعة" : "each"}</small>
          </div>
        </article>
      `,
      )
      .join("");

    root.innerHTML = `
      <div class="order-success-page">
        <!-- Hero Header with Ambient Rings -->
        <header class="success-hero-panel">
          <div class="success-ambient-glow" aria-hidden="true"></div>
          
          <div class="success-badge-row">
            <div class="success-check-badge">
              <svg viewBox="0 0 52 52" class="checkmark-svg" aria-hidden="true">
                <circle class="checkmark-circle" cx="26" cy="26" r="23" fill="none" />
                <path class="checkmark-check" fill="none" d="M15 27l7 7 15-15" />
              </svg>
            </div>
            <div class="success-status-pill">
              <span class="pulse-emerald"></span>
              <span>${t.orderConfirmedBadge || "ORDER SECURED & CONFIRMED"}</span>
            </div>
          </div>

          <h1 class="success-hero-title">${t.orderCelebration || "Your order has been placed successfully!"}</h1>
          <p class="success-hero-desc">
            ${t.orderSubtitle || `Thank you, ${escapeHtml(values.name)}. Your order has been received and is now being prepared for expedited dispatch.`}
          </p>

          <!-- Order Code Ribbon with 1-Click Copy -->
          <div class="success-code-ribbon">
            <div class="code-info">
              <span class="code-kicker">${t.orderNumberLabel || "Official Order Number"}</span>
              <strong class="code-digits">${escapeHtml(order.order_number)}</strong>
            </div>
            <button class="success-copy-btn" type="button" data-copy-order="${escapeHtml(order.order_number)}">
              <i data-lucide="copy" class="copy-icon" aria-hidden="true"></i>
              <span class="copy-label">${t.orderCopyBtn || "Copy"}</span>
            </button>
          </div>
        </header>

        <!-- Stepper: Real-Time Fulfillment Journey -->
        <section class="success-stepper-card" aria-label="${t.orderStatusTitle || "Fulfillment & Delivery Progress"}">
          <div class="stepper-card-head">
            <i data-lucide="compass" class="stepper-head-icon" aria-hidden="true"></i>
            <div>
              <h3>${t.orderStatusTitle || "Fulfillment & Delivery Progress"}</h3>
              <small>${language === "ar" ? "تتبع فوري لمراحل التجهيز والشحن المباشر حتى باب منزلك" : "Real-time updates on your packaging, dispatch, and doorstep handover"}</small>
            </div>
          </div>

          <div class="stepper-timeline">
            <div class="stepper-node is-completed">
              <div class="node-circle"><i data-lucide="check" aria-hidden="true"></i></div>
              <div class="node-content">
                <strong>${t.stepConfirmed || "Order Confirmed"}</strong>
                <small>${t.stepConfirmedDesc || "Payment set to COD"}</small>
              </div>
            </div>
            <div class="stepper-bar is-active"></div>
            <div class="stepper-node is-active">
              <div class="node-circle"><span class="ring-pulse"></span><i data-lucide="package" aria-hidden="true"></i></div>
              <div class="node-content">
                <strong>${t.stepProcessing || "Quality Check & Packing"}</strong>
                <small>${t.stepProcessingDesc || "At WEEXEY central hub"}</small>
              </div>
            </div>
            <div class="stepper-bar"></div>
            <div class="stepper-node">
              <div class="node-circle"><i data-lucide="truck" aria-hidden="true"></i></div>
              <div class="node-content">
                <strong>${t.stepShipping || "Out for Delivery"}</strong>
                <small>${t.stepShippingDesc || "Direct express courier"}</small>
              </div>
            </div>
            <div class="stepper-bar"></div>
            <div class="stepper-node">
              <div class="node-circle"><i data-lucide="home" aria-hidden="true"></i></div>
              <div class="node-content">
                <strong>${t.stepDelivered || "Doorstep Handover"}</strong>
                <small>${t.stepDeliveredDesc || "Inspect & pay upon arrival"}</small>
              </div>
            </div>
          </div>
        </section>

        <!-- Main Details Grid (Receipt + Summary) -->
        <div class="success-details-grid">
          <!-- Left Column -->
          <div class="success-left-col">
            <!-- Items Card -->
            <section class="success-card">
              <div class="card-title-row">
                <div class="title-with-icon">
                  <i data-lucide="shopping-bag" aria-hidden="true"></i>
                  <h3>${t.orderItemsTitle || "Purchased Items"}</h3>
                </div>
                <span class="items-count-badge">${lines.length} ${lines.length === 1 ? t.item : t.items}</span>
              </div>
              <div class="success-items-list">
                ${itemsRows}
              </div>
            </section>

            <!-- Delivery Details Card -->
            <section class="success-card">
              <div class="card-title-row">
                <div class="title-with-icon">
                  <i data-lucide="map-pin" aria-hidden="true"></i>
                  <h3>${t.deliveryDetailsTitle || "Delivery Destination"}</h3>
                </div>
              </div>

              <div class="success-address-grid">
                <div class="address-tile">
                  <span class="tile-label"><i data-lucide="user" aria-hidden="true"></i> ${t.recipientLabel || "Recipient"}</span>
                  <strong class="tile-val">${escapeHtml(values.name)}</strong>
                </div>
                <div class="address-tile">
                  <span class="tile-label"><i data-lucide="phone" aria-hidden="true"></i> ${t.contactLabel || "Contact Phone"}</span>
                  <strong class="tile-val" dir="ltr">${escapeHtml(values.phone)}</strong>
                </div>
                <div class="address-tile is-wide">
                  <span class="tile-label"><i data-lucide="map" aria-hidden="true"></i> ${t.addressLabel || "Shipping Address"}</span>
                  <strong class="tile-val">${escapeHtml(values.address)}, ${escapeHtml(values.city)}${values.postal ? ` (${escapeHtml(values.postal)})` : ""}</strong>
                </div>
                ${values.notes ? `
                  <div class="address-tile is-wide">
                    <span class="tile-label"><i data-lucide="message-square" aria-hidden="true"></i> ${t.notesLabel || "Courier Instructions"}</span>
                    <p class="notes-quote">“${escapeHtml(values.notes)}”</p>
                  </div>
                ` : ""}
              </div>
            </section>
          </div>

          <!-- Right Column: Official VIP Receipt Aside -->
          <aside class="success-receipt-aside">
            <div class="success-receipt-card">
              <div class="receipt-header-banner">
                <span class="receipt-title">${t.receiptTitle || "VIP Order Receipt"}</span>
                <span class="receipt-verified-badge"><i data-lucide="shield-check" aria-hidden="true"></i> OFFICIAL</span>
              </div>

              <div class="receipt-info-rows">
                <div class="r-row">
                  <span>${t.orderDateLabel || "Order Date"}</span>
                  <strong>${formattedDate}</strong>
                </div>
                <div class="r-row">
                  <span>${t.paymentMethodLabel || "Payment Method"}</span>
                  <strong class="r-val-payment"><i data-lucide="banknote" aria-hidden="true"></i> ${t.cod || "Cash on Delivery"}</strong>
                </div>
                <div class="r-row">
                  <span>${t.estDeliveryLabel || "Estimated Delivery"}</span>
                  <strong class="r-val-delivery"><i data-lucide="clock" aria-hidden="true"></i> ${t.estDeliveryVal || "1–2 Business Days"}</strong>
                </div>
              </div>

              <div class="receipt-breakdown">
                <div class="r-calc-row">
                  <span>${t.subtotal}</span>
                  <strong>${money(order.subtotal || orderTotal.subtotal)}</strong>
                </div>
                ${Number(order.discount_total) > 0 ? `<div class="r-calc-row checkout-discount-row"><span>${language === "ar" ? "خصم العرض" : "Promotion discount"}${order.coupon_code ? ` · ${escapeHtml(order.coupon_code)}` : ""}</span><strong>−${money(order.discount_total)}</strong></div>` : ""}
                <div class="r-calc-row">
                  <span>${t.shippingCost}</span>
                  <strong class="${(order.shipping_total ?? orderTotal.shipping) ? "" : "text-free"}">
                    ${(order.shipping_total ?? orderTotal.shipping) ? money(order.shipping_total ?? orderTotal.shipping) : t.free}
                  </strong>
                </div>
                <div class="r-calc-row total-receipt-row">
                  <div>
                    <span class="total-caption">${t.total}</span>
                    <small class="total-vat-note">${language === "ar" ? "شامل ضريبة القيمة المضافة" : "VAT included"}</small>
                  </div>
                  <strong class="total-receipt-amount">${money(Number(order.total))}</strong>
                </div>
              </div>

              <!-- Guarantee Assurance -->
              <div class="receipt-assurances">
                <div class="assurance-bullet">
                  <i data-lucide="award" aria-hidden="true"></i>
                  <span>${t.warrantyNote || "Full 2-Year Regional Warranty Included"}</span>
                </div>
                <div class="assurance-bullet">
                  <i data-lucide="headphones" aria-hidden="true"></i>
                  <span>${t.conciergeNote || "Questions about your shipment? Our support concierge is here to assist 24/7."}</span>
                </div>
              </div>

              <!-- Actions -->
              <div class="receipt-buttons">
                <a class="commerce-button receipt-account-btn" href="/orders.html">
                  <span>${t.viewMyOrders || t.viewAccount || "View My Orders"}</span>
                  <i data-lucide="arrow-up-left" class="btn-arrow" aria-hidden="true"></i>
                </a>
                <button class="receipt-print-btn" type="button" data-print-receipt>
                  <i data-lucide="printer" aria-hidden="true"></i>
                  <span>${t.printReceipt || "Print Official Receipt"}</span>
                </button>
                <a class="receipt-continue-btn" href="/products.html">
                  <span>${t.continueShopping || t.continue || "Continue Shopping"}</span>
                </a>
              </div>
            </div>
          </aside>
        </div>
      </div>
    `;

    root.querySelector("[data-print-receipt]")?.addEventListener("click", () => {
      if (window.WEEXEY_INVOICE?.openOfficialInvoice) {
        window.WEEXEY_INVOICE.openOfficialInvoice(
          {
            orderNumber: order.order_number,
            verificationToken: order.verification_token,
            invoiceLanguage: language,
            createdAt: order.created_at || new Date().toISOString(),
            formattedDate,
            status: order.status || "confirmed",
            subtotal: Number(order.subtotal || orderTotal.subtotal),
            discountTotal: Number(order.discount_total || 0),
            couponCode: order.coupon_code || "",
            shippingTotal: Number(order.shipping_total ?? orderTotal.shipping),
            total: Number(order.total || orderTotal.total),
            customerName: values.name,
            phone: values.phone,
            email: values.email,
            city: values.city,
            address: values.address,
            postal: values.postal,
            notes: values.notes,
            items: lines.map(({ product, quantity, option, unitPrice }) => {
              const rawProduct = products.find((p) => p.id === product.id) || product;
              return {
                id: product.id,
                brand: rawProduct.brand || product.brand || "WEEXEY",
                name: rawProduct.name || product.name,
                nameTranslations: rawProduct.name_translations,
                variant: option?.label || "",
                quantity,
                price: unitPrice,
              };
            }),
          },
          { language, autoPrint: false },
        );
      } else {
        window.print();
      }
    });

    const copyBtn = root.querySelector("[data-copy-order]");
    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        const textToCopy = copyBtn.dataset.copyOrder;
        try {
          await navigator.clipboard.writeText(textToCopy);
          const label = copyBtn.querySelector(".copy-label");
          const iconEl = copyBtn.querySelector(".copy-icon");
          if (label) label.textContent = t.orderCopiedBtn || "Copied!";
          if (iconEl) iconEl.setAttribute("data-lucide", "check");
          window.lucide?.createIcons();
          setTimeout(() => {
            if (label) label.textContent = t.orderCopyBtn || "Copy";
            if (iconEl) iconEl.setAttribute("data-lucide", "copy");
            window.lucide?.createIcons();
          }, 2500);
        } catch (_) {}
      });
    }

    window.lucide?.createIcons();
  }

  let ordersFilterState = {
    statusTab: "all",
    searchQuery: "",
    datePreset: "all",
    dateFrom: "",
    dateTo: "",
    lookupOpen: false,
    expandedOrderIds: new Set(),
    lookupFeedback: "",
    lookupFeedbackIsError: false,
  };

  function getOrdersCopy() {
    const dict = {
      ar: {
        eyebrow: "تتبع وسجل المشتريات",
        title: "طلباتي",
        subtitle: "تابع الطلبات التي لا تزال في الطريق، واستعرض الطلبات التي تم إيصالها أو الملغاة مع فلترة فورية بالتاريخ واسم المنتج.",
        tabAll: "كل الطلبات",
        tabInTransit: "في الطريق",
        tabDelivered: "تم التوصيل",
        tabCancelled: "ملغاة",
        searchLabel: "فلترة باسم المنتج أو رقم الطلب",
        searchPlaceholder: "ابحث باسم المنتج (مثل: MacBook, آيفون, سماعة) أو رقم الطلب...",
        clearSearch: "مسح البحث",
        dateFilterLabel: "فلترة بالتاريخ",
        presetAll: "كل الأوقات",
        preset7d: "آخر 7 أيام",
        preset30d: "آخر 30 يوماً",
        preset6m: "آخر 6 أشهر",
        dateFromLabel: "من تاريخ",
        dateToLabel: "إلى تاريخ",
        resetFilters: "مسح الفلاتر",
        resultsCount: "عرض {shown} من أصل {total} طلب",
        lookupToggle: "ربط أو استعلام عن طلب",
        restoreDemo: "استعادة الطلبات التجريبية",
        lookupTitle: "استعلام ومزامنة طلب برقم الطلب",
        lookupDesc: "أدخل رقم الطلب الرسمي للبحث عنه أو مزامنة حالته المباشرة.",
        lookupOrderPlaceholder: "رقم الطلب (مثال: WX-2026-8954)",
        lookupSubmit: "بحث ومزامنة",
        lookupFoundLocal: "تم العثور على الطلب وعرضه في القائمة.",
        lookupNotFound: "لم يتم العثور على طلب بهذا الرقم.",
        statusPending: "في الطريق · بانتظار التأكيد",
        statusConfirmed: "في الطريق · تم تأكيد الطلب",
        statusProcessing: "في الطريق · قيد التجهيز والتغليف",
        statusShipped: "في الطريق · خرج للتوصيل",
        statusDelivered: "تم التوصيل بنجاح",
        statusCancelled: "تم إلغاء الطلب",
        statusRefunded: "ملغي ومسترد",
        step1: "تأكيد الطلب",
        step2: "التجهيز والتغليف",
        step3: "في الطريق إليك",
        step4: "تم التوصيل",
        cancelledNotice: "تم إلغاء هذا الطلب. لم يتم تحصيل أي مبالغ مالية.",
        orderDate: "تاريخ الطلب",
        orderTotal: "إجمالي الطلب",
        itemsCount: "المنتجات",
        matchedBadge: "مطابق للبحث",
        destination: "وجهة التوصيل",
        paymentMethod: "طريقة الدفع",
        cod: "الدفع عند الاستلام",
        reorderBtn: "إعادة الطلب",
        reorderedToast: "تمت إضافة منتجات الطلب إلى سلة المشتريات",
        cancelOrderBtn: "إلغاء الطلب",
        cancelConfirm: "هل أنت متأكد من رغبتك في إلغاء هذا الطلب؟",
        detailsBtn: "تفاصيل الشحنة",
        hideDetailsBtn: "إخفاء التفاصيل",
        printInvoiceBtn: "طباعة الفاتورة الرسمية",
        copyBtn: "نسخ الرقم",
        copiedBtn: "تم النسخ ✓",
        emptyFilteredTitle: "لا توجد طلبات مطابقة للفلاتر الحالية",
        emptyFilteredDesc: "جرّب تغيير تبويب الحالة أو تعديل نطاق التاريخ أو البحث باسم منتج آخر.",
        emptyAllTitle: "لا توجد طلبات مسجلة بعد",
        emptyAllDesc: "عند إتمام أي عملية شراء ستظهر طلباتك هنا لمتابعة حالتها خطوة بخطوة.",
        openOrdersPage: "فتح صفحة طلباتي الكاملة (فلترة وتتبع)",
      },
      en: {
        eyebrow: "ORDER TRACKING & HISTORY",
        title: "My orders",
        subtitle: "Track orders on the way, review delivered purchases, or check cancelled orders with instant date and product filtering.",
        tabAll: "All Orders",
        tabInTransit: "On the Way",
        tabDelivered: "Delivered",
        tabCancelled: "Cancelled",
        searchLabel: "Filter by product name or order ID",
        searchPlaceholder: "Search by product name (e.g. MacBook, iPhone, AirPods) or order #...",
        clearSearch: "Clear search",
        dateFilterLabel: "Filter by date",
        presetAll: "All Time",
        preset7d: "Last 7 Days",
        preset30d: "Last 30 Days",
        preset6m: "Last 6 Months",
        dateFromLabel: "From date",
        dateToLabel: "To date",
        resetFilters: "Reset filters",
        resultsCount: "Showing {shown} of {total} orders",
        lookupToggle: "Find / Sync Order",
        restoreDemo: "Restore sample orders",
        lookupTitle: "Find or Sync an Order by Number",
        lookupDesc: "Enter your official order number to locate it or sync its latest status.",
        lookupOrderPlaceholder: "Order number (e.g. WX-2026-8954)",
        lookupSubmit: "Search & Sync",
        lookupFoundLocal: "Order located and highlighted below.",
        lookupNotFound: "No order found matching that order number.",
        statusPending: "On the Way · Pending Confirmation",
        statusConfirmed: "On the Way · Order Confirmed",
        statusProcessing: "On the Way · Preparing & Packing",
        statusShipped: "On the Way · Out for Delivery",
        statusDelivered: "Delivered Successfully",
        statusCancelled: "Order Cancelled",
        statusRefunded: "Cancelled & Refunded",
        step1: "Confirmed",
        step2: "Preparing",
        step3: "On the Way",
        step4: "Delivered",
        cancelledNotice: "This order was cancelled. No payment was charged.",
        orderDate: "Order date",
        orderTotal: "Order total",
        itemsCount: "Items",
        matchedBadge: "Matched",
        destination: "Delivery destination",
        paymentMethod: "Payment method",
        cod: "Cash on Delivery",
        reorderBtn: "Buy Again",
        reorderedToast: "Order items added to your bag",
        cancelOrderBtn: "Cancel Order",
        cancelConfirm: "Are you sure you want to cancel this order?",
        detailsBtn: "Shipment Details",
        hideDetailsBtn: "Hide Details",
        printInvoiceBtn: "Official Tax Invoice",
        copyBtn: "Copy #",
        copiedBtn: "Copied ✓",
        emptyFilteredTitle: "No orders match your current filters",
        emptyFilteredDesc: "Try switching status tabs, adjusting the date range, or searching for another product name.",
        emptyAllTitle: "No orders yet",
        emptyAllDesc: "Once you place an order, you can track its delivery journey here.",
        openOrdersPage: "Open full My Orders page (Filter & Track)",
      },
      fr: {
        eyebrow: "SUIVI ET HISTORIQUE DES COMMANDES",
        title: "Mes commandes",
        subtitle: "Suivez vos commandes en cours de livraison, livrées ou annulées avec filtrage par date et par produit.",
        tabAll: "Toutes",
        tabInTransit: "En chemin",
        tabDelivered: "Livrées",
        tabCancelled: "Annulées",
        searchLabel: "Filtrer par produit ou N° de commande",
        searchPlaceholder: "Rechercher par nom de produit ou N° de commande...",
        clearSearch: "Effacer",
        dateFilterLabel: "Filtrer par date",
        presetAll: "Toutes les dates",
        preset7d: "7 derniers jours",
        preset30d: "30 derniers jours",
        preset6m: "6 derniers mois",
        dateFromLabel: "Du",
        dateToLabel: "Au",
        resetFilters: "Réinitialiser",
        resultsCount: "{shown} sur {total} commandes affichées",
        lookupToggle: "Rechercher une commande",
        restoreDemo: "Restaurer les exemples",
        lookupTitle: "Rechercher une commande par numéro",
        lookupDesc: "Entrez votre numéro de commande officiel pour vérifier son statut.",
        lookupOrderPlaceholder: "N° de commande (ex: WX-2026-8954)",
        lookupSubmit: "Rechercher",
        lookupFoundLocal: "Commande trouvée.",
        lookupNotFound: "Aucune commande trouvée avec ce numéro.",
        statusPending: "En chemin · En attente",
        statusConfirmed: "En chemin · Confirmée",
        statusProcessing: "En chemin · En préparation",
        statusShipped: "En chemin · En cours de livraison",
        statusDelivered: "Livrée avec succès",
        statusCancelled: "Commande annulée",
        statusRefunded: "Annulée et remboursée",
        step1: "Confirmée",
        step2: "Préparation",
        step3: "En chemin",
        step4: "Livrée",
        cancelledNotice: "Cette commande a été annulée.",
        orderDate: "Date de commande",
        orderTotal: "Total",
        itemsCount: "Articles",
        matchedBadge: "Correspondance",
        destination: "Adresse de livraison",
        paymentMethod: "Paiement",
        cod: "Paiement à la livraison",
        reorderBtn: "Commander à nouveau",
        reorderedToast: "Articles ajoutés au panier",
        cancelOrderBtn: "Annuler la commande",
        cancelConfirm: "Voulez-vous vraiment annuler cette commande ?",
        detailsBtn: "Détails de livraison",
        hideDetailsBtn: "Masquer les détails",
        printInvoiceBtn: "Facture Officielle",
        copyBtn: "Copier",
        copiedBtn: "Copié ✓",
        emptyFilteredTitle: "Aucune commande ne correspond à ces filtres",
        emptyFilteredDesc: "Essayez de modifier la période, le statut ou le nom du produit.",
        emptyAllTitle: "Aucune commande pour le moment",
        emptyAllDesc: "Vos commandes apparaîtront ici dès qu’elles seront passées.",
        openOrdersPage: "Ouvrir la page Mes commandes (Filtres et suivi)",
      },
      es: {
        eyebrow: "SEGUIMIENTO E HISTORIAL DE PEDIDOS",
        title: "Mis pedidos",
        subtitle: "Sigue los pedidos en camino, entregados o cancelados con filtrado por fecha y nombre de producto.",
        tabAll: "Todos",
        tabInTransit: "En camino",
        tabDelivered: "Entregados",
        tabCancelled: "Cancelados",
        searchLabel: "Filtrar por producto o N° de pedido",
        searchPlaceholder: "Buscar por nombre de producto o número de pedido...",
        clearSearch: "Limpiar",
        dateFilterLabel: "Filtrar por fecha",
        presetAll: "Todo el tiempo",
        preset7d: "Últimos 7 días",
        preset30d: "Últimos 30 días",
        preset6m: "Últimos 6 meses",
        dateFromLabel: "Desde",
        dateToLabel: "Hasta",
        resetFilters: "Restablecer filtros",
        resultsCount: "Mostrando {shown} de {total} pedidos",
        lookupToggle: "Buscar pedido",
        restoreDemo: "Restaurar pedidos de muestra",
        lookupTitle: "Buscar pedido por número",
        lookupDesc: "Ingresa el número oficial de tu pedido para consultar su estado.",
        lookupOrderPlaceholder: "N° de pedido (ej: WX-2026-8954)",
        lookupSubmit: "Buscar",
        lookupFoundLocal: "Pedido encontrado.",
        lookupNotFound: "No se encontró ningún pedido con ese número.",
        statusPending: "En camino · Pendiente",
        statusConfirmed: "En camino · Confirmado",
        statusProcessing: "En camino · En preparación",
        statusShipped: "En camino · En reparto",
        statusDelivered: "Entregado con éxito",
        statusCancelled: "Pedido cancelado",
        statusRefunded: "Cancelado y reembolsado",
        step1: "Confirmado",
        step2: "Preparación",
        step3: "En camino",
        step4: "Entregado",
        cancelledNotice: "Este pedido fue cancelado.",
        orderDate: "Fecha del pedido",
        orderTotal: "Total",
        itemsCount: "Productos",
        matchedBadge: "Coincidencia",
        destination: "Destino de entrega",
        paymentMethod: "Método de pago",
        cod: "Pago contra entrega",
        reorderBtn: "Volver a comprar",
        reorderedToast: "Productos añadidos al carrito",
        cancelOrderBtn: "Cancelar pedido",
        cancelConfirm: "¿Seguro que deseas cancelar este pedido?",
        detailsBtn: "Detalles del envío",
        hideDetailsBtn: "Ocultar detalles",
        printInvoiceBtn: "Factura Oficial",
        copyBtn: "Copiar",
        copiedBtn: "Copiado ✓",
        emptyFilteredTitle: "Ningún pedido coincide con los filtros actuales",
        emptyFilteredDesc: "Prueba cambiando el estado, el rango de fechas o el nombre del producto.",
        emptyAllTitle: "Aún no tienes pedidos",
        emptyAllDesc: "Tus compras aparecerán aquí para que puedas seguir su entrega.",
        openOrdersPage: "Abrir página Mis pedidos (Filtros y seguimiento)",
      },
      zh: {
        eyebrow: "订单追踪与历史记录",
        title: "我的订单",
        subtitle: "查看运输中、已送达和已取消的订单，支持按日期和商品名称筛选。",
        tabAll: "全部订单",
        tabInTransit: "运输中",
        tabDelivered: "已送达",
        tabCancelled: "已取消",
        searchLabel: "按商品名称或订单号筛选",
        searchPlaceholder: "搜索商品名称（如 MacBook、iPhone）或订单号...",
        clearSearch: "清除",
        dateFilterLabel: "按日期筛选",
        presetAll: "全部时间",
        preset7d: "最近 7 天",
        preset30d: "最近 30 天",
        preset6m: "最近 6 个月",
        dateFromLabel: "开始日期",
        dateToLabel: "结束日期",
        resetFilters: "重置筛选",
        resultsCount: "显示 {shown} / {total} 个订单",
        lookupToggle: "查询 / 同步订单",
        restoreDemo: "恢复示例订单",
        lookupTitle: "按订单号查询",
        lookupDesc: "输入您的官方订单号以查找或同步订单状态。",
        lookupOrderPlaceholder: "订单号 (例如 WX-2026-8954)",
        lookupSubmit: "查询",
        lookupFoundLocal: "已找到该订单。",
        lookupNotFound: "未找到匹配的订单号。",
        statusPending: "运输中 · 待确认",
        statusConfirmed: "运输中 · 已确认",
        statusProcessing: "运输中 · 备货打包中",
        statusShipped: "运输中 · 派送中",
        statusDelivered: "已成功送达",
        statusCancelled: "订单已取消",
        statusRefunded: "已取消并退款",
        step1: "已确认",
        step2: "备货中",
        step3: "运输中",
        step4: "已送达",
        cancelledNotice: "此订单已取消，未收取任何费用。",
        orderDate: "下单日期",
        orderTotal: "订单总额",
        itemsCount: "商品",
        matchedBadge: "匹配商品",
        destination: "配送地址",
        paymentMethod: "支付方式",
        cod: "货到付款",
        reorderBtn: "再次购买",
        reorderedToast: "订单商品已加入购物袋",
        cancelOrderBtn: "取消订单",
        cancelConfirm: "确定要取消此订单吗？",
        detailsBtn: "物流详情",
        hideDetailsBtn: "收起详情",
        printInvoiceBtn: "打印官方发票",
        copyBtn: "复制单号",
        copiedBtn: "已复制 ✓",
        emptyFilteredTitle: "没有符合当前筛选条件的订单",
        emptyFilteredDesc: "请尝试切换订单状态、调整日期范围或搜索其他商品名称。",
        emptyAllTitle: "暂无订单",
        emptyAllDesc: "下单后您可以在此查看实时配送进度。",
        openOrdersPage: "打开我的订单页面（筛选与追踪）",
      },
    };
    return dict[language] || dict.en;
  }

  function classifyOrderBucket(rawStatus) {
    const status = String(rawStatus || "confirmed").toLowerCase();
    if (status === "delivered") return "delivered";
    if (status === "cancelled" || status === "refunded") return "cancelled";
    return "in_transit";
  }

  function parseOrderTimestamp(order) {
    if (order?.createdAt) {
      const ts = Date.parse(order.createdAt);
      if (Number.isFinite(ts)) return ts;
    }
    if (order?.date) {
      const ts = Date.parse(order.date);
      if (Number.isFinite(ts)) return ts;
    }
    return Date.now();
  }

  function formatOrderDateDisplay(order) {
    const ts = parseOrderTimestamp(order);
    try {
      return new Intl.DateTimeFormat(localeByLanguage[language] || localeByLanguage.en, {
        dateStyle: "medium",
      }).format(new Date(ts));
    } catch {
      return order?.date || "";
    }
  }

  function resolveOrderItemMeta(item) {
    const rawCatalog = window.NoursData?.products || [];
    const found =
      rawCatalog.find((p) => p.id === item.id) ||
      rawCatalog.find(
        (p) =>
          String(p.name || "").toLowerCase() === String(item.name || "").toLowerCase(),
      );
    const localized = found ? localizeProduct(found) : null;
    return {
      id: found?.id || item.id || "",
      brand: found?.brand || "WEEXEY",
      name: localized?.name || item.name || "Product",
      rawName: found?.name || item.name || "",
      image:
        found?.image ||
        item.image ||
        "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=600&q=80",
      quantity: Math.max(1, Number(item.quantity) || 1),
      variant: item.variant || "",
      price: Number(item.price) || Number(found?.price) || 0,
    };
  }

  function orderMatchesProductQuery(order, query) {
    if (!query) return true;
    const normalizedQuery = store.normalizeSearchText
      ? store.normalizeSearchText(query)
      : String(query).toLowerCase().trim();
    if (!normalizedQuery) return true;
    const terms = normalizedQuery.split(/\s+/).filter(Boolean);
    const orderIdText = String(order.id || "").toLowerCase();
    const itemTexts = (order.items || []).map((item) => {
      const meta = resolveOrderItemMeta(item);
      return [meta.name, meta.rawName, meta.brand, meta.variant, item.name].join(" ");
    });
    const fullHaystack = store.normalizeSearchText
      ? store.normalizeSearchText([orderIdText, ...itemTexts].join(" "))
      : [orderIdText, ...itemTexts].join(" ").toLowerCase();
    return terms.every((term) => fullHaystack.includes(term));
  }

  function itemMatchesProductQuery(item, query) {
    if (!query) return false;
    const normalizedQuery = store.normalizeSearchText
      ? store.normalizeSearchText(query)
      : String(query).toLowerCase().trim();
    if (!normalizedQuery) return false;
    const meta = resolveOrderItemMeta(item);
    const haystack = store.normalizeSearchText
      ? store.normalizeSearchText([meta.name, meta.rawName, meta.brand, meta.variant].join(" "))
      : [meta.name, meta.rawName, meta.brand, meta.variant].join(" ").toLowerCase();
    return normalizedQuery.split(/\s+/).filter(Boolean).every((term) => haystack.includes(term));
  }

  function orderMatchesDateFilter(order) {
    const ts = parseOrderTimestamp(order);
    const now = Date.now();
    const dayMs = 86400000;
    if (ordersFilterState.datePreset === "7d") {
      if (now - ts > 7 * dayMs) return false;
    } else if (ordersFilterState.datePreset === "30d") {
      if (now - ts > 30 * dayMs) return false;
    } else if (ordersFilterState.datePreset === "6m") {
      if (now - ts > 183 * dayMs) return false;
    }
    if (ordersFilterState.dateFrom) {
      const fromTs = Date.parse(`${ordersFilterState.dateFrom}T00:00:00`);
      if (Number.isFinite(fromTs) && ts < fromTs) return false;
    }
    if (ordersFilterState.dateTo) {
      const toTs = Date.parse(`${ordersFilterState.dateTo}T23:59:59.999`);
      if (Number.isFinite(toTs) && ts > toTs) return false;
    }
    return true;
  }

  function getStatusBadgeInfo(rawStatus, oc) {
    const status = String(rawStatus || "confirmed").toLowerCase();
    const bucket = classifyOrderBucket(status);
    if (bucket === "delivered") {
      return {
        bucket,
        label: oc.statusDelivered,
        iconName: "package-check",
        className: "is-delivered",
        stepIndex: 4,
      };
    }
    if (bucket === "cancelled") {
      return {
        bucket,
        label: status === "refunded" ? oc.statusRefunded : oc.statusCancelled,
        iconName: "circle-x",
        className: "is-cancelled",
        stepIndex: 0,
      };
    }
    if (status === "shipped") {
      return {
        bucket,
        label: oc.statusShipped,
        iconName: "truck",
        className: "is-shipped",
        stepIndex: 3,
      };
    }
    if (status === "processing") {
      return {
        bucket,
        label: oc.statusProcessing,
        iconName: "package",
        className: "is-processing",
        stepIndex: 2,
      };
    }
    if (status === "pending") {
      return {
        bucket,
        label: oc.statusPending,
        iconName: "clock-3",
        className: "is-pending",
        stepIndex: 1,
      };
    }
    return {
      bucket,
      label: oc.statusConfirmed,
      iconName: "shield-check",
      className: "is-confirmed",
      stepIndex: 1,
    };
  }

  function renderOrdersListArea() {
    const listContainer = root.querySelector("[data-orders-list-area]");
    if (!listContainer) return;
    const oc = getOrdersCopy();
    const allOrders = store.getOrders();

    // Calculate counts matching current date + search filters for each status tab
    const dateAndSearchFiltered = allOrders.filter(
      (order) =>
        orderMatchesDateFilter(order) &&
        orderMatchesProductQuery(order, ordersFilterState.searchQuery),
    );
    const counts = {
      all: dateAndSearchFiltered.length,
      in_transit: dateAndSearchFiltered.filter(
        (o) => classifyOrderBucket(o.status) === "in_transit",
      ).length,
      delivered: dateAndSearchFiltered.filter(
        (o) => classifyOrderBucket(o.status) === "delivered",
      ).length,
      cancelled: dateAndSearchFiltered.filter(
        (o) => classifyOrderBucket(o.status) === "cancelled",
      ).length,
    };

    root.querySelectorAll("[data-orders-tab]").forEach((btn) => {
      const tabKey = btn.dataset.ordersTab;
      const active = tabKey === ordersFilterState.statusTab;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
      const badge = btn.querySelector("[data-tab-count]");
      if (badge && tabKey in counts) {
        badge.textContent = String(counts[tabKey]);
      }
    });

    root.querySelectorAll("[data-orders-preset]").forEach((btn) => {
      const active = btn.dataset.ordersPreset === ordersFilterState.datePreset;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    const clearSearchBtn = root.querySelector("[data-orders-search-clear]");
    if (clearSearchBtn) {
      clearSearchBtn.hidden = !ordersFilterState.searchQuery.trim();
    }

    const hasActiveFilters =
      ordersFilterState.statusTab !== "all" ||
      Boolean(ordersFilterState.searchQuery.trim()) ||
      ordersFilterState.datePreset !== "all" ||
      Boolean(ordersFilterState.dateFrom) ||
      Boolean(ordersFilterState.dateTo);

    const resetBtn = root.querySelector("[data-orders-reset]");
    if (resetBtn) resetBtn.hidden = !hasActiveFilters;

    const filteredOrders = dateAndSearchFiltered.filter((order) => {
      if (ordersFilterState.statusTab === "all") return true;
      return classifyOrderBucket(order.status) === ordersFilterState.statusTab;
    });

    const countSummary = root.querySelector("[data-orders-results-summary]");
    if (countSummary) {
      countSummary.textContent = oc.resultsCount
        .replace("{shown}", String(filteredOrders.length))
        .replace("{total}", String(allOrders.length));
    }

    if (!filteredOrders.length) {
      const isFiltered = allOrders.length > 0 && hasActiveFilters;
      listContainer.innerHTML = `
        <div class="orders-empty-state commerce-panel">
          <div class="orders-empty-icon">${icon(isFiltered ? "search-x" : "package-open")}</div>
          <h2>${escapeHtml(isFiltered ? oc.emptyFilteredTitle : oc.emptyAllTitle)}</h2>
          <p>${escapeHtml(isFiltered ? oc.emptyFilteredDesc : oc.emptyAllDesc)}</p>
          <div class="orders-empty-actions">
            ${
              isFiltered
                ? `<button type="button" class="commerce-button" data-orders-reset>${icon("rotate-ccw")}<span>${escapeHtml(oc.resetFilters)}</span></button>`
                : `<a class="commerce-button" href="/products.html">${escapeHtml(t.browse)}</a>
                   <button type="button" class="commerce-button-secondary" data-orders-restore-demo>${icon("sparkles")}<span>${escapeHtml(oc.restoreDemo)}</span></button>`
            }
          </div>
        </div>
      `;
      window.lucide?.createIcons();
      return;
    }

    const cardsMarkup = filteredOrders
      .map((order) => {
        const statusInfo = getStatusBadgeInfo(order.status, oc);
        const formattedDate = formatOrderDateDisplay(order);
        const items = Array.isArray(order.items) ? order.items : [];
        const totalQty = items.reduce((sum, item) => sum + (Number(item.quantity) || 1), 0);
        const canCancel =
          statusInfo.bucket === "in_transit" &&
          ["pending", "confirmed", "processing"].includes(
            String(order.status || "confirmed").toLowerCase(),
          );
        const isExpanded = ordersFilterState.expandedOrderIds.has(order.id);

        const stepperSteps = [
          { idx: 1, label: oc.step1, iconName: "check" },
          { idx: 2, label: oc.step2, iconName: "package" },
          { idx: 3, label: oc.step3, iconName: "truck" },
          { idx: 4, label: oc.step4, iconName: "home" },
        ];

        const timelineMarkup =
          statusInfo.bucket === "cancelled"
            ? `<div class="order-cancelled-banner">
                ${icon("ban")}
                <span>${escapeHtml(oc.cancelledNotice)}</span>
              </div>`
            : `<div class="order-mini-stepper" aria-label="${escapeHtml(statusInfo.label)}">
                ${stepperSteps
                  .map((step, i) => {
                    const isDone =
                      statusInfo.bucket === "delivered" || step.idx < statusInfo.stepIndex;
                    const isCurrent =
                      statusInfo.bucket !== "delivered" && step.idx === statusInfo.stepIndex;
                    const stateClass = isDone
                      ? "is-done"
                      : isCurrent
                        ? "is-current"
                        : "is-upcoming";
                    const connector =
                      i < stepperSteps.length - 1
                        ? `<span class="order-step-line${isDone ? " is-done" : ""}"></span>`
                        : "";
                    return `
                      <div class="order-step-item ${stateClass}">
                        <span class="order-step-dot">${icon(isDone ? "check" : step.iconName)}</span>
                        <span class="order-step-label">${escapeHtml(step.label)}</span>
                      </div>
                      ${connector}
                    `;
                  })
                  .join("")}
              </div>`;
        const itemsMarkup = items
          .map((rawItem) => {
            const meta = resolveOrderItemMeta(rawItem);
            const matched = itemMatchesProductQuery(rawItem, ordersFilterState.searchQuery);
            const href = meta.id ? productUrl(meta.id) : "/products.html";
            return `
              <div class="order-product-row${matched ? " is-search-match" : ""}">
                <a href="${href}" class="order-product-thumb">
                  <img src="${escapeHtml(meta.image)}" alt="${escapeHtml(meta.name)}" loading="lazy" />
                </a>
                <div class="order-product-info">
                  <div class="order-product-top">
                    <span class="order-product-brand">${escapeHtml(meta.brand)}</span>
                    ${matched ? `<span class="order-product-match-pill">${icon("check-circle-2")}<span>${escapeHtml(oc.matchedBadge)}</span></span>` : ""}
                  </div>
                  <a href="${href}" class="order-product-name">${escapeHtml(meta.name)}</a>
                  <div class="order-product-tags">
                    ${meta.variant ? `<span class="order-variant-tag">${escapeHtml(meta.variant)}</span>` : ""}
                    <span class="order-qty-tag">×${meta.quantity}</span>
                  </div>
                </div>
                <div class="order-product-price">
                  <strong>${money(meta.price * meta.quantity)}</strong>
                  ${meta.quantity > 1 ? `<small>${money(meta.price)} ${language === "ar" ? "للقطعة" : "each"}</small>` : ""}
                </div>
              </div>
            `;
          })
          .join("");

        return `
          <article class="order-card-panel order-bucket-${statusInfo.bucket}" data-order-card="${escapeHtml(order.id)}">
            <header class="order-card-header">
              <div class="order-card-id-group">
                <div class="order-number-wrap">
                  <span class="order-id-code" dir="ltr">#${escapeHtml(order.id)}</span>
                  <button type="button" class="order-copy-chip" data-copy-order-id="${escapeHtml(order.id)}">
                    ${icon("copy")}
                    <span>${escapeHtml(oc.copyBtn)}</span>
                  </button>
                </div>
                <div class="order-meta-sub">
                  <span>${icon("calendar")} ${escapeHtml(formattedDate)}</span>
                  <span class="order-meta-dot">·</span>
                  <span>${icon("shopping-bag")} ${totalQty} ${totalQty === 1 ? escapeHtml(t.item) : escapeHtml(t.items)}</span>
                </div>
              </div>

              <div class="order-card-status-group">
                <span class="order-status-pill ${statusInfo.className}">
                  <span class="status-pill-dot"></span>
                  ${icon(statusInfo.iconName)}
                  <span>${escapeHtml(statusInfo.label)}</span>
                </span>
              </div>
            </header>

            ${timelineMarkup}

            <div class="order-card-items">
              ${itemsMarkup}
            </div>

            <div class="order-card-details-drawer" ${isExpanded ? "" : "hidden"}>
              <div class="order-details-grid">
                <div class="order-detail-box">
                  <span class="detail-box-label">${icon("map-pin")} ${escapeHtml(oc.destination)}</span>
                  <strong>${escapeHtml([order.address, order.city || t.cityDefault].filter(Boolean).join("، "))}</strong>
                  ${order.phone ? `<small dir="ltr">${escapeHtml(order.phone)}</small>` : ""}
                </div>
                <div class="order-detail-box">
                  <span class="detail-box-label">${icon("banknote")} ${escapeHtml(oc.paymentMethod)}</span>
                  <strong>${escapeHtml(oc.cod)}</strong>
                  <small>${escapeHtml(oc.orderDate)}: ${escapeHtml(formattedDate)}</small>
                </div>
              </div>
            </div>

            <footer class="order-card-footer">
              <div class="order-total-block">
                <span>${escapeHtml(oc.orderTotal)}</span>
                <strong>${money(Number(order.total) || 0)}</strong>
              </div>
              <div class="order-actions-row">
                <button type="button" class="order-action-btn is-secondary" data-order-toggle-details="${escapeHtml(order.id)}" aria-expanded="${isExpanded}">
                  ${icon(isExpanded ? "chevron-up" : "chevron-down")}
                  <span>${escapeHtml(isExpanded ? oc.hideDetailsBtn : oc.detailsBtn)}</span>
                </button>
                <button type="button" class="order-action-btn is-secondary" data-order-print-invoice="${escapeHtml(order.id)}">
                  ${icon("printer")}
                  <span>${escapeHtml(oc.printInvoiceBtn)}</span>
                </button>
                ${
                  canCancel
                    ? `<button type="button" class="order-action-btn is-danger" data-order-cancel="${escapeHtml(order.id)}">
                        ${icon("x-circle")}
                        <span>${escapeHtml(oc.cancelOrderBtn)}</span>
                      </button>`
                    : ""
                }
                <button type="button" class="order-action-btn is-primary" data-order-reorder="${escapeHtml(order.id)}">
                  ${icon("repeat")}
                  <span>${escapeHtml(oc.reorderBtn)}</span>
                </button>
              </div>
            </footer>
          </article>
        `;
      })
      .join("");

    listContainer.innerHTML = `<div class="orders-cards-stack">${cardsMarkup}</div>`;
    window.lucide?.createIcons();
  }

  function renderOrders() {
    const oc = getOrdersCopy();
    root.innerHTML = `
      <section class="orders-page">
        <header class="orders-hero-header">
          <div class="orders-hero-copy">
            <span class="commerce-eyebrow">${escapeHtml(oc.eyebrow)}</span>
            <h1>${escapeHtml(oc.title)}</h1>
            <p>${escapeHtml(oc.subtitle)}</p>
          </div>
          <div class="orders-hero-actions">
            <button type="button" class="order-lookup-trigger-btn" data-orders-lookup-toggle aria-expanded="${ordersFilterState.lookupOpen}">
              ${icon("search-check")}
              <span>${escapeHtml(oc.lookupToggle)}</span>
            </button>
          </div>
        </header>

        <section class="orders-lookup-panel commerce-panel" data-orders-lookup-panel ${ordersFilterState.lookupOpen ? "" : "hidden"}>
          <div class="orders-lookup-head">
            <div>
              <h2>${escapeHtml(oc.lookupTitle)}</h2>
              <p>${escapeHtml(oc.lookupDesc)}</p>
            </div>
          </div>
          <form class="orders-lookup-form" data-orders-lookup-form>
            <input
              type="text"
              name="orderNumber"
              required
              autocomplete="off"
              placeholder="${escapeHtml(oc.lookupOrderPlaceholder)}"
              aria-label="${escapeHtml(oc.lookupOrderPlaceholder)}"
            />
            <button type="submit" class="commerce-button">
              ${icon("refresh-cw")}
              <span>${escapeHtml(oc.lookupSubmit)}</span>
            </button>
          </form>
          <p class="orders-lookup-feedback" data-orders-lookup-feedback ${ordersFilterState.lookupFeedback ? "" : "hidden"}>${escapeHtml(ordersFilterState.lookupFeedback)}</p>
        </section>

        <!-- Status Tabs (All / On the Way / Delivered / Cancelled) -->
        <nav class="orders-status-tabs" role="tablist" aria-label="${escapeHtml(oc.title)}">
          <button type="button" role="tab" class="orders-status-tab is-active" data-orders-tab="all" aria-selected="true">
            <span class="tab-icon">${icon("layers")}</span>
            <span class="tab-label">${escapeHtml(oc.tabAll)}</span>
            <span class="tab-count" data-tab-count>0</span>
          </button>
          <button type="button" role="tab" class="orders-status-tab is-transit-tab" data-orders-tab="in_transit" aria-selected="false">
            <span class="tab-icon">${icon("truck")}</span>
            <span class="tab-label">${escapeHtml(oc.tabInTransit)}</span>
            <span class="tab-count" data-tab-count>0</span>
          </button>
          <button type="button" role="tab" class="orders-status-tab is-delivered-tab" data-orders-tab="delivered" aria-selected="false">
            <span class="tab-icon">${icon("package-check")}</span>
            <span class="tab-label">${escapeHtml(oc.tabDelivered)}</span>
            <span class="tab-count" data-tab-count>0</span>
          </button>
          <button type="button" role="tab" class="orders-status-tab is-cancelled-tab" data-orders-tab="cancelled" aria-selected="false">
            <span class="tab-icon">${icon("circle-x")}</span>
            <span class="tab-label">${escapeHtml(oc.tabCancelled)}</span>
            <span class="tab-count" data-tab-count>0</span>
          </button>
        </nav>

        <!-- Filter Controls: Product Search + Date Presets & Custom Range -->
        <section class="orders-filters-bar commerce-panel" aria-label="${escapeHtml(oc.searchLabel)}">
          <div class="orders-filters-top">
            <div class="orders-search-box">
              <span class="orders-search-icon">${icon("search")}</span>
              <input
                type="search"
                data-orders-search
                 autocomplete="off"
                value="${escapeHtml(ordersFilterState.searchQuery)}"
                placeholder="${escapeHtml(oc.searchPlaceholder)}"
                aria-label="${escapeHtml(oc.searchLabel)}"
              />
              <button type="button" class="orders-search-clear" data-orders-search-clear aria-label="${escapeHtml(oc.clearSearch)}" ${ordersFilterState.searchQuery ? "" : "hidden"}>
                ${icon("x")}
              </button>
            </div>

            <div class="orders-date-presets" role="group" aria-label="${escapeHtml(oc.dateFilterLabel)}">
              <button type="button" class="orders-preset-pill" data-orders-preset="all">${escapeHtml(oc.presetAll)}</button>
              <button type="button" class="orders-preset-pill" data-orders-preset="7d">${escapeHtml(oc.preset7d)}</button>
              <button type="button" class="orders-preset-pill" data-orders-preset="30d">${escapeHtml(oc.preset30d)}</button>
              <button type="button" class="orders-preset-pill" data-orders-preset="6m">${escapeHtml(oc.preset6m)}</button>
            </div>
          </div>

          <div class="orders-filters-bottom">
            <div class="orders-date-range-inputs">
              <label class="orders-date-field">
                <span>${icon("calendar")} ${escapeHtml(oc.dateFromLabel)}</span>
                <input type="date" data-orders-date-from value="${escapeHtml(ordersFilterState.dateFrom)}" />
              </label>
              <label class="orders-date-field">
                <span>${icon("calendar")} ${escapeHtml(oc.dateToLabel)}</span>
                <input type="date" data-orders-date-to value="${escapeHtml(ordersFilterState.dateTo)}" />
              </label>
            </div>

            <div class="orders-results-bar">
              <span class="orders-results-summary" data-orders-results-summary></span>
              <button type="button" class="orders-reset-btn" data-orders-reset hidden>
                ${icon("rotate-ccw")}
                <span>${escapeHtml(oc.resetFilters)}</span>
              </button>
            </div>
          </div>
        </section>

        <div data-orders-list-area></div>
      </section>
    `;

    const searchInput = root.querySelector("[data-orders-search]");
    searchInput?.addEventListener("input", (e) => {
      ordersFilterState.searchQuery = e.target.value;
      renderOrdersListArea();
    });

    const fromInput = root.querySelector("[data-orders-date-from]");
    const toInput = root.querySelector("[data-orders-date-to]");
    fromInput?.addEventListener("change", (e) => {
      ordersFilterState.dateFrom = e.target.value;
      if (ordersFilterState.dateFrom) ordersFilterState.datePreset = "all";
      renderOrdersListArea();
    });
    toInput?.addEventListener("change", (e) => {
      ordersFilterState.dateTo = e.target.value;
      if (ordersFilterState.dateTo) ordersFilterState.datePreset = "all";
      renderOrdersListArea();
    });

    renderOrdersListArea();
  }

  function getAccountAuthCopy() {
    return (
      {
        en: {
          eyebrow: "STORE ACCOUNT",
          createTitle: "Create your WEEXEY account",
          createSubtitle: "Save your details once and access your profile across devices.",
          signInTitle: "Welcome back",
          signInSubtitle: "Sign in to sync your profile and reviews.",
          resetTitle: "Reset your password",
          resetSubtitle: "Enter your email and we will send a password reset link.",
          tabSignup: "Create account",
          tabSignin: "Sign in",
          fullName: "Full name",
          email: "Email address",
          password: "New password",
          passwordSignin: "Password",
          confirmPassword: "Confirm password",
          passwordHint: "At least 6 characters",
          createButton: "Create account",
          signInButton: "Sign in",
          resetButton: "Send reset link",
          forgotPassword: "Forgot password?",
          backToSignin: "Back to sign in",
          orContinue: "Or continue with",
          google: "Google",
          apple: "Apple",
          facebook: "Facebook",
          showPassword: "Show password",
          hidePassword: "Hide password",
          passwordMismatch: "Passwords do not match.",
          passwordTooShort: "Password must be at least 6 characters.",
          signupVerify: "Account created! Check your email inbox to confirm your address before signing in.",
          signupDone: "Your account is ready and signed in.",
          signinDone: "Signed in successfully.",
          resetSent: "If an account exists for that email, a reset link has been sent.",
          signOut: "Sign out",
          signedOut: "Signed out.",
          signedInBadge: "Signed in",
          syncedNote: "Your profile details sync automatically with your store account.",
          unavailable: "Account service is currently unavailable. Please try again later.",
          providerNotEnabled: "Sign-in with {provider} is not activated on this store yet. You can create an account with email and password right now.",
          genericError: "Could not complete the request. Please check your details and try again.",
        },
        ar: {
          eyebrow: "حساب المتجر",
          createTitle: "أنشئ حسابك في المتجر",
          createSubtitle: "احفظ بياناتك مرة واحدة وادخل إلى حسابك من أي جهاز بسهولة.",
          signInTitle: "مرحباً بعودتك",
          signInSubtitle: "سجّل دخولك لمزامنة بيانات ملفك الشخصي ومراجعاتك.",
          resetTitle: "استعادة كلمة المرور",
          resetSubtitle: "أدخل بريدك الإلكتروني وسنرسل لك رابطاً لتعيين كلمة مرور جديدة.",
          tabSignup: "إنشاء حساب",
          tabSignin: "تسجيل الدخول",
          fullName: "الاسم الكامل",
          email: "البريد الإلكتروني",
          password: "كلمة مرور جديدة للمتجر",
          passwordSignin: "كلمة المرور",
          confirmPassword: "تأكيد كلمة المرور",
          passwordHint: "6 أحرف على الأقل",
          createButton: "إنشاء حساب جديد",
          signInButton: "تسجيل الدخول",
          resetButton: "إرسال رابط الاستعادة",
          forgotPassword: "نسيت كلمة المرور؟",
          backToSignin: "العودة لتسجيل الدخول",
          orContinue: "أو المتابعة عبر",
          google: "Google",
          apple: "Apple",
          facebook: "Facebook",
          showPassword: "إظهار كلمة المرور",
          hidePassword: "إخفاء كلمة المرور",
          passwordMismatch: "كلمتا المرور غير متطابقتين.",
          passwordTooShort: "يجب أن تكون كلمة المرور 6 أحرف على الأقل.",
          signupVerify: "تم إنشاء الحساب! تحقّق من بريدك الإلكتروني لتأكيد حسابك ثم سجّل الدخول.",
          signupDone: "تم إنشاء حسابك وتسجيل دخولك بنجاح.",
          signinDone: "تم تسجيل الدخول بنجاح.",
          resetSent: "إذا كان البريد مسجلاً لدينا، فقد أرسلنا رابط استعادة كلمة المرور.",
          signOut: "تسجيل الخروج",
          signedOut: "تم تسجيل الخروج.",
          signedInBadge: "متصل بحسابك",
          syncedNote: "تتزامن بيانات ملفك الشخصي تلقائياً مع حسابك في المتجر.",
          unavailable: "خدمة الحسابات غير متاحة حالياً. حاول مرة أخرى لاحقاً.",
          providerNotEnabled: "التسجيل عبر {provider} غير مفعّل في إعدادات المتجر بعد. يمكنك إنشاء حساب بالبريد الإلكتروني وكلمة المرور الآن.",
          genericError: "تعذّر إتمام العملية. تحقّق من البيانات وحاول مرة أخرى.",
        },
        fr: {
          eyebrow: "COMPTE BOUTIQUE",
          createTitle: "Créez votre compte",
          createSubtitle: "Enregistrez vos informations et accédez à votre profil sur tous vos appareils.",
          signInTitle: "Bon retour",
          signInSubtitle: "Connectez-vous pour synchroniser votre profil.",
          resetTitle: "Réinitialiser le mot de passe",
          resetSubtitle: "Entrez votre e-mail pour recevoir un lien de réinitialisation.",
          tabSignup: "Créer un compte",
          tabSignin: "Se connecter",
          fullName: "Nom complet",
          email: "Adresse e-mail",
          password: "Nouveau mot de passe",
          passwordSignin: "Mot de passe",
          confirmPassword: "Confirmer le mot de passe",
          passwordHint: "Au moins 6 caractères",
          createButton: "Créer un compte",
          signInButton: "Se connecter",
          resetButton: "Envoyer le lien",
          forgotPassword: "Mot de passe oublié ?",
          backToSignin: "Retour à la connexion",
          orContinue: "Ou continuer avec",
          google: "Google",
          apple: "Apple",
          facebook: "Facebook",
          showPassword: "Afficher",
          hidePassword: "Masquer",
          passwordMismatch: "Les mots de passe ne correspondent pas.",
          passwordTooShort: "Le mot de passe doit contenir au moins 6 caractères.",
          signupVerify: "Compte créé ! Vérifiez votre boîte e-mail pour confirmer votre adresse.",
          signupDone: "Votre compte est prêt et connecté.",
          signinDone: "Connexion réussie.",
          resetSent: "Un lien de réinitialisation a été envoyé si ce compte existe.",
          signOut: "Se déconnecter",
          signedOut: "Déconnecté.",
          signedInBadge: "Connecté",
          syncedNote: "Vos informations sont synchronisées avec votre compte.",
          unavailable: "Service de compte indisponible pour le moment.",
          providerNotEnabled: "La connexion via {provider} n'est pas encore activée. Utilisez votre e-mail et mot de passe.",
          genericError: "Impossible de terminer la demande. Veuillez réessayer.",
        },
        es: {
          eyebrow: "CUENTA DE LA TIENDA",
          createTitle: "Crea tu cuenta",
          createSubtitle: "Guarda tus datos una vez y accede a tu perfil desde cualquier dispositivo.",
          signInTitle: "Bienvenido de nuevo",
          signInSubtitle: "Inicia sesión para sincronizar tu perfil.",
          resetTitle: "Restablecer contraseña",
          resetSubtitle: "Introduce tu correo para recibir un enlace de restablecimiento.",
          tabSignup: "Crear cuenta",
          tabSignin: "Iniciar sesión",
          fullName: "Nombre completo",
          email: "Correo electrónico",
          password: "Nueva contraseña",
          passwordSignin: "Contraseña",
          confirmPassword: "Confirmar contraseña",
          passwordHint: "Mínimo 6 caracteres",
          createButton: "Crear cuenta",
          signInButton: "Iniciar sesión",
          resetButton: "Enviar enlace",
          forgotPassword: "¿Olvidaste tu contraseña?",
          backToSignin: "Volver a iniciar sesión",
          orContinue: "O continuar con",
          google: "Google",
          apple: "Apple",
          facebook: "Facebook",
          showPassword: "Mostrar",
          hidePassword: "Ocultar",
          passwordMismatch: "Las contraseñas no coinciden.",
          passwordTooShort: "La contraseña debe tener al menos 6 caracteres.",
          signupVerify: "¡Cuenta creada! Revisa tu correo para confirmar tu cuenta.",
          signupDone: "Tu cuenta está lista y conectada.",
          signinDone: "Sesión iniciada correctamente.",
          resetSent: "Si existe una cuenta con ese correo, enviamos el enlace.",
          signOut: "Cerrar sesión",
          signedOut: "Sesión cerrada.",
          signedInBadge: "Conectado",
          syncedNote: "Tu perfil se sincroniza automáticamente con tu cuenta.",
          unavailable: "El servicio de cuentas no está disponible ahora.",
          providerNotEnabled: "El acceso con {provider} aún no está activado. Puedes crear una cuenta con correo y contraseña.",
          genericError: "No se pudo completar la solicitud. Inténtalo de nuevo.",
        },
        zh: {
          eyebrow: "商店账户",
          createTitle: "创建您的商店账户",
          createSubtitle: "保存一次资料，随时在不同设备访问您的账户。",
          signInTitle: "欢迎回来",
          signInSubtitle: "登录以同步您的个人资料。",
          resetTitle: "重置密码",
          resetSubtitle: "输入您的邮箱，我们将发送重置链接。",
          tabSignup: "创建账户",
          tabSignin: "登录",
          fullName: "姓名",
          email: "电子邮箱",
          password: "新密码",
          passwordSignin: "密码",
          confirmPassword: "确认密码",
          passwordHint: "至少 6 个字符",
          createButton: "创建账户",
          signInButton: "登录",
          resetButton: "发送重置链接",
          forgotPassword: "忘记密码？",
          backToSignin: "返回登录",
          orContinue: "或使用以下方式继续",
          google: "Google",
          apple: "Apple",
          facebook: "Facebook",
          showPassword: "显示密码",
          hidePassword: "隐藏密码",
          passwordMismatch: "两次输入的密码不一致。",
          passwordTooShort: "密码至少需要 6 个字符。",
          signupVerify: "账户已创建！请查收邮件确认您的邮箱。",
          signupDone: "账户已创建并登录。",
          signinDone: "登录成功。",
          resetSent: "如果该邮箱已注册，重置链接已发送。",
          signOut: "退出登录",
          signedOut: "已退出登录。",
          signedInBadge: "已登录",
          syncedNote: "您的个人资料会自动同步到商店账户。",
          unavailable: "账户服务暂时不可用，请稍后再试。",
          providerNotEnabled: "暂未启用 {provider} 登录，您现在可以使用邮箱和密码注册。",
          genericError: "无法完成请求，请检查信息后重试。",
        },
      }[language] || {
        eyebrow: "STORE ACCOUNT",
        createTitle: "Create your WEEXEY account",
        createSubtitle: "Save your details once and access your profile across devices.",
        signInTitle: "Welcome back",
        signInSubtitle: "Sign in to sync your profile and reviews.",
        resetTitle: "Reset your password",
        resetSubtitle: "Enter your email and we will send a password reset link.",
        tabSignup: "Create account",
        tabSignin: "Sign in",
        fullName: "Full name",
        email: "Email address",
        password: "New password",
        passwordSignin: "Password",
        confirmPassword: "Confirm password",
        passwordHint: "At least 6 characters",
        createButton: "Create account",
        signInButton: "Sign in",
        resetButton: "Send reset link",
        forgotPassword: "Forgot password?",
        backToSignin: "Back to sign in",
        orContinue: "Or continue with",
        google: "Google",
        apple: "Apple",
        facebook: "Facebook",
        showPassword: "Show password",
        hidePassword: "Hide password",
        passwordMismatch: "Passwords do not match.",
        passwordTooShort: "Password must be at least 6 characters.",
        signupVerify: "Account created! Check your email inbox to confirm your address before signing in.",
        signupDone: "Your account is ready and signed in.",
        signinDone: "Signed in successfully.",
        resetSent: "If an account exists for that email, a reset link has been sent.",
        signOut: "Sign out",
        signedOut: "Signed out.",
        signedInBadge: "Signed in",
        syncedNote: "Your profile details sync automatically with your store account.",
        unavailable: "Account service is currently unavailable. Please try again later.",
        providerNotEnabled: "Sign-in with {provider} is not activated on this store yet. You can create an account with email and password right now.",
        genericError: "Could not complete the request. Please check your details and try again.",
      }
    );
  }

  async function syncAccountProfileFromSupabase(user) {
    const authClient = getReviewVoteAuthClient();
    if (!authClient || !user?.id) return;
    try {
      const { data } = await authClient
        .from("profiles")
        .select("full_name, phone, preferred_language")
        .eq("id", user.id)
        .maybeSingle();
      const current = store.getProfile();
      const metaName = user.user_metadata?.full_name || user.user_metadata?.name || "";
      const metaPhone = user.user_metadata?.phone || "";
      const metaCity = user.user_metadata?.city || "";
      store.setProfile({
        ...current,
        name: data?.full_name || current.name || metaName,
        email: user.email || current.email || "",
        phone: data?.phone || current.phone || metaPhone,
        city: current.city || metaCity,
      });
    } catch {
      // Ignore profile read errors
    }
  }

  async function initAccountAuth() {
    if (accountAuthInitialized) return;
    accountAuthInitialized = true;
    const authClient = getReviewVoteAuthClient();
    if (!authClient) return;
    try {
      const { data } = await authClient.auth.getSession();
      const sessionUser = data?.session?.user || null;
      if (sessionUser) {
        accountAuthUser = sessionUser;
        await syncAccountProfileFromSupabase(sessionUser);
        if (page === "account") renderAccount();
      }
      authClient.auth.onAuthStateChange(async (_event, session) => {
        const nextUser = session?.user || null;
        const changed = nextUser?.id !== accountAuthUser?.id;
        accountAuthUser = nextUser;
        if (nextUser) await syncAccountProfileFromSupabase(nextUser);
        if (changed && page === "account") renderAccount();
      });
    } catch {
      // Ignore auth initialization errors
    }
  }

  function renderAccountAuthSection(profile) {
    const ac = getAccountAuthCopy();
    const feedbackHtml = accountAuthMessage
      ? `<div class="form-feedback account-auth-feedback${accountAuthError ? " is-error" : " is-success"}" data-account-auth-feedback aria-live="polite">${escapeHtml(accountAuthMessage)}</div>`
      : `<div class="form-feedback account-auth-feedback" data-account-auth-feedback aria-live="polite"></div>`;

    if (accountAuthUser) {
      const displayName =
        accountAuthUser.user_metadata?.full_name ||
        accountAuthUser.user_metadata?.name ||
        profile.name ||
        accountAuthUser.email ||
        "WEEXEY";
      const initial = String(displayName).trim().charAt(0).toUpperCase() || "W";
      const provider = String(accountAuthUser.app_metadata?.provider || "email");
      const providerLabel =
        provider === "google" ? "Google" : provider === "apple" ? "Apple" : provider === "facebook" ? "Facebook" : ac.email;
      return `
        <section class="commerce-panel account-auth-panel is-signed-in" id="account-auth">
          <div class="account-signed-in-bar">
            <div class="account-signed-in-user">
              <span class="account-avatar-circle" aria-hidden="true">${escapeHtml(initial)}</span>
              <div>
                <div class="account-signed-in-badges">
                  <span class="account-status-pill">${icon("check-circle-2")}<span>${escapeHtml(ac.signedInBadge)}</span></span>
                  <span class="account-provider-pill">${escapeHtml(providerLabel)}</span>
                </div>
                <strong>${escapeHtml(displayName)}</strong>
                <small>${escapeHtml(accountAuthUser.email || "")}</small>
              </div>
            </div>
            <button class="commerce-button-secondary account-signout-btn" type="button" data-account-signout>${icon("log-out")}<span>${escapeHtml(ac.signOut)}</span></button>
          </div>
          <p class="account-auth-synced-note">${escapeHtml(ac.syncedNote)}</p>
          ${feedbackHtml}
          <form class="commerce-form account-signed-in-form" data-profile-form>
            <div class="commerce-form-grid">
              <label class="commerce-field">${t.fullName}<input name="name" autocomplete="name" value="${escapeHtml(profile.name || displayName)}" /></label>
              <label class="commerce-field">${t.email}<input name="email" type="email" autocomplete="email" value="${escapeHtml(profile.email || accountAuthUser.email || "")}" /></label>
              <label class="commerce-field">${t.phone}${renderPhoneInputGroup({ rawPhone: profile.phone, required: false, placeholder: "5xxxxxxxx" })}</label>
              <label class="commerce-field">${t.city}<input name="city" autocomplete="address-level2" placeholder="${language === "ar" ? "أدخل مدينتك" : "Enter your city"}" value="${escapeHtml(profile.city || "")}" /></label>
            </div>
            <div class="form-feedback" data-profile-feedback aria-live="polite"></div>
            <button class="commerce-button" type="submit">${t.saveProfile}</button>
          </form>
        </section>
      `;
    }

    const googleIcon = `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#EA4335" d="M12 10.2v3.9h5.5c-.24 1.25-.96 2.31-2.04 3.02l3.3 2.56c1.92-1.77 3.04-4.38 3.04-7.48 0-.72-.06-1.42-.19-2.08H12z"/><path fill="#4285F4" d="M12 22c2.75 0 5.06-.91 6.75-2.46l-3.3-2.56c-.91.61-2.08.98-3.45.98-2.65 0-4.9-1.79-5.7-4.2H2.89v2.64A10.19 10.19 0 0 0 12 22z"/><path fill="#FBBC05" d="M6.3 13.76A6.14 6.14 0 0 1 5.98 12c0-.61.11-1.2.32-1.76V7.6H2.89A10.19 10.19 0 0 0 1.8 12c0 1.64.39 3.19 1.09 4.4l3.41-2.64z"/><path fill="#34A853" d="M12 6.04c1.5 0 2.84.52 3.9 1.53l2.92-2.92C17.05 2.99 14.74 2 12 2A10.19 10.19 0 0 0 2.89 7.6l3.41 2.64C7.1 7.83 9.35 6.04 12 6.04z"/></svg>`;
    const appleIcon = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.37 12.64c-.02-2.16 1.77-3.2 1.85-3.25-1.01-1.48-2.58-1.68-3.13-1.7-1.32-.14-2.6.78-3.28.78-.68 0-1.72-.76-2.83-.74-1.45.02-2.8.85-3.54 2.15-1.52 2.63-.39 6.53 1.08 8.66.72 1.04 1.58 2.21 2.71 2.17 1.09-.04 1.5-.7 2.82-.7 1.31 0 1.68.7 2.83.68 1.17-.02 1.91-1.06 2.62-2.11.83-1.21 1.17-2.38 1.19-2.44-.03-.01-2.29-.88-2.32-3.5zM14.2 6.27c.6-.73 1-1.73.89-2.74-.86.04-1.91.57-2.53 1.3-.55.64-1.03 1.66-.9 2.64.96.07 1.94-.49 2.54-1.2z"/></svg>`;
    const facebookIcon = `<svg viewBox="0 0 24 24" fill="#1877F2" aria-hidden="true"><path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.91h2.54V9.84c0-2.52 1.5-3.91 3.78-3.91 1.1 0 2.24.2 2.24.2v2.47h-1.26c-1.24 0-1.63.78-1.63 1.57v1.89h2.78l-.44 2.91h-2.34V22c4.78-.76 8.43-4.92 8.43-9.94z"/></svg>`;

    const isSignup = accountAuthMode === "signup";
    const isReset = accountAuthMode === "reset";
    const heading = isReset ? ac.resetTitle : isSignup ? ac.createTitle : ac.signInTitle;
    const subtitle = isReset ? ac.resetSubtitle : isSignup ? ac.createSubtitle : ac.signInSubtitle;

    const formMarkup = isReset
      ? `
        <form class="commerce-form account-auth-form" data-account-reset-form>
          <label class="commerce-field">${escapeHtml(ac.email)}<input name="email" type="email" autocomplete="email" required value="${escapeHtml(profile.email || "")}" /></label>
          ${feedbackHtml}
          <div class="account-auth-actions">
            <button class="commerce-button" type="submit">${escapeHtml(ac.resetButton)}</button>
            <button class="account-link-btn" type="button" data-account-auth-mode="signin">${escapeHtml(ac.backToSignin)}</button>
          </div>
        </form>
      `
      : isSignup
        ? `
          <form class="commerce-form account-auth-form" data-account-signup-form>
            <div class="commerce-form-grid">
              <label class="commerce-field">${escapeHtml(ac.fullName)}<input name="full_name" autocomplete="name" required value="${escapeHtml(profile.name || "")}" /></label>
              <label class="commerce-field">${escapeHtml(ac.email)}<input name="email" type="email" autocomplete="email" required value="${escapeHtml(profile.email || "")}" /></label>
              <label class="commerce-field">${t.phone}${renderPhoneInputGroup({ rawPhone: profile.phone, required: false, placeholder: "5xxxxxxxx" })}</label>
              <label class="commerce-field">${t.city}<input name="city" autocomplete="address-level2" placeholder="${language === "ar" ? "أدخل مدينتك" : "Enter your city"}" value="${escapeHtml(profile.city || "")}" /></label>
              <label class="commerce-field">
                <span>${escapeHtml(ac.password)}</span>
                <div class="account-password-wrap">
                  <input name="password" type="password" autocomplete="new-password" minlength="6" required placeholder="${escapeHtml(ac.passwordHint)}" />
                  <button class="account-password-toggle" type="button" data-toggle-password aria-label="${escapeHtml(ac.showPassword)}">${icon("eye")}</button>
                </div>
              </label>
              <label class="commerce-field">
                <span>${escapeHtml(ac.confirmPassword)}</span>
                <div class="account-password-wrap">
                  <input name="confirm_password" type="password" autocomplete="new-password" minlength="6" required placeholder="${escapeHtml(ac.passwordHint)}" />
                  <button class="account-password-toggle" type="button" data-toggle-password aria-label="${escapeHtml(ac.showPassword)}">${icon("eye")}</button>
                </div>
              </label>
            </div>
            ${feedbackHtml}
            <button class="commerce-button" type="submit">${escapeHtml(ac.createButton)}</button>
          </form>
        `
        : `
          <form class="commerce-form account-auth-form" data-account-signin-form>
            <div class="commerce-form-grid">
              <label class="commerce-field">${escapeHtml(ac.email)}<input name="email" type="email" autocomplete="email" required value="${escapeHtml(profile.email || "")}" /></label>
              <label class="commerce-field">
                <span class="account-password-label-row">
                  <span>${escapeHtml(ac.passwordSignin)}</span>
                  <button class="account-link-btn" type="button" data-account-auth-mode="reset">${escapeHtml(ac.forgotPassword)}</button>
                </span>
                <div class="account-password-wrap">
                  <input name="password" type="password" autocomplete="current-password" required />
                  <button class="account-password-toggle" type="button" data-toggle-password aria-label="${escapeHtml(ac.showPassword)}">${icon("eye")}</button>
                </div>
              </label>
            </div>
            ${feedbackHtml}
            <button class="commerce-button" type="submit">${escapeHtml(ac.signInButton)}</button>
          </form>
        `;

    return `
      <section class="commerce-panel account-auth-panel" id="account-auth">
        <div class="account-auth-head">
          <div>
            <span class="commerce-eyebrow">${escapeHtml(ac.eyebrow)}</span>
            <h2>${escapeHtml(heading)}</h2>
            <p>${escapeHtml(subtitle)}</p>
          </div>
          <div class="account-auth-tabs" role="tablist" aria-label="${escapeHtml(ac.eyebrow)}">
            <button type="button" class="account-auth-tab${isSignup ? " is-active" : ""}" data-account-auth-mode="signup" role="tab" aria-selected="${isSignup}">${escapeHtml(ac.tabSignup)}</button>
            <button type="button" class="account-auth-tab${!isSignup ? " is-active" : ""}" data-account-auth-mode="signin" role="tab" aria-selected="${!isSignup}">${escapeHtml(ac.tabSignin)}</button>
          </div>
        </div>
        ${formMarkup}
        <div class="account-oauth-divider"><span>${escapeHtml(ac.orContinue)}</span></div>
        <div class="account-oauth-grid">
          <button class="account-oauth-btn is-google" type="button" data-oauth-provider="google">${googleIcon}<span>${escapeHtml(ac.google)}</span></button>
          <button class="account-oauth-btn is-apple" type="button" data-oauth-provider="apple">${appleIcon}<span>${escapeHtml(ac.apple)}</span></button>
          <button class="account-oauth-btn is-facebook" type="button" data-oauth-provider="facebook">${facebookIcon}<span>${escapeHtml(ac.facebook)}</span></button>
        </div>
      </section>
    `;
  }

  function getAccountEditorialCopy() {
    const map = {
      en: {
        titles: {
          accountGuest: "One account. Every device.",
          accountUser: "Welcome back.",
          settings: "Tailored to your rhythm.",
          orders: "Every order, tracked live.",
        },
        subtitles: {
          accountGuest: "Create your WEEXEY ID for faster checkout, synced preferences, and protected orders.",
          accountUser: "Your WEEXEY profile, security details, and preferences are synced automatically.",
          settings: "Control how WEEXEY communicates with you about deliveries, releases, and private offers.",
          orders: "Review recent purchases, check delivery progress, or open the full tracking center.",
        },
        settingsSubtitle: "Choose which notifications and updates you want to receive.",
        ordersSubtitle: "Your latest WEEXEY purchases and live delivery status.",
        viewOrder: "Track order",
        trust: [
          { icon: "shield-check", label: "2-Year Warranty" },
          { icon: "rotate-ccw", label: "7-Day Returns" },
          { icon: "lock", label: "Encrypted Sync" },
        ],
        supportCta: "24/7 Concierge & Support",
      },
      ar: {
        titles: {
          accountGuest: "حساب واحد. لكل أجهزتك.",
          accountUser: "أهلاً بعودتك.",
          settings: "تجربة مصممة على مقاسك.",
          orders: "كل طلب، بتتبع فوري.",
        },
        subtitles: {
          accountGuest: "أنشئ حسابك في WEEXEY لإتمام الطلب بسرعة، ومزامنة بياناتك، وحماية مشترياتك.",
          accountUser: "ملفك الشخصي وتفضيلاتك وسجل طلباتك متزامنة تلقائياً عبر جميع أجهزتك.",
          settings: "تحكّم بطريقة تواصل WEEXEY معك حول حالة الشحن والإصدارات الجديدة والعروض الخاصة.",
          orders: "راجع مشترياتك الأخيرة وتابع حالة التوصيل أو افتح مركز الطلبات الكامل.",
        },
        settingsSubtitle: "اختر الإشعارات والتحديثات التي ترغب في استقبالها.",
        ordersSubtitle: "أحدث مشترياتك في WEEXEY وحالة الشحن المباشرة.",
        viewOrder: "تتبع الطلب",
        trust: [
          { icon: "shield-check", label: "ضمان سنتين" },
          { icon: "rotate-ccw", label: "استرجاع 7 أيام" },
          { icon: "lock", label: "مزامنة مشفرة" },
        ],
        supportCta: "خدمة العملاء والدعم 24/7",
      },
      fr: {
        titles: {
          accountGuest: "Un compte. Tous vos appareils.",
          accountUser: "Bon retour.",
          settings: "Adapté à votre rythme.",
          orders: "Chaque commande, suivie en direct.",
        },
        subtitles: {
          accountGuest: "Créez votre compte WEEXEY pour commander plus vite et synchroniser vos préférences.",
          accountUser: "Votre profil et vos préférences sont synchronisés automatiquement.",
          settings: "Choisissez comment WEEXEY vous informe des livraisons et nouveautés.",
          orders: "Consultez vos achats récents ou ouvrez le centre de suivi complet.",
        },
        settingsSubtitle: "Choisissez les notifications que vous souhaitez recevoir.",
        ordersSubtitle: "Vos derniers achats WEEXEY et leur statut de livraison.",
        viewOrder: "Suivre",
        trust: [
          { icon: "shield-check", label: "Garantie 2 ans" },
          { icon: "rotate-ccw", label: "Retours 7 jours" },
          { icon: "lock", label: "Sync chiffrée" },
        ],
        supportCta: "Support & Conciergerie 24/7",
      },
      es: {
        titles: {
          accountGuest: "Una cuenta. Todos tus dispositivos.",
          accountUser: "Bienvenido de nuevo.",
          settings: "A tu medida.",
          orders: "Cada pedido, en vivo.",
        },
        subtitles: {
          accountGuest: "Crea tu cuenta WEEXEY para comprar más rápido y sincronizar tus preferencias.",
          accountUser: "Tu perfil y preferencias se sincronizan automáticamente.",
          settings: "Controla las notificaciones sobre envíos, lanzamientos y ofertas.",
          orders: "Revisa tus compras recientes o abre el centro completo de pedidos.",
        },
        settingsSubtitle: "Elige qué notificaciones y avisos deseas recibir.",
        ordersSubtitle: "Tus compras recientes en WEEXEY y su estado de entrega.",
        viewOrder: "Rastrear",
        trust: [
          { icon: "shield-check", label: "Garantía 2 años" },
          { icon: "rotate-ccw", label: "Devolución 7 días" },
          { icon: "lock", label: "Sync cifrada" },
        ],
        supportCta: "Soporte y Garantía 24/7",
      },
      zh: {
        titles: {
          accountGuest: "一个账户，畅联全设备。",
          accountUser: "欢迎回来。",
          settings: "按您的节奏定制。",
          orders: "每一笔订单，实时追踪。",
        },
        subtitles: {
          accountGuest: "创建 WEEXEY 账户，享受极速结账、跨设备同步与购物保障。",
          accountUser: "您的个人资料与偏好设置已自动跨设备同步。",
          settings: "自定义您希望接收的物流通知与专属优惠提醒。",
          orders: "查看近期订单和配送进度，或前往完整订单中心。",
        },
        settingsSubtitle: "选择您希望接收的通知和提醒。",
        ordersSubtitle: "您在 WEEXEY 的近期购买记录与配送状态。",
        viewOrder: "追踪订单",
        trust: [
          { icon: "shield-check", label: "2年官方质保" },
          { icon: "rotate-ccw", label: "7天无忧退换" },
          { icon: "lock", label: "加密云同步" },
        ],
        supportCta: "24/7 专属客服与质保",
      },
    };
    return map[language] || map.en;
  }

  function renderAccount() {
    initAccountAuth();
    if (!accountAuthInitialized || !["account", "settings", "orders"].includes(accountActiveSection)) {
      const hash = String(window.location.hash || "").replace("#", "");
      if (hash === "settings" || hash === "orders") accountActiveSection = hash;
      else accountActiveSection = "account";
    }
    const profile = store.getProfile();
    const settings = store.getSettings();
    const orders = store.getOrders();
    const oc = getOrdersCopy();
    const ec = getAccountEditorialCopy();

    const activeHeadline =
      accountActiveSection === "settings"
        ? ec.titles.settings
        : accountActiveSection === "orders"
          ? ec.titles.orders
          : accountAuthUser
            ? ec.titles.accountUser
            : ec.titles.accountGuest;

    const activeSubtitle =
      accountActiveSection === "settings"
        ? ec.subtitles.settings
        : accountActiveSection === "orders"
          ? ec.subtitles.orders
          : accountAuthUser
            ? ec.subtitles.accountUser
            : ec.subtitles.accountGuest;

    const trustMarkup = ec.trust
      .map(
        (item) => `
          <span class="account-editorial-trust-item">
            ${icon(item.icon)}
            <span>${escapeHtml(item.label)}</span>
          </span>
        `,
      )
      .join("");

    const orderMarkup = orders.length
      ? `<div class="account-editorial-orders-list">${orders
          .map((order) => {
            const statusInfo = getStatusBadgeInfo(order.status, oc);
            return `
              <a class="account-editorial-order-card" href="/orders.html">
                <div class="account-editorial-order-main">
                  <div class="account-editorial-order-top">
                    <strong class="account-editorial-order-id">#${escapeHtml(order.id)}</strong>
                    <span class="order-status-pill ${statusInfo.className}">
                      <span class="status-pill-dot" aria-hidden="true"></span>
                      <span>${escapeHtml(statusInfo.label)}</span>
                    </span>
                  </div>
                  <div class="account-editorial-order-meta">
                    <span>${escapeHtml(formatOrderDateDisplay(order))}</span>
                    <span aria-hidden="true">·</span>
                    <span>${(order.items || []).length} ${t.items}</span>
                  </div>
                </div>
                <div class="account-editorial-order-right">
                  <strong class="account-editorial-order-price">${money(order.total)}</strong>
                  <span class="account-editorial-order-cta">${escapeHtml(ec.viewOrder)} ${icon("arrow-up-right")}</span>
                </div>
              </a>
            `;
          })
          .join("")}</div>`
      : `<div class="commerce-empty">${icon("package-open")}<h2>${t.noOrders}</h2><p>${t.noOrdersNote}</p></div>`;

    const workspaceContent =
      accountActiveSection === "settings"
        ? `
          <section class="commerce-panel account-workspace-panel" id="settings">
            <div class="account-workspace-head">
              <span class="commerce-eyebrow">${escapeHtml(t.settings)}</span>
              <h2>${escapeHtml(t.settings)}</h2>
              <p>${escapeHtml(ec.settingsSubtitle)}</p>
            </div>
            <form class="account-editorial-settings-form" data-settings-form>
              <label class="settings-row">
                <span>${t.updates}<small>${t.updatesNote}</small></span>
                <input type="checkbox" class="account-luxury-switch" name="orderUpdates" ${settings.orderUpdates ? "checked" : ""} />
              </label>
              <label class="settings-row">
                <span>${t.offers}<small>${t.offersNote}</small></span>
                <input type="checkbox" class="account-luxury-switch" name="offers" ${settings.offers ? "checked" : ""} />
              </label>
              <div class="form-feedback" data-settings-feedback aria-live="polite"></div>
              <button class="commerce-button account-luxury-submit" type="submit">${t.saveSettings}</button>
            </form>
          </section>
        `
        : accountActiveSection === "orders"
          ? `
            <section class="commerce-panel account-workspace-panel" id="orders">
              <div class="account-workspace-head is-split">
                <div>
                  <span class="commerce-eyebrow">${escapeHtml(oc.title)}</span>
                  <h2>${escapeHtml(t.orders)}</h2>
                  <p>${escapeHtml(ec.ordersSubtitle)}</p>
                </div>
                <a class="commerce-button account-orders-full-btn" href="/orders.html">${icon("package")}<span>${escapeHtml(oc.openOrdersPage)}</span></a>
              </div>
              ${orderMarkup}
            </section>
          `
          : renderAccountAuthSection(profile);

    root.innerHTML = `
      <div class="account-editorial-shell">
        <aside class="account-editorial-brand">
          <div class="account-editorial-brand-top">
            <span class="account-editorial-eyebrow">${t.eyebrow}</span>
            <h1>${escapeHtml(activeHeadline)}</h1>
            <p class="account-editorial-lead">${escapeHtml(activeSubtitle)}</p>
          </div>

          <nav class="account-editorial-nav" role="tablist" aria-label="${escapeHtml(t.account)}">
            <button type="button" class="account-editorial-tab${accountActiveSection === "account" ? " is-active" : ""}" data-account-section-tab="account" role="tab" aria-selected="${accountActiveSection === "account"}">
              <span class="account-editorial-tab-left">${icon("user")}<span>${t.account}</span></span>
              <span class="account-editorial-tab-dot" aria-hidden="true"></span>
            </button>
            <button type="button" class="account-editorial-tab${accountActiveSection === "settings" ? " is-active" : ""}" data-account-section-tab="settings" role="tab" aria-selected="${accountActiveSection === "settings"}">
              <span class="account-editorial-tab-left">${icon("sliders-horizontal")}<span>${t.settings}</span></span>
              <span class="account-editorial-tab-dot" aria-hidden="true"></span>
            </button>
            <button type="button" class="account-editorial-tab${accountActiveSection === "orders" ? " is-active" : ""}" data-account-section-tab="orders" role="tab" aria-selected="${accountActiveSection === "orders"}">
              <span class="account-editorial-tab-left">${icon("package")}<span>${t.orders}</span></span>
              <span class="account-editorial-tab-count">${orders.length}</span>
            </button>
            <a class="account-editorial-tab is-external" href="/orders.html">
              <span class="account-editorial-tab-left">${icon("external-link")}<span>${oc.title}</span></span>
              ${icon("arrow-up-right")}
            </a>
          </nav>

          <div class="account-editorial-brand-foot">
            <div class="account-editorial-trust">${trustMarkup}</div>
            <a class="account-editorial-support" href="/support.html">
              <span>${escapeHtml(ec.supportCta)}</span>
              ${icon("arrow-up-right")}
            </a>
          </div>
        </aside>

        <section class="account-editorial-workspace" aria-live="polite">
          <div class="account-editorial-workspace-inner">
            ${workspaceContent}
          </div>
        </section>
      </div>
    `;
    window.lucide?.createIcons({ attrs: { "aria-hidden": "true" } });
  }

  function renderCategories() {
    const copy = {
      en: {
        title: "Explore our catalogs.",
        label: "Product catalogs",
        intro: "Browse by category and discover the technology that fits your day.",
        browse: "Browse the collection",
        products: "Products",
        all: "Shop all products",
        description: "Explore the products in this collection.",
        empty: "No catalogs are available right now.",
        emptyNote: "Please check back later or contact our team for help.",
        imageError: "Image unavailable",
      },
      ar: {
        title: "استكشف كتالوجاتنا.",
        label: "كتالوجات المنتجات",
        intro: "تصفّح أقسامنا واكتشف التقنية التي تناسب يومك، من مكان واحد.",
        browse: "استكشف المجموعة",
        products: "المنتجات",
        all: "تسوّق كل المنتجات",
        description: "اكتشف المنتجات المتاحة ضمن هذه المجموعة.",
        empty: "لا توجد كتالوجات متاحة حالياً.",
        emptyNote: "تفضّل بزيارتنا لاحقاً، أو تواصل مع فريقنا للمساعدة.",
        imageError: "الصورة غير متاحة",
      },
      fr: {
        title: "Explorez nos catalogues.",
        label: "Catalogues produits",
        intro: "Parcourez nos catégories et trouvez la technologie adaptée à votre quotidien.",
        browse: "Explorer la collection",
        products: "Produits",
        all: "Voir tous les produits",
        description: "Découvrez les produits de cette collection.",
        empty: "Aucun catalogue n'est disponible pour le moment.",
        emptyNote: "Revenez plus tard ou contactez notre équipe.",
        imageError: "Image indisponible",
      },
      es: {
        title: "Explora nuestros catálogos.",
        label: "Catálogos de productos",
        intro: "Explora nuestras categorías y encuentra la tecnología que encaja con tu día.",
        browse: "Explorar la colección",
        products: "Productos",
        all: "Ver todos los productos",
        description: "Descubre los productos de esta colección.",
        empty: "No hay catálogos disponibles en este momento.",
        emptyNote: "Vuelve más tarde o contacta con nuestro equipo.",
        imageError: "Imagen no disponible",
      },
      zh: {
        title: "探索我们的产品目录。",
        label: "产品目录",
        intro: "按分类浏览，发现适合你日常生活的科技产品。",
        browse: "探索此系列",
        products: "产品",
        all: "选购全部产品",
        description: "探索此系列中的产品。",
        empty: "目前没有可用的产品目录。",
        emptyNote: "请稍后再来，或联系我们的团队。",
        imageError: "图片暂不可用",
      },
    }[language];
    root.innerHTML = `<div class="catalogs-page">
      <nav class="catalogs-breadcrumb" aria-label="${copy.label}"><a href="/">${t.home}</a><span aria-hidden="true">/</span><span aria-current="page">${copy.label}</span></nav>
      <section class="catalogs-intro">
        <div><span class="commerce-eyebrow">${copy.label}</span><h1>${copy.title}</h1><p>${copy.intro}</p></div>
        <a class="catalogs-all-link" href="/products.html">${copy.all}<i data-lucide="arrow-right" aria-hidden="true"></i></a>
      </section>
      <div data-catalog-explorer></div>
    </div>`;
    document.querySelector('meta[name="description"]').content = copy.intro;
    window.mountCatalogExplorer(root.querySelector("[data-catalog-explorer]"), copy, language);
  }

  function getSupportCopy() {
    const copy = {
      en: {
        intro: "Straightforward guidance on ordering, delivery, payment, returns, and contacting our team.",
        trustOrder: "Orders reach our store", trustOrderText: "Checkout details are submitted to WEEXEY for order processing.",
        trustPayment: "Pay when it arrives", trustPaymentText: "Choose cash or card on delivery. Online card payment is not offered here.",
        trustDelivery: "Delivery costs shown upfront", trustDeliveryText: "Review the delivery fee and order total before confirming.",
        trustReturns: "After-sales policies", trustReturnsText: "Eligible items may be requested for return within 7 days; products include a 2-year manufacturing-defect warranty.",
        flowTitle: "How ordering works", flowOne: "Choose your items", flowOneText: "Browse the catalog and add the products you want to your bag.",
        flowTwo: "Confirm your details", flowTwoText: "Enter your delivery information and review the full order total at checkout.",
        flowThree: "Pay on delivery", flowThreeText: "Pay the courier by cash or card when your order arrives.",
        deliveryBody: "Standard delivery usually takes 1–2 business days. Timing may vary by destination.",
        paymentBody: "Payment is collected when the order arrives. Select cash or card on delivery at checkout; this storefront does not request online card details.",
        returnsBody: "You can request a return within 7 days of delivery for eligible items in their original condition. Products include a 2-year warranty against manufacturing defects; accidental damage and normal wear are not covered.",
        accountBody: "For help with an existing order, include its order number and the contact details used at checkout. Never send passwords or payment card details in a support message.",
        faqDeliveryAnswer: "Standard delivery usually takes 1–2 business days. Timing can vary by destination; the delivery fee for your order is shown at checkout.",
        faqReturnAnswer: "Contact us within 7 days of receiving an eligible item and keep it with its accessories in original condition. Our team can guide you through the request.",
        faqWarrantyAnswer: "The 2-year warranty covers manufacturing defects. Accidental damage and normal wear are not included.",
        faqPaymentAnswer: "Choose cash or card on delivery during checkout. Payment is collected by the courier when the order arrives.",
        faqAccountAnswer: "Your order details are submitted to the store when you check out. Include your order number when contacting us about it.",
        faqContactAnswer: "Use the form below to send a message to our support system. A confirmation appears when your message is saved.",
        termsBody: "Prices, availability, and delivery charges may change before an order is submitted. Review the products, any discount, delivery fee, and final total shown at checkout before confirming. Orders are submitted to the store for processing. Payment is collected on delivery. Returns and warranty requests are handled according to the policies stated on this page and the product's eligibility.",
        privacyBody: "Information entered at checkout is sent to the store to process your order. Messages submitted through this form are saved in the store's support system. Your cart, profile, preferences, and wishlist may be stored in this browser. This storefront does not request online card details; please do not include passwords or card information in messages.",
        contactIntro: "Send a message using the form and it will be submitted to our support team.",
        contactPrivacy: "Your message and contact details are saved so the team can review your request.",
        noContactChannels: "Direct phone and email details are not currently available. Please use the message form.",
        searchLabel: "Find your answer",
        searchPlaceholder: "Try delivery, warranty, or payment",
        searchClear: "Clear search",
        searchResults: "Results: {count}",
        noSearchResults: "No matching answers. Try another word, or use the contact form below.",
        policiesLabel: "The details, made clear.",
        helpHeading: "Still need a hand?",
        contactHelp: "For an existing order, keep your order number handy. Never share passwords or payment card details.",
      },
      ar: {
        intro: "إرشادات واضحة لإتمام الطلب والتوصيل والدفع والاسترجاع والتواصل مع فريقنا.",
        trustOrder: "طلباتك تصل إلى المتجر", trustOrderText: "تُرسل بيانات الطلب عند إتمام الشراء إلى WEEXEY لمعالجته.",
        trustPayment: "ادفع عند الاستلام", trustPaymentText: "اختر الدفع نقداً أو بالبطاقة عند الاستلام. لا نطلب دفعاً إلكترونياً بالبطاقة هنا.",
        trustDelivery: "رسوم التوصيل واضحة", trustDeliveryText: "راجع رسوم التوصيل والإجمالي قبل تأكيد الطلب.",
        trustReturns: "سياسات ما بعد الشراء", trustReturnsText: "يمكن طلب استرجاع المنتجات المؤهلة خلال 7 أيام، وتشمل المنتجات ضماناً لمدة سنتين ضد عيوب التصنيع.",
        flowTitle: "كيف يتم الطلب؟", flowOne: "اختر منتجاتك", flowOneText: "تصفح المنتجات وأضف ما ترغب به إلى سلة التسوق.",
        flowTwo: "أكد بياناتك", flowTwoText: "أدخل معلومات التوصيل وراجع إجمالي الطلب قبل تأكيده.",
        flowThree: "ادفع عند الاستلام", flowThreeText: "ادفع للمندوب نقداً أو بالبطاقة عند وصول طلبك.",
        deliveryBody: "يصل التوصيل المعتاد غالباً خلال يوم إلى يومي عمل، وقد تختلف المدة بحسب الوجهة.",
        paymentBody: "يتم تحصيل المبلغ عند وصول الطلب. اختر الدفع نقداً أو بالبطاقة عند الاستلام؛ لا يطلب المتجر بيانات البطاقة للدفع الإلكتروني.",
        returnsBody: "يمكنك طلب استرجاع المنتجات المؤهلة خلال 7 أيام من الاستلام وبحالتها الأصلية. تشمل المنتجات ضماناً لمدة سنتين ضد عيوب التصنيع، ولا يشمل التلف العرضي أو الاستهلاك المعتاد.",
        accountBody: "للمساعدة بشأن طلب قائم، أرفق رقم الطلب وبيانات التواصل المستخدمة عند الشراء. لا ترسل كلمات المرور أو بيانات البطاقة في رسائل الدعم.",
        faqDeliveryAnswer: "يصل التوصيل المعتاد غالباً خلال يوم إلى يومي عمل، وقد تختلف المدة بحسب الوجهة. تظهر رسوم توصيل طلبك عند إتمام الشراء.",
        faqReturnAnswer: "تواصل معنا خلال 7 أيام من استلام المنتج المؤهل، مع الحفاظ عليه وملحقاته بحالتها الأصلية. سيساعدك فريقنا في معرفة الخطوات.",
        faqWarrantyAnswer: "يغطي الضمان لمدة سنتين عيوب التصنيع، ولا يشمل التلف العرضي أو الاستهلاك المعتاد.",
        faqPaymentAnswer: "اختر الدفع نقداً أو بالبطاقة عند الاستلام أثناء إتمام الطلب. يحصّل المندوب المبلغ عند وصول الطلب.",
        faqAccountAnswer: "تُرسل بيانات طلبك إلى المتجر عند إتمام الشراء. أرفق رقم الطلب عند التواصل بشأنه.",
        faqContactAnswer: "استخدم النموذج أدناه لإرسال رسالة إلى نظام دعم المتجر. ستظهر رسالة تأكيد بعد حفظها.",
        termsBody: "قد تتغير الأسعار والتوفر ورسوم التوصيل قبل إرسال الطلب. راجع المنتجات وأي خصم ورسوم التوصيل والإجمالي النهائي الظاهر عند إتمام الشراء قبل التأكيد. تُرسل الطلبات إلى المتجر لمعالجتها، ويُحصّل المبلغ عند الاستلام. تتم معالجة طلبات الاسترجاع والضمان وفق السياسات الموضحة هنا وأهلية المنتج.",
        privacyBody: "تُرسل البيانات التي تدخلها عند إتمام الشراء إلى المتجر لمعالجة طلبك. وتُحفظ الرسائل المرسلة عبر النموذج في نظام دعم المتجر. قد تُحفظ سلتك وملفك الشخصي وتفضيلاتك ومفضلتك في هذا المتصفح. لا يطلب المتجر بيانات بطاقة للدفع الإلكتروني؛ يرجى عدم تضمين كلمات المرور أو بيانات البطاقة في الرسائل.",
        contactIntro: "أرسل رسالتك عبر النموذج لتصل إلى فريق الدعم.",
        contactPrivacy: "تُحفظ رسالتك وبيانات التواصل ليتمكن الفريق من مراجعة طلبك.",
        noContactChannels: "بيانات الهاتف والبريد المباشر غير متاحة حالياً. يرجى استخدام نموذج الرسائل.",
        searchLabel: "ابحث عن إجابتك",
        searchPlaceholder: "جرّب التوصيل أو الضمان أو الدفع",
        searchClear: "مسح البحث",
        searchResults: "نتائج البحث: {count}",
        noSearchResults: "لم نجد إجابة مطابقة. جرّب كلمة أخرى، أو استخدم نموذج التواصل أدناه.",
        policiesLabel: "كل التفاصيل، بوضوح.",
        helpHeading: "تحتاج مساعدة إضافية؟",
        contactHelp: "إذا كان استفسارك عن طلب قائم، جهّز رقم الطلب. لا تشارك كلمات المرور أو بيانات بطاقات الدفع.",
      },
      fr: {
        intro: "Des informations claires sur les commandes, la livraison, le paiement, les retours et notre équipe.",
        trustOrder: "Commandes transmises au magasin", trustOrderText: "Les informations de commande sont envoyées à WEEXEY pour traitement.",
        trustPayment: "Paiement à la livraison", trustPaymentText: "Payez en espèces ou par carte à la livraison. Aucun paiement par carte en ligne n'est proposé ici.",
        trustDelivery: "Frais affichés à l'avance", trustDeliveryText: "Consultez les frais de livraison et le total avant de confirmer.",
        trustReturns: "Politiques après-vente", trustReturnsText: "Le retour des articles éligibles peut être demandé sous 7 jours ; les produits bénéficient d'une garantie de 2 ans contre les défauts de fabrication.",
        flowTitle: "Comment commander", flowOne: "Choisissez vos articles", flowOneText: "Parcourez le catalogue et ajoutez les produits souhaités au panier.",
        flowTwo: "Confirmez vos coordonnées", flowTwoText: "Saisissez vos informations de livraison et vérifiez le total à la commande.",
        flowThree: "Payez à la livraison", flowThreeText: "Réglez le livreur en espèces ou par carte à l'arrivée de votre commande.",
        deliveryBody: "La livraison standard prend généralement 1 à 2 jours ouvrables. Le délai peut varier selon la destination.",
        paymentBody: "Le paiement est perçu à l'arrivée de la commande. Choisissez les espèces ou la carte à la livraison ; ce site ne demande pas de données de carte en ligne.",
        returnsBody: "Vous pouvez demander le retour d'un article éligible sous 7 jours après réception, dans son état d'origine. Les produits bénéficient d'une garantie de 2 ans contre les défauts de fabrication ; les dommages accidentels et l'usure normale ne sont pas couverts.",
        accountBody: "Pour une question sur une commande, indiquez son numéro et les coordonnées utilisées lors de l'achat. N'envoyez jamais de mot de passe ni de données de carte au support.",
        faqDeliveryAnswer: "La livraison standard prend généralement 1 à 2 jours ouvrables. Le délai peut varier selon la destination ; les frais sont affichés au paiement.",
        faqReturnAnswer: "Contactez-nous sous 7 jours après réception d'un article éligible et conservez-le avec ses accessoires dans son état d'origine. Notre équipe vous guidera.",
        faqWarrantyAnswer: "La garantie de 2 ans couvre les défauts de fabrication, mais pas les dommages accidentels ni l'usure normale.",
        faqPaymentAnswer: "Choisissez les espèces ou la carte à la livraison lors de la commande. Le livreur perçoit le paiement à l'arrivée.",
        faqAccountAnswer: "Les informations de commande sont transmises au magasin lors du paiement. Indiquez le numéro de commande pour toute question.",
        faqContactAnswer: "Utilisez le formulaire ci-dessous pour envoyer un message à notre support. Une confirmation s'affiche une fois le message enregistré.",
        termsBody: "Les prix, la disponibilité et les frais de livraison peuvent changer avant l'envoi d'une commande. Vérifiez les articles, les remises, les frais et le total affichés avant de confirmer. Les commandes sont transmises au magasin pour traitement et le paiement est perçu à la livraison. Les demandes de retour et de garantie suivent les politiques indiquées ici et l'éligibilité du produit.",
        privacyBody: "Les informations saisies lors de la commande sont transmises au magasin pour son traitement. Les messages envoyés via ce formulaire sont enregistrés dans le système d'assistance du magasin. Le panier, le profil, les préférences et les favoris peuvent être conservés dans ce navigateur. Aucune donnée de carte en ligne n'est demandée ; n'incluez pas de mot de passe ni de carte dans vos messages.",
        contactIntro: "Envoyez un message avec le formulaire ; il sera transmis à notre équipe d'assistance.",
        contactPrivacy: "Votre message et vos coordonnées sont enregistrés afin que l'équipe puisse examiner votre demande.",
        noContactChannels: "Aucun numéro ni e-mail direct n'est disponible pour le moment. Utilisez le formulaire.",
        searchLabel: "Trouvez votre réponse",
        searchPlaceholder: "Livraison, garantie ou paiement",
        searchClear: "Effacer la recherche",
        searchResults: "Résultats : {count}",
        noSearchResults: "Aucune réponse correspondante. Essayez un autre mot ou utilisez le formulaire ci-dessous.",
        policiesLabel: "Les détails, en toute clarté.",
        helpHeading: "Besoin d'un coup de main ?",
        contactHelp: "Pour une commande existante, préparez son numéro. Ne partagez jamais de mot de passe ni de données de carte.",
      },
      es: {
        intro: "Información clara sobre pedidos, entrega, pagos, devoluciones y cómo contactar con el equipo.",
        trustOrder: "El pedido llega a la tienda", trustOrderText: "Los datos del pedido se envían a WEEXEY para su tramitación.",
        trustPayment: "Paga al recibirlo", trustPaymentText: "Elige efectivo o tarjeta al recibir. Aquí no se solicita el pago online con tarjeta.",
        trustDelivery: "Costes visibles antes de confirmar", trustDeliveryText: "Revisa el envío y el total del pedido antes de confirmarlo.",
        trustReturns: "Políticas posventa", trustReturnsText: "Se puede solicitar la devolución de artículos aptos durante 7 días; los productos incluyen 2 años de garantía por defectos de fabricación.",
        flowTitle: "Cómo hacer un pedido", flowOne: "Elige tus productos", flowOneText: "Explora el catálogo y añade los productos que quieras a la bolsa.",
        flowTwo: "Confirma tus datos", flowTwoText: "Introduce los datos de entrega y revisa el total al finalizar la compra.",
        flowThree: "Paga al recibir", flowThreeText: "Paga al repartidor en efectivo o con tarjeta cuando llegue el pedido.",
        deliveryBody: "La entrega estándar suele tardar entre 1 y 2 días laborables. El plazo puede variar según el destino.",
        paymentBody: "El pago se cobra al llegar el pedido. Elige efectivo o tarjeta al recibir; esta tienda no solicita datos de tarjeta online.",
        returnsBody: "Puedes solicitar la devolución de artículos aptos durante los 7 días posteriores a la entrega y en su estado original. Los productos incluyen 2 años de garantía por defectos de fabricación; no cubre daños accidentales ni desgaste normal.",
        accountBody: "Para consultar un pedido, incluye su número y los datos de contacto usados al comprar. No envíes contraseñas ni datos de tarjetas en los mensajes de soporte.",
        faqDeliveryAnswer: "La entrega estándar suele tardar entre 1 y 2 días laborables. El plazo puede variar según el destino; el coste aparece al finalizar la compra.",
        faqReturnAnswer: "Contáctanos durante los 7 días posteriores a recibir un artículo apto y consérvalo con sus accesorios en su estado original. El equipo te indicará cómo continuar.",
        faqWarrantyAnswer: "La garantía de 2 años cubre defectos de fabricación, pero no daños accidentales ni desgaste normal.",
        faqPaymentAnswer: "Elige efectivo o tarjeta al recibir durante la compra. El repartidor cobrará al entregar el pedido.",
        faqAccountAnswer: "Los datos del pedido se envían a la tienda al finalizar la compra. Incluye el número del pedido cuando nos contactes.",
        faqContactAnswer: "Usa el formulario para enviar un mensaje a soporte. Verás una confirmación cuando el mensaje se guarde.",
        termsBody: "Los precios, la disponibilidad y los gastos de envío pueden cambiar antes de enviar un pedido. Revisa los productos, descuentos, envío y total antes de confirmarlo. Los pedidos se envían a la tienda para su tramitación y el pago se cobra al recibir. Las solicitudes de devolución y garantía se rigen por las políticas indicadas aquí y la elegibilidad del producto.",
        privacyBody: "Los datos introducidos al comprar se envían a la tienda para tramitar el pedido. Los mensajes enviados mediante este formulario se guardan en el sistema de soporte. La bolsa, el perfil, las preferencias y la lista de deseos pueden guardarse en este navegador. Esta tienda no solicita datos de tarjeta online; no incluyas contraseñas ni datos de tarjeta en tus mensajes.",
        contactIntro: "Envía un mensaje mediante el formulario para que llegue al equipo de soporte.",
        contactPrivacy: "El mensaje y tus datos de contacto se guardan para que el equipo pueda revisar tu solicitud.",
        noContactChannels: "Por el momento no hay teléfono ni correo directo disponibles. Usa el formulario.",
        searchLabel: "Encuentra tu respuesta",
        searchPlaceholder: "Entrega, garantía o pago",
        searchClear: "Borrar búsqueda",
        searchResults: "Resultados: {count}",
        noSearchResults: "No hay respuestas coincidentes. Prueba otra palabra o usa el formulario de abajo.",
        policiesLabel: "Los detalles, con claridad.",
        helpHeading: "¿Necesitas más ayuda?",
        contactHelp: "Si consultas un pedido, ten a mano su número. Nunca compartas contraseñas ni datos de tarjetas.",
      },
      zh: {
        intro: "了解下单、配送、付款、退货政策，以及如何联系店铺团队。",
        trustOrder: "订单提交至店铺", trustOrderText: "结账信息会发送至 WEEXEY 以处理订单。",
        trustPayment: "收货时付款", trustPaymentText: "可选择现金或配送时刷卡。本店不提供在线银行卡付款。",
        trustDelivery: "配送费用提前显示", trustDeliveryText: "确认前请查看配送费用和订单总额。",
        trustReturns: "售后政策", trustReturnsText: "符合条件的商品可在 7 天内申请退货；商品享有两年制造缺陷保修。",
        flowTitle: "下单流程", flowOne: "挑选商品", flowOneText: "浏览商品目录，将需要的商品加入购物袋。",
        flowTwo: "确认信息", flowTwoText: "填写配送信息，并在结账时核对订单总额。",
        flowThree: "收货时付款", flowThreeText: "订单送达时向配送员支付现金或刷卡。",
        deliveryBody: "标准配送通常需要 1 至 2 个工作日，具体时间可能因配送地点而异。",
        paymentBody: "订单送达时收款。结账时可选择现金或配送时刷卡；本店不会在线收集银行卡信息。",
        returnsBody: "符合条件的商品可在收货后 7 天内按原状申请退货。商品享有两年制造缺陷保修；不包括意外损坏和正常损耗。",
        accountBody: "咨询已有订单时，请提供订单号及下单时使用的联系方式。请勿在客服消息中发送密码或银行卡信息。",
        faqDeliveryAnswer: "标准配送通常需要 1 至 2 个工作日，具体时间可能因配送地点而异。配送费用会在结账时显示。",
        faqReturnAnswer: "请在收到符合条件的商品后 7 天内联系我们，并保持商品及配件原状。客服团队会为你说明后续流程。",
        faqWarrantyAnswer: "两年保修涵盖制造缺陷，不包括意外损坏或正常损耗。",
        faqPaymentAnswer: "结账时选择现金或配送时刷卡，配送员会在送达时收款。",
        faqAccountAnswer: "下单后，订单信息会提交至店铺。咨询订单时请附上订单号。",
        faqContactAnswer: "请使用下方表单向客服发送消息。消息保存后会显示确认信息。",
        termsBody: "订单提交前，商品价格、库存及配送费用可能发生变化。确认前请核对商品、优惠、配送费和结账时显示的总额。订单会提交至店铺处理，款项在收货时支付。退货和保修申请按照本页政策及商品适用条件处理。",
        privacyBody: "结账时填写的信息会发送至店铺以处理订单。通过此表单提交的消息会保存在店铺客服系统中。购物袋、个人资料、偏好和心愿单可能保存在此浏览器中。本店不收集在线银行卡信息；请勿在消息中填写密码或银行卡资料。",
        contactIntro: "通过表单发送消息，内容会提交给客服团队。",
        contactPrivacy: "消息和联系方式会被保存，以便团队查看你的请求。",
        noContactChannels: "目前没有可用的直接电话或邮箱，请使用消息表单。",
        searchLabel: "查找答案",
        searchPlaceholder: "试试配送、保修或付款",
        searchClear: "清除搜索",
        searchResults: "搜索结果：{count}",
        noSearchResults: "没有找到相关答案。请尝试其他关键词，或使用下方联系表单。",
        policiesLabel: "每个细节，清晰明了。",
        helpHeading: "还需要帮助？",
        contactHelp: "咨询已有订单时，请准备好订单号。切勿分享密码或银行卡信息。",
      },
    };
    return copy[language] || copy.en;
  }

  function setupSupportSearch(copy) {
    const form = root.querySelector("[data-support-search]");
    const input = form.querySelector("input");
    const clear = form.querySelector("[data-support-search-clear]");
    const results = root.querySelector("#support-search-results");
    const list = results.querySelector("ul");
    const status = root.querySelector("[data-support-search-status]");
    const entries = Array.from(root.querySelectorAll("[data-support-searchable]"), (element) => {
      element.tabIndex = -1;
      const title = element.querySelector("summary, h2, h3").textContent.trim();
      const body = Array.from(element.querySelectorAll("p"), (paragraph) => paragraph.textContent.trim()).join(" ");
      return {
        element,
        title,
        body,
        kind: element.dataset.supportSearchable === "faq" ? t.faq : copy.policiesLabel,
        searchTitle: store.normalizeSearchText(title),
        searchText: store.normalizeSearchText(`${title} ${body}`),
      };
    });

    const renderResults = () => {
      const terms = store.normalizeSearchText(input.value).split(/\s+/).filter(Boolean);
      list.replaceChildren();
      clear.hidden = !input.value;
      results.hidden = !terms.length;
      status.textContent = "";
      if (!terms.length) return;

      const matches = entries
        .filter((entry) => terms.every((term) => entry.searchText.includes(term)))
        .sort((a, b) =>
          terms.filter((term) => b.searchTitle.includes(term)).length -
          terms.filter((term) => a.searchTitle.includes(term)).length,
        );
      status.textContent = matches.length
        ? copy.searchResults.replace("{count}", new Intl.NumberFormat(language).format(matches.length))
        : copy.noSearchResults;
      results.hidden = !matches.length;

      for (const entry of matches) {
        const item = document.createElement("li");
        const link = document.createElement("a");
        link.href = `#${entry.element.id}`;
        const kind = document.createElement("small");
        kind.textContent = entry.kind;
        const title = document.createElement("strong");
        title.textContent = entry.title;
        const preview = document.createElement("span");
        preview.textContent = entry.body;
        link.append(kind, title, preview);
        link.addEventListener("click", () => {
          if (entry.element instanceof HTMLDetailsElement) entry.element.open = true;
          entry.element.focus({ preventScroll: true });
        });
        item.append(link);
        list.append(item);
      }
    };

    const clearSearch = () => {
      input.value = "";
      renderResults();
      input.focus();
    };
    input.addEventListener("input", renderResults);
    input.addEventListener("keydown", (event) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      clearSearch();
    });
    clear.addEventListener("click", clearSearch);
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      renderResults();
      list.querySelector("a")?.focus();
    });

  }

  // Saved replacement cards have their own IDs; keep the public footer URLs stable.
  const supportPolicyAliases = new Map([
    ["delivery", "custom-policy-mw53gvyn-tp4lw"],
    ["payment", "custom-policy-mw53gv5h-c0wxp"],
    ["returns", "custom-policy-mwm9ahcx-0b6yp"],
    ["terms", "custom-policy-mw53fiqz-4vfg5"],
    ["privacy", "custom-policy-mw53d605-mp5e0"],
  ]);
  function scrollToSupportAnchor(moveFocus = false) {
    if (!location.hash) return;
    let id;
    try {
      id = decodeURIComponent(location.hash.slice(1));
    } catch (error) {
      console.warn("Invalid support link fragment:", error.message);
      return;
    }
    const anchor = document.getElementById(id);
    let target = anchor?.matches("[data-support-policy-anchor]") ? anchor.parentElement : anchor;
    if (!target && (supportPolicyAliases.has(id) || id === "warranty")) {
      console.warn("Support policy unavailable for link:", id);
      target = root.querySelector(".support-policies");
    }
    if (!target || !root.contains(target)) return;
    if (target instanceof HTMLDetailsElement) target.open = true;
    if (moveFocus || document.activeElement === document.body) {
      if (!target.hasAttribute("tabindex")) target.tabIndex = -1;
      target.focus({ preventScroll: true });
    }
    target.scrollIntoView({ block: "start", behavior: "instant" });
    window.WEEXEY_SMOOTH_SCROLL?.syncTo();
  }

  function renderSupport() {
    const defaultCopy = getSupportCopy();
    const supportContent = window.RUQO_NORMALIZE_SUPPORT_CONTENT
      ? window.RUQO_NORMALIZE_SUPPORT_CONTENT(window.RUQO_SUPPORT_CONTENT)
      : {
        translations: {},
        sections: [],
        faqs: [],
        ordering: {
          translations: {},
          steps: [
            { icon: "shopping-bag", titleKey: "flowOne", bodyKey: "flowOneText" },
            { icon: "clipboard-check", titleKey: "flowTwo", bodyKey: "flowTwoText" },
            { icon: "banknote", titleKey: "flowThree", bodyKey: "flowThreeText" },
          ],
        },
      };
    const contentTranslations = supportContent.translations?.[language] || {};
    const copy = {
      ...defaultCopy,
      intro: contentTranslations.intro?.trim() || defaultCopy.intro,
      policiesLabel: contentTranslations.policiesLabel?.trim() || defaultCopy.policiesLabel,
      faqTitle: contentTranslations.faqTitle?.trim() || t.faq,
      helpTitle: contentTranslations.helpTitle?.trim() || t.helpTitle,
    };
    const orderingTranslations = supportContent.ordering?.translations?.[language] || {};
    const orderingEyebrow = orderingTranslations.eyebrow?.trim() || t.checkout;
    const orderingTitle = orderingTranslations.title?.trim() || defaultCopy.flowTitle;
    const orderingSteps = supportContent.ordering?.steps || [];
    const supportLanguages = window.RUQO_SUPPORT_CONTENT_SCHEMA?.languages || ["en", "ar", "fr", "es", "zh"];
    const settings = window.RUQO_STORE_SETTINGS || {};
    const storeName = settings.store_name || "WEEXEY";
    const brandedText = (text) => escapeHtml(String(text).replaceAll("WEEXEY", storeName));
    const resolveItemText = (item, field, fallback = "") => {
      const current = item.translations?.[language]?.[field]?.trim();
      if (current) return current;
      if (fallback) return fallback;
      const fallbackLocale = supportLanguages.find((locale) => item.translations?.[locale]?.[field]?.trim());
      return item.translations?.[fallbackLocale]?.[field]?.trim() || "";
    };
    const supportBodyMarkup = (value) => String(value || "")
      .split(/\n\s*\n/)
      .map((paragraph) => paragraph.trim())
      .filter(Boolean)
      .map((paragraph) => `<p>${escapeHtml(paragraph).replace(/\n/g, "<br>")}</p>`)
      .join("");
    const policyIds = new Set(supportContent.sections.map(({ id }) => id));
    const returnPolicyId = policyIds.has("returns") ? "returns" : supportPolicyAliases.get("returns");
    const policyAnchors = (id) => {
      const aliases = [...supportPolicyAliases]
        .filter(([alias, replacement]) => id === replacement && !policyIds.has(alias))
        .map(([alias]) => alias);
      if (id === returnPolicyId && !policyIds.has("warranty")) aliases.push("warranty");
      return aliases.map((alias) => `<span id="${escapeHtml(alias)}" data-support-policy-anchor aria-hidden="true"></span>`).join("");
    };
    document.querySelector('meta[name="description"]').content =
      `${storeName} — ${copy.intro}`;
    const phone = String(settings.support_phone || "").trim();
    const phoneHref = phone.replace(/[^+\d]/g, "");
    const email = String(settings.support_email || "").trim();
    const contacts = [
      phoneHref ? `<a href="tel:${escapeHtml(phoneHref)}"><i data-lucide="phone" aria-hidden="true"></i><span>${escapeHtml(phone)}</span></a>` : "",
      email ? `<a href="mailto:${escapeHtml(email)}"><i data-lucide="mail" aria-hidden="true"></i><span>${escapeHtml(email)}</span></a>` : "",
    ].filter(Boolean).join("");

    root.innerHTML = `
      <div class="support-page">
        <section class="support-hero">
          <div class="support-hero-copy">
            <span class="commerce-eyebrow"><i data-lucide="sparkles" aria-hidden="true"></i>${brandedText(t.eyebrow)}</span>
            <h1>${brandedText(copy.helpTitle)}</h1>
            <p>${brandedText(copy.intro)}</p>
            <div class="support-search-block">
              <form role="search" aria-label="${copy.searchLabel}" data-support-search>
                <label class="support-search-label" for="support-search-input">${copy.searchLabel}</label>
                <div class="support-search-field">
                  <i data-lucide="search" aria-hidden="true"></i>
                  <input id="support-search-input" type="search" maxlength="160" autocomplete="off" placeholder="${copy.searchPlaceholder}" aria-controls="support-search-results" />
                  <button type="button" data-support-search-clear aria-label="${copy.searchClear}" hidden><i data-lucide="x" aria-hidden="true"></i></button>
                  <button class="support-search-submit" type="submit" aria-label="${copy.searchLabel}"><i data-lucide="arrow-right" aria-hidden="true"></i></button>
                </div>
              </form>
              <p class="support-search-status" data-support-search-status role="status" aria-live="polite"></p>
              <div class="support-search-results" id="support-search-results" hidden><ul></ul></div>
            </div>
            <div class="support-hero-actions">
              <a class="commerce-button" href="#contact"><i data-lucide="message-circle" aria-hidden="true"></i>${brandedText(t.contactTitle)}</a>
              <a class="support-text-link" href="#faq">${t.faq}<i data-lucide="arrow-down" aria-hidden="true"></i></a>
            </div>
          </div>
          <aside class="support-hero-note">
            <div class="support-hero-art" aria-hidden="true">
              <span class="support-art-satellite"><i data-lucide="truck"></i></span>
              <span class="support-hero-icon"><i data-lucide="headset"></i></span>
              <span class="support-art-satellite"><i data-lucide="package-check"></i></span>
              <span class="support-art-satellite"><i data-lucide="message-circle"></i></span>
            </div>
            <strong>${copy.trustOrder}</strong>
            <p>${brandedText(copy.trustOrderText)}</p>
          </aside>
        </section>

        <section class="support-trust-grid" aria-label="${t.support}">
          <article class="support-trust-item"><i data-lucide="banknote" aria-hidden="true"></i><div><h2>${copy.trustPayment}</h2><p>${copy.trustPaymentText}</p></div></article>
          <article class="support-trust-item"><i data-lucide="truck" aria-hidden="true"></i><div><h2>${copy.trustDelivery}</h2><p>${shippingNote()}</p></div></article>
          <article class="support-trust-item"><i data-lucide="rotate-ccw" aria-hidden="true"></i><div><h2>${copy.trustReturns}</h2><p>${copy.trustReturnsText}</p></div></article>
        </section>

        <nav class="support-anchor-nav" aria-label="${brandedText(copy.helpTitle)}">
          ${orderingSteps.length ? `<a href="#ordering">${escapeHtml(orderingTitle)}</a>` : ""}<a href="#faq">${escapeHtml(copy.faqTitle)}</a>
          ${supportContent.sections.map((section) => {
            const title = resolveItemText(section, "title", section.titleKey ? t[section.titleKey] : "");
            return title ? `<a href="#${escapeHtml(section.id)}">${escapeHtml(title)}</a>` : "";
          }).join("")}
          <a href="#contact">${brandedText(t.contactTitle)}</a>
        </nav>

        ${orderingSteps.length ? `<section class="support-section support-flow" id="ordering">
          <div class="support-section-heading"><span class="commerce-eyebrow">${brandedText(orderingEyebrow)}</span><h2>${brandedText(orderingTitle)}</h2></div>
          <div class="support-flow-grid" data-step-count="${orderingSteps.length}">
            ${orderingSteps.map((step, index) => {
              const title = resolveItemText(step, "title", step.titleKey ? copy[step.titleKey] : "");
              const body = resolveItemText(step, "body", step.bodyKey ? copy[step.bodyKey] : "");
              if (!title || !body) return "";
              return `<article data-support-searchable="ordering"><div class="support-step-top"><span class="support-step-number">${String(index + 1).padStart(2, "0")}</span><i data-lucide="${escapeHtml(step.icon)}" aria-hidden="true"></i></div><h3>${brandedText(title)}</h3><p>${brandedText(body)}</p></article>`;
            }).join("")}
          </div>
        </section>` : ""}

        <section class="support-section support-faq-layout" id="faq">
          <div class="support-faq-main">
          <div class="support-section-heading"><span class="commerce-eyebrow">${t.support}</span><h2>${escapeHtml(copy.faqTitle)}</h2></div>
          <div class="faq-list">
            ${supportContent.faqs.map((faq) => {
              const question = resolveItemText(faq, "question", faq.questionKey ? t[faq.questionKey] : "");
              const answer = resolveItemText(faq, "answer", faq.answerKey ? copy[faq.answerKey] : "");
              if (!question || !answer) return "";
              return `<details id="${escapeHtml(faq.id)}" data-support-searchable="faq"><summary>${brandedText(question)}</summary>${supportBodyMarkup(answer)}</details>`;
            }).join("")}
          </div>
          </div>
          <aside class="support-faq-aside">
            <span class="support-policy-icon"><i data-lucide="messages-square" aria-hidden="true"></i></span>
            <h3>${copy.helpHeading}</h3>
            <p>${copy.contactIntro}</p>
            <a class="commerce-button" href="#contact">${brandedText(t.contactTitle)}<i data-lucide="arrow-down" aria-hidden="true"></i></a>
          </aside>
        </section>

        <section class="support-section support-policies">
          <div class="support-section-heading"><span class="commerce-eyebrow">${t.support}</span><h2>${escapeHtml(copy.policiesLabel)}</h2></div>
          <div class="support-policy-grid">
          ${supportContent.sections.map((section) => {
            const title = resolveItemText(section, "title", section.titleKey ? t[section.titleKey] : "");
            const body = resolveItemText(section, "body", section.bodyKey ? copy[section.bodyKey] : "");
            if (!title || !body) return "";
            if (section.kind === "legal") {
              const eyebrow = section.eyebrowKey && t[section.eyebrowKey] ? `<span class="commerce-eyebrow">${escapeHtml(t[section.eyebrowKey])}</span>` : "";
              return `<article class="support-legal" id="${escapeHtml(section.id)}" data-support-searchable="policy">${policyAnchors(section.id)}<span class="support-policy-icon"><i data-lucide="${escapeHtml(section.icon)}" aria-hidden="true"></i></span>${eyebrow}<h2>${escapeHtml(title)}</h2>${supportBodyMarkup(body)}</article>`;
            }
            const deliveryDetails = section.id === "delivery" ? `<p>${escapeHtml(shippingNote())}</p>` : "";
            return `<article id="${escapeHtml(section.id)}" data-support-searchable="policy">${policyAnchors(section.id)}<span class="support-policy-icon"><i data-lucide="${escapeHtml(section.icon)}" aria-hidden="true"></i></span><h2>${escapeHtml(title)}</h2>${deliveryDetails}${supportBodyMarkup(body)}</article>`;
          }).join("")}
          </div>
        </section>

        <section class="support-section contact-layout" id="contact">
          <div class="support-contact-form">
            <span class="commerce-eyebrow">${t.support}</span><h2>${brandedText(t.contactTitle)}</h2><p>${copy.contactIntro}</p>
            <form class="commerce-form" data-contact-form>
              <label class="commerce-field">${t.fullName}<input name="name" autocomplete="name" minlength="2" maxlength="120" required /></label>
              <label class="commerce-field">${t.email}<input name="email" type="email" autocomplete="email" maxlength="254" required /></label>
              <label class="commerce-field support-form-wide">${t.message}<textarea name="message" minlength="8" maxlength="3000" required></textarea></label>
              <p class="support-form-note support-form-wide">${copy.contactPrivacy}</p>
              <div class="form-feedback support-form-wide" data-contact-feedback aria-live="polite"></div>
              <button class="commerce-button support-form-wide" type="submit"><i data-lucide="send" aria-hidden="true"></i>${t.sendMessage}</button>
            </form>
          </div>
          <aside class="support-contact-aside">
            <span class="support-policy-icon"><i data-lucide="headset" aria-hidden="true"></i></span>
            <h3>${t.support}</h3>
            <p>${copy.contactHelp}</p>
            <div class="contact-details">${contacts || `<p>${copy.noContactChannels}</p>`}</div>
          </aside>
        </section>

      </div>`;
    setupSupportSearch(copy);
    window.lucide?.createIcons();
  }

  function renderAbout() {
    const isArabic = language === "ar";
    const storeName = window.RUQO_STORE_SETTINGS?.store_name || "WEEXEY";
    const aboutSettings = window.RUQO_STORE_SETTINGS?.about?.translations?.[language]
      || window.RUQO_STORE_SETTINGS?.about?.translations?.en;
    if (aboutSettings) {
      t = {
        ...t,
        aboutTitle: aboutSettings.title || t.aboutTitle,
        aboutIntro: aboutSettings.intro || t.aboutIntro,
        aboutStoryTitle: aboutSettings.storyTitle || t.aboutStoryTitle,
        aboutStory: aboutSettings.story || t.aboutStory,
        aboutValues: Array.isArray(aboutSettings.values) ? aboutSettings.values : t.aboutValues,
      };
    }
    const brandedText = (text) => escapeHtml(text.replaceAll("WEEXEY", storeName));
    const brandInitial = escapeHtml(Array.from(storeName)[0] || "W");
    document.querySelector('meta[name="description"]').content =
      t.aboutIntro.replaceAll("WEEXEY", storeName);
    const serviceCards = isArabic
      ? [
          ["sparkles", "تقنية تستحق الاختيار", "أجهزة وعلامات ننتقيها بعناية لتناسب احتياجاتك اليومية."],
          ["truck", "توصيل واضح وموثوق", "خيارات توصيل واضحة، مع شحن مجاني للطلبات فوق 299 ر.س."],
          ["shield-check", "راحة بال بعد الشراء", "ضمان لمدة سنتين وإمكانية الإرجاع خلال 7 أيام."],
        ]
      : [
          ["sparkles", "Technology worth choosing", "Devices and brands selected to fit the way you live and work."],
          ["truck", "Delivery, made clear", "Straightforward delivery, with free shipping on orders over SAR 299."],
          ["shield-check", "Confidence after checkout", "A two-year warranty and returns within seven days."],
        ];
    const reviewCards = isArabic
      ? [
          ["خدمة مميزة وسريعة، والتوصيل كان قبل الموعد المحدد، كما أن الجهاز وصل بحالة ممتازة.", "علي النجار", "مصمم جرافيك"],
          ["التجربة كانت احترافية من أول زيارة إلى موقع المتجر حتى استلام الطلب. أنصح به بشدة.", "سارة الحربي", "مديرة مشاريع"],
          ["الأدوات المتاحة متنوعة جدًا، والاختيارات كانت دقيقة جدًا مع احتياجاتنا في العمل والراحة.", "محمد الزهراني", "مسوق رقمي"],
        ]
      : [
          ["Thoughtful service and quick delivery. My device arrived ahead of schedule and in excellent condition.", "Ali Al Najjar", "Graphic designer"],
          ["A polished experience from my first visit to receiving my order. I would gladly recommend it.", "Sarah Al Harbi", "Project manager"],
          ["A great range of devices, with choices that matched what I needed for work and everyday life.", "Mohammed Al Zahrani", "Digital marketer"],
        ];

    if (aboutRevealObserver) {
      aboutRevealObserver.disconnect();
      aboutRevealObserver = null;
    }

    root.innerHTML = `<div class="about-page about-premium">
      <section class="about-premium-hero">
        <div class="about-premium-copy">
          <span class="about-premium-kicker"><i></i>${escapeHtml(storeName)} <span>—</span> ${isArabic ? "تقنية تستحقها" : "A more considered choice"}</span>
          <h1>${isArabic ? "تقنيةٌ تُشبهك.<br><span>وتجربةٌ تفوق توقّعك.</span>" : "Technology,<br><span>with more thought.</span>"}</h1>
          <p>${brandedText(t.aboutIntro)}</p>
          <div class="about-premium-actions">
            <a class="about-premium-button" href="/products.html">${t.browse} ${icon("arrow-up-left")}</a>
            <a class="about-premium-link" href="#about-story">${isArabic ? "اكتشف الحكاية" : "Discover our story"} ${icon("arrow-down")}</a>
          </div>
          <div class="about-premium-signature"><span></span>${isArabic ? "اختيار أذكى. يوم أفضل." : "Smarter choices. Better days."}</div>
        </div>
        <div class="about-premium-stage" data-about-stage>
          <div class="about-premium-stage-glow"></div>
          <div class="about-premium-orbit about-premium-orbit-one"></div>
          <div class="about-premium-orbit about-premium-orbit-two"></div>
          <div class="about-premium-product-frame">
            <img src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1400&q=90" alt="${isArabic ? "سماعات عصرية بتصميم أنيق" : "Modern headphones with a considered design"}" fetchpriority="high" />
          </div>
          <div class="about-premium-float about-premium-float-top">${icon("sparkles")}<span>${isArabic ? "مختارة بعناية" : "Thoughtfully chosen"}</span></div>
          <div class="about-premium-float about-premium-float-bottom">${icon("shield-check")}<span><strong>${isArabic ? "راحة بال" : "Peace of mind"}</strong><small>${isArabic ? "تستمر بعد الشراء" : "beyond checkout"}</small></span></div>
          <div class="about-premium-stage-index">${brandInitial} / 01</div>
        </div>
        <a class="about-premium-scroll" href="#about-story" aria-label="${isArabic ? "انتقل إلى قصتنا" : "Scroll to our story"}"><span></span></a>
      </section>

      <div class="about-premium-marquee" aria-label="${isArabic ? "تقنية مختارة بعناية، خدمة موثوقة، تجربة أفضل" : "Considered technology, trusted service, a better experience"}">
        <div class="about-premium-marquee-track">
          <span>${isArabic ? "تقنية مختارة بعناية" : "TECHNOLOGY, THOUGHTFULLY CHOSEN"}</span><i>✳</i>
          <span>${isArabic ? "خدمة تضعك أولاً" : "SERVICE THAT PUTS YOU FIRST"}</span><i>✳</i>
          <span>${isArabic ? "تجربة أفضل كل يوم" : "A BETTER EXPERIENCE, EVERY DAY"}</span><i>✳</i>
          <span aria-hidden="true">${isArabic ? "تقنية مختارة بعناية" : "TECHNOLOGY, THOUGHTFULLY CHOSEN"}</span><i aria-hidden="true">✳</i>
          <span aria-hidden="true">${isArabic ? "خدمة تضعك أولاً" : "SERVICE THAT PUTS YOU FIRST"}</span><i aria-hidden="true">✳</i>
          <span aria-hidden="true">${isArabic ? "تجربة أفضل كل يوم" : "A BETTER EXPERIENCE, EVERY DAY"}</span><i aria-hidden="true">✳</i>
        </div>
      </div>

      <section class="about-story about-premium-story about-reveal" id="about-story">
        <div class="about-story-copy about-premium-story-copy">
          <span class="about-premium-section-index">01 <i></i> ${isArabic ? "حكايتنا" : "OUR STORY"}</span>
          <h2>${t.aboutStoryTitle}</h2>
          <p>${brandedText(t.aboutStory)}</p>
          <div class="about-premium-purpose">
            <article><span>${isArabic ? "رسالتنا" : "OUR MISSION"}</span><p>${isArabic ? "أن نجعل اختيار التقنية المناسبة أسهل، بتجربة واضحة وخدمة يمكنك الاعتماد عليها." : "Make choosing the right technology easier through a clear experience and dependable service."}</p></article>
            <article><span>${isArabic ? "رؤيتنا" : "OUR VISION"}</span><p>${isArabic ? "أن تكون كل خطوة في رحلتك مع التقنية أكثر بساطة واطمئنانًا." : "Make every step of your relationship with technology feel simpler and more reassuring."}</p></article>
          </div>
          <a class="about-premium-link" href="/products.html">${t.browse} ${icon("arrow-up-left")}</a>
        </div>
        <div class="about-story-image about-premium-story-image">
          <img src="https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=1300&q=85" alt="${isArabic ? "مجموعة من الأجهزة التقنية العصرية" : "A collection of modern technology devices"}" loading="lazy" />
          <span>${isArabic ? "التفاصيل تصنع الفرق" : "The details make the difference"}</span>
          <div class="about-premium-image-label">${escapeHtml(storeName)}<small>${isArabic ? "منذ البداية، نهتم بالتفاصيل" : "Thoughtful, from the start"}</small></div>
        </div>
      </section>

      <section class="about-values about-premium-values about-reveal">
        <div class="about-values-intro">
        <div class="about-premium-section-heading">
          <span class="commerce-eyebrow">${isArabic ? "كيف نهتم بالتفاصيل" : "THE WEEXEY DIFFERENCE"}</span>
          <h2>${isArabic ? "الأفضل ليس جهازًا فقط.<br>بل كل ما حوله." : "Great technology deserves<br>a great experience."}</h2>
          <p>${isArabic ? "نؤمن أن التجربة المميزة تبدأ قبل وصول المنتج، وتستمر بعده." : "The right experience starts before your order arrives—and stays with you after."}</p>
        </div>
        <div class="about-values-art about-reveal" data-about-values-art>
          <picture>
            <source media="(min-width: 901px)" srcset="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&amp;fit=crop&amp;w=1100&amp;h=825&amp;q=85" />
            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 4 3'%3E%3C/svg%3E" width="1100" height="825" loading="lazy" decoding="async" alt="${isArabic ? "حاسوب محمول وأجهزة تقنية على مكتب عصري" : "A laptop and technology on a modern workspace"}" />
          </picture>
        </div>
        </div>
        <div class="about-premium-service-grid">${serviceCards.map(([glyph, title, description], index) => `<article class="about-service-card about-premium-service-card about-reveal"><span class="about-service-icon">${icon(glyph)}</span><span class="about-service-index">0${index + 1}</span><h3>${title}</h3><p>${description}</p><span class="about-premium-card-line"></span></article>`).join("")}</div>
      </section>

      <section class="about-stats about-premium-stats about-reveal" aria-label="${isArabic ? "التزاماتنا" : "Our commitments"}">
        <div class="about-stats-intro"><span class="commerce-eyebrow">${isArabic ? "راحة بالك، وعدنا" : "PEACE OF MIND, PROMISED"}</span><h2>${isArabic ? "التفاصيل الصغيرة.<br>الفرق الكبير." : "Small details.<br>Meaningful difference."}</h2></div>
        <div class="about-stat"><strong>2<span>${isArabic ? "سنة" : "yr"}</span></strong><p>${isArabic ? "ضمان على المنتجات" : "product warranty"}</p></div>
        <div class="about-stat"><strong>7<span>${isArabic ? "أيام" : "days"}</span></strong><p>${isArabic ? "لإرجاع المنتجات المؤهلة" : "to return eligible items"}</p></div>
        <div class="about-stat"><strong>299<span>${isArabic ? "ر.س" : "SAR"}</span></strong><p>${isArabic ? "حد الشحن المجاني" : "free delivery threshold"}</p></div>
      </section>

      <section class="about-team about-premium-team about-reveal">
        <div class="about-team-image about-premium-team-image"><img src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1400&q=85" alt="${isArabic ? "فريق يعمل معًا لتقديم تجربة أفضل" : "A team working together to create a better experience"}" loading="lazy" /><span>${isArabic ? "معك، في كل خطوة" : "Here, at every step"}</span></div>
        <div class="about-team-copy about-premium-team-copy">
          <span class="commerce-eyebrow">${isArabic ? "وراء كل تجربة مميزة" : "BEHIND EVERY GREAT EXPERIENCE"}</span>
          <h2>${isArabic ? "نحن هنا<br>لنجعلها أسهل." : "Here to make<br>it feel effortless."}</h2>
          <p>${isArabic ? "من مساعدتك في الاختيار إلى الإجابة عن أسئلتك بعد وصول طلبك، نعمل لنقدم لك دعمًا واضحًا وإنسانيًا في كل خطوة." : "From helping you choose to answering questions after your order arrives, we’re here with thoughtful support at every step."}</p>
          <ul>${t.aboutValues.map((value) => `<li>${icon("check")}<span>${value}</span></li>`).join("")}</ul>
          <a class="about-premium-link" href="/support.html#contact">${brandedText(t.contactTitle)} ${icon("arrow-up-left")}</a>
        </div>
      </section>

      <section class="about-reviews about-premium-reviews about-reveal">
        <div class="about-premium-section-heading">
          <span class="commerce-eyebrow">${isArabic ? "كلمات نعتز بها" : "WORDS WE VALUE"}</span>
          <h2>${isArabic ? "ثقتكم، أجمل ما نسمع." : "Your trust means everything."}</h2>
          <p>${isArabic ? "نعتز بالتجارب التي يشاركها عملاؤنا معنا." : "We’re grateful for the experiences our customers share with us."}</p>
        </div>
        <div class="about-review-grid">${reviewCards.map(([quote, name, role], index) => `<article class="about-review-card about-premium-review-card"><div class="about-review-stars" aria-label="5 out of 5 stars">★★★★★</div><blockquote>“${quote}”</blockquote><div class="about-review-author"><span>0${index + 1}</span><div><strong>${name}</strong><small>${role}</small></div></div></article>`).join("")}</div>
      </section>

      <section class="about-contact about-premium-contact about-reveal">
        <div><span class="commerce-eyebrow">${isArabic ? "ابدأ من هنا" : "YOUR NEXT CHAPTER"}</span><h2>${isArabic ? "شيء رائع<br>ينتظرك." : "Something great<br>is waiting."}</h2><p>${isArabic ? "استكشف مجموعتنا، أو تواصل معنا إذا احتجت إلى المساعدة." : "Explore our collection, or talk to us if you need a hand."}</p></div>
        <div class="about-contact-actions"><a class="about-premium-button" href="/products.html">${t.browse} ${icon("arrow-up-left")}</a><a class="about-premium-link" href="/support.html#contact">${brandedText(t.contactTitle)} ${icon("arrow-up-left")}</a></div>
        <span class="about-premium-contact-mark" aria-hidden="true">${brandInitial}</span>
      </section>
    </div>`;

    if (aboutSettings) {
      const mission = root.querySelector(".about-premium-purpose article:first-child p");
      const vision = root.querySelector(".about-premium-purpose article:last-child p");
      if (mission) mission.textContent = aboutSettings.mission || mission.textContent;
      if (vision) vision.textContent = aboutSettings.vision || vision.textContent;
    }

    const revealItems = root.querySelectorAll(".about-reveal");
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarsePointer = window.matchMedia("(pointer: coarse)").matches;
    if (!("IntersectionObserver" in window) || prefersReducedMotion || coarsePointer) {
      revealItems.forEach((element) => element.classList.add("is-in-view"));
    } else {
      aboutRevealObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-in-view");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 },
      );
      revealItems.forEach((element) => aboutRevealObserver.observe(element));
    }

    if (!prefersReducedMotion && !coarsePointer) {
      root.querySelectorAll("[data-about-stage], [data-about-values-art]").forEach((stage) => {
        stage.addEventListener("pointermove", (event) => {
          if (event.pointerType === "touch") return;
          const bounds = stage.getBoundingClientRect();
          const x = (event.clientX - bounds.left) / bounds.width - 0.5;
          const y = (event.clientY - bounds.top) / bounds.height - 0.5;
          stage.style.setProperty("--pointer-x", x.toFixed(3));
          stage.style.setProperty("--pointer-y", y.toFixed(3));
        });
        stage.addEventListener("pointerleave", () => {
          stage.style.setProperty("--pointer-x", "0");
          stage.style.setProperty("--pointer-y", "0");
        });
      });
    }
  }

  function render() {
    renderShell();
    document.documentElement.lang = language === "zh" ? "zh-CN" : language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    document.body.classList.toggle("is-english", language === "en");
    if (page === "product") renderProduct();
    else if (page === "wishlist") renderWishlist();
    else if (page === "cart") renderCart();
    else if (page === "checkout") renderCheckout();
    else if (page === "account") renderAccount();
    else if (page === "orders") renderOrders();
    else if (page === "categories") renderCategories();
    else if (page === "about") {
      renderAbout();
      root.querySelector(".about-story h2").textContent = t.aboutStoryTitle;
      root.querySelector(".about-values .commerce-eyebrow").textContent =
        t.aboutValuesTitle;
      root.querySelector(".about-contact .commerce-eyebrow").textContent =
        t.aboutContactEyebrow;
    }
    else if (page === "experiments") {
      root.replaceChildren();
    }
    else renderSupport();
    if (page === "support") {
      window.addEventListener("load", () => scrollToSupportAnchor(), { once: true });
      const contactForm = root.querySelector("[data-contact-form]");
      contactForm.elements.name.minLength = 2;
      contactForm.elements.name.maxLength = 120;
      contactForm.elements.email.maxLength = 254;
      contactForm.elements.message.minLength = 8;
      contactForm.elements.message.maxLength = 3000;
    }
    if (page === "checkout" || page === "account") {
      const cityInput = root.querySelector('input[name="city"]');
      // Keep user-entered city as-is without forcing a default city
    }
    if (page === "cart") {
      root.querySelectorAll('[data-quantity="-1"]').forEach((button) =>
        button.setAttribute("aria-label", t.decreaseQuantity),
      );
      root.querySelectorAll('[data-quantity="1"]').forEach((button) =>
        button.setAttribute("aria-label", t.increaseQuantity),
      );
    }
    const pageTitles = {
      cart: { en: "Your bag", fr: "Panier", es: "Carrito", zh: "购物袋", ar: "السلة" },
      wishlist: { en: "Wishlist", fr: "Favoris", es: "Favoritos", zh: "心愿单", ar: "المفضلة" },
      checkout: { en: "Checkout", fr: "Commande", es: "Finalizar compra", zh: "结账", ar: "إتمام الطلب" },
      account: { en: "Account & settings", fr: "Compte et préférences", es: "Cuenta y preferencias", zh: "账户与偏好", ar: "الحساب والتفضيلات" },
      orders: { en: "My orders", fr: "Mes commandes", es: "Mis pedidos", zh: "我的订单", ar: "طلباتي" },
      support: { en: "Help & policies", fr: "Aide et politiques", es: "Ayuda y políticas", zh: "帮助与政策", ar: "المساعدة والسياسات" },
      categories: { en: "Product catalogs", fr: "Catalogues produits", es: "Catálogos de productos", zh: "产品目录", ar: "كتالوجات المنتجات" },
      about: { en: "About WEEXEY", fr: "À propos de WEEXEY", es: "Sobre WEEXEY", zh: "关于 WEEXEY", ar: "من نحن" },
    };
    if (pageTitles[page]) {
      const storeName = window.RUQO_STORE_SETTINGS?.store_name || "WEEXEY";
      document.title = `${pageTitles[page][language].replace("WEEXEY", storeName)} | ${storeName}`;
    }
    window.lucide?.createIcons();
    if (page === "support") {
      scrollToSupportAnchor();
    } else if (location.hash) {
      requestAnimationFrame(() => {
        document
          .getElementById(decodeURIComponent(location.hash.slice(1)))
          ?.scrollIntoView();
      });
    }
  }

  root.addEventListener("click", (event) => {
    const addButton = event.target.closest("[data-add]");
    const toggleWish = event.target.closest("[data-toggle-wish]");
    const removeWish = event.target.closest("[data-remove-wish]");
    const removeCart = event.target.closest("[data-remove-cart]");
    const quantityButton = event.target.closest("[data-quantity]");
    const detailQuantity = event.target.closest("[data-detail-quantity]");
    if (detailQuantity) {
      productQuantity = Math.max(
        1,
        Math.min(
          99,
          productQuantity + Number(detailQuantity.dataset.detailQuantity),
        ),
      );
      root.querySelector("[data-detail-quantity-value]").textContent =
        productQuantity;
    }
    if (addButton) {
      const doAddToCart = () => {
        const product = productById(addButton.dataset.add);
        if (product?.stock) {
          const quantity = page === "product" ? productQuantity : 1;
          const option = selectedOption(product);
          const unitPrice = product.price + (page === "product" ? option.adjustment : 0);
          store.addToCart(product.id, quantity, option.variantKey);
          store.showAddedToBag(product, { quantity, price: money(unitPrice) });
          if (page === "cart" || page === "wishlist") render();
        }
      };

      if (window.RUQO_SUPABASE_READY && !window.NoursData?.loaded) {
        addButton.disabled = true;
        window.RUQO_SUPABASE_READY.finally(() => {
          addButton.disabled = false;
          doAddToCart();
        });
      } else {
        doAddToCart();
      }
    }
    if (toggleWish) {
      const id = toggleWish.dataset.toggleWish;
      store.toggleWishlist(id);
      render();
    }
    if (removeWish) {
      store.setWishlist(
        store.wishlist().filter((id) => id !== removeWish.dataset.removeWish),
      );
      render();
    }
    if (removeCart) {
      store.removeFromCart(removeCart.dataset.removeCart);
      renderCart();
    }
    if (quantityButton) {
      const id = quantityButton.dataset.id;
      store.setQuantity(
        id,
        (Number(store.cart()[id]) || 0) +
          Number(quantityButton.dataset.quantity),
      );
      renderCart();
    }

    const ordersTabBtn = event.target.closest("[data-orders-tab]");
    if (ordersTabBtn) {
      ordersFilterState.statusTab = ordersTabBtn.dataset.ordersTab || "all";
      renderOrdersListArea();
    }

    const ordersPresetBtn = event.target.closest("[data-orders-preset]");
    if (ordersPresetBtn) {
      ordersFilterState.datePreset = ordersPresetBtn.dataset.ordersPreset || "all";
      ordersFilterState.dateFrom = "";
      ordersFilterState.dateTo = "";
      const fromInput = root.querySelector("[data-orders-date-from]");
      const toInput = root.querySelector("[data-orders-date-to]");
      if (fromInput) fromInput.value = "";
      if (toInput) toInput.value = "";
      renderOrdersListArea();
    }

    const clearOrdersSearch = event.target.closest("[data-orders-search-clear]");
    if (clearOrdersSearch) {
      ordersFilterState.searchQuery = "";
      const searchInput = root.querySelector("[data-orders-search]");
      if (searchInput) {
        searchInput.value = "";
        searchInput.focus();
      }
      renderOrdersListArea();
    }

    const resetOrdersFilters = event.target.closest("[data-orders-reset]");
    if (resetOrdersFilters) {
      ordersFilterState.statusTab = "all";
      ordersFilterState.searchQuery = "";
      ordersFilterState.datePreset = "all";
      ordersFilterState.dateFrom = "";
      ordersFilterState.dateTo = "";
      const searchInput = root.querySelector("[data-orders-search]");
      const fromInput = root.querySelector("[data-orders-date-from]");
      const toInput = root.querySelector("[data-orders-date-to]");
      if (searchInput) searchInput.value = "";
      if (fromInput) fromInput.value = "";
      if (toInput) toInput.value = "";
      renderOrdersListArea();
    }

    const lookupToggleBtn = event.target.closest("[data-orders-lookup-toggle]");
    if (lookupToggleBtn) {
      ordersFilterState.lookupOpen = !ordersFilterState.lookupOpen;
      const panel = root.querySelector("[data-orders-lookup-panel]");
      if (panel) panel.hidden = !ordersFilterState.lookupOpen;
      lookupToggleBtn.setAttribute("aria-expanded", String(ordersFilterState.lookupOpen));
      if (ordersFilterState.lookupOpen) {
        panel?.querySelector("input")?.focus();
      }
    }

    const restoreDemoBtn = event.target.closest("[data-orders-restore-demo]");
    if (restoreDemoBtn) {
      store.resetDemoOrders?.();
      renderOrdersListArea();
    }

    const toggleDetailsBtn = event.target.closest("[data-order-toggle-details]");
    if (toggleDetailsBtn) {
      const orderId = toggleDetailsBtn.dataset.orderToggleDetails;
      if (ordersFilterState.expandedOrderIds.has(orderId)) {
        ordersFilterState.expandedOrderIds.delete(orderId);
      } else {
        ordersFilterState.expandedOrderIds.add(orderId);
      }
      renderOrdersListArea();
    }

    const copyOrderIdBtn = event.target.closest("[data-copy-order-id]");
    if (copyOrderIdBtn) {
      const idText = copyOrderIdBtn.dataset.copyOrderId;
      const oc = getOrdersCopy();
      navigator.clipboard?.writeText(idText).then(() => {
        const span = copyOrderIdBtn.querySelector("span");
        if (span) span.textContent = oc.copiedBtn;
        setTimeout(() => {
          if (span) span.textContent = oc.copyBtn;
        }, 2000);
      }).catch(() => {});
    }

    const cancelOrderBtn = event.target.closest("[data-order-cancel]");
    if (cancelOrderBtn) {
      const orderId = cancelOrderBtn.dataset.orderCancel;
      const oc = getOrdersCopy();
      if (window.confirm(oc.cancelConfirm)) {
        const updated = store.getOrders().map((order) =>
          String(order.id) === String(orderId)
            ? { ...order, status: "cancelled" }
            : order,
        );
        store.setOrders(updated);
        renderOrdersListArea();
      }
    }

    const printOrderInvoiceBtn = event.target.closest("[data-order-print-invoice]");
    if (printOrderInvoiceBtn) {
      const orderId = printOrderInvoiceBtn.dataset.orderPrintInvoice;
      const targetOrder = store.getOrders().find((o) => String(o.id) === String(orderId));
      if (targetOrder && window.WEEXEY_INVOICE?.openOfficialInvoice) {
        const profile = store.getProfile();
        const resolvedItems = (targetOrder.items || []).map((rawItem) => {
          const meta = resolveOrderItemMeta(rawItem);
          return {
            id: meta.id || rawItem.id,
            brand: meta.brand || "WEEXEY",
            name: meta.rawName || meta.name || rawItem.name,
            nameTranslations: rawItem.nameTranslations || products.find((product) => product.id === meta.id)?.name_translations,
            variantTranslations: rawItem.variantTranslations,
            variant: meta.variant || rawItem.variant || "",
            quantity: meta.quantity,
            price: meta.price,
          };
        });
        window.WEEXEY_INVOICE.openOfficialInvoice(
          {
            orderNumber: targetOrder.id,
            verificationToken: targetOrder.verificationToken,
            invoiceLanguage: targetOrder.invoiceLanguage || language,
            createdAt: targetOrder.createdAt || targetOrder.date,
            formattedDate: formatOrderDateDisplay(targetOrder),
            status: targetOrder.status || "confirmed",
            subtotal: targetOrder.subtotal,
            discountTotal: targetOrder.discountTotal,
            couponCode: targetOrder.couponCode,
            shippingTotal: targetOrder.shippingTotal,
            total: targetOrder.total,
            customerName: targetOrder.customerName || profile.name,
            phone: targetOrder.phone || profile.phone,
            email: targetOrder.email || profile.email,
            city: targetOrder.city || profile.city,
            address: targetOrder.address || "",
            postal: targetOrder.postal || "",
            notes: targetOrder.notes || "",
            items: resolvedItems,
          },
          { language: targetOrder.invoiceLanguage || language, autoPrint: false },
        );
      }
    }

    const reorderBtn = event.target.closest("[data-order-reorder]");
    if (reorderBtn) {
      const orderId = reorderBtn.dataset.orderReorder;
      const targetOrder = store.getOrders().find((o) => String(o.id) === String(orderId));
      if (targetOrder && Array.isArray(targetOrder.items) && targetOrder.items.length) {
        let firstMeta = null;
        let totalQtyAdded = 0;
        targetOrder.items.forEach((rawItem) => {
          const meta = resolveOrderItemMeta(rawItem);
          if (meta.id) {
            store.addToCart(meta.id, meta.quantity);
            totalQtyAdded += meta.quantity;
            if (!firstMeta) firstMeta = meta;
          }
        });
        if (firstMeta) {
          const catalogProduct = productById(firstMeta.id) || firstMeta;
          store.showAddedToBag(catalogProduct, {
            quantity: totalQtyAdded,
            price: money(firstMeta.price),
          });
        }
      }
    }
  });

  async function compressReviewImage(file, messages) {
    if (!file.type.startsWith("image/")) throw new Error(messages.photoType);
    if (file.size > 8 * 1024 * 1024) throw new Error(messages.photoTooLarge);

    const bitmap = await createImageBitmap(file);
    const maxSide = 800;
    const scale = Math.min(1, maxSide / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(bitmap.width * scale));
    canvas.height = Math.max(1, Math.round(bitmap.height * scale));
    const context = canvas.getContext("2d");
    context.fillStyle = "#ffffff";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close();

    const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.68));
    if (!blob || blob.size > 320 * 1024) throw new Error(messages.photoTooLarge);
    return await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = () => reject(new Error("Could not read this image."));
      reader.readAsDataURL(blob);
    });
  }

  async function uploadReviewPhoto(dataUrl, productSlug, reviewId) {
    const bucket = window.RUQO_SUPABASE.storage.from("product-review-photos");
    const blob = await fetch(dataUrl).then((response) => response.blob());
    const path = `reviews/${productSlug}/${reviewId}.jpg`;
    const { error } = await bucket.upload(path, blob, { contentType: "image/jpeg", upsert: true });
    if (error) throw error;
    return bucket.getPublicUrl(path).data.publicUrl;
  }

  root.addEventListener("submit", async (event) => {
    if (event.target.matches("[data-product-review]")) {
      event.preventDefault();
      const form = event.target;
      if (!form.reportValidity()) return;
      const review = Object.fromEntries(new FormData(form));
      const productSlug = new URLSearchParams(location.search).get("id");
      const reviewId = crypto.randomUUID();
      const feedback = form.querySelector("[data-review-feedback]");
      const submitButton = form.querySelector('[type="submit"]');
      submitButton.disabled = true;
      feedback.textContent = "";
      const compressedPhotos = [];
      for (const item of selectedReviewPhotos) {
        try {
          const compressed = await compressReviewImage(item.file, reviewPhotoMessages);
          compressedPhotos.push(compressed);
        } catch (error) {
          feedback.textContent = error.message || reviewPhotoMessages.photoTooLarge;
          submitButton.disabled = false;
          return;
        }
      }
      try {
        const client = window.RUQO_SUPABASE;
        let photoUrls = [];
        if (client) {
          for (const dataUrl of compressedPhotos) {
            const photoId = crypto.randomUUID();
            const uploadedUrl = await uploadReviewPhoto(dataUrl, productSlug, photoId);
            photoUrls.push(uploadedUrl);
          }
        } else {
          photoUrls = compressedPhotos;
        }
        const photoPayload = photoUrls.length === 0
          ? null
          : photoUrls.length === 1
            ? photoUrls[0]
            : JSON.stringify(photoUrls);

        const newReview = {
          id: reviewId,
          product_slug: productSlug,
          reviewer_name: review.name.trim(),
          rating: Number(review.rating),
          review_text: review.text.trim(),
          photo_url: photoPayload,
        };
        if (client) {
          const { error } = await client.from("product_reviews").insert(newReview);
          if (error) throw error;
        }
        const publishedReview = {
          id: reviewId,
          name: newReview.reviewer_name,
          text: newReview.review_text,
          rating: newReview.rating,
          photo: photoUrls[0] || null,
          photos: photoUrls,
          date: new Date().toISOString(),
          published: true,
        };
        store.write(`nours-reviews-${productSlug}`, [publishedReview, ...store.read(`nours-reviews-${productSlug}`, [])]);
        selectedReviewPhotos = [];
        renderProduct();
        root.querySelector("#product-reviews")?.scrollIntoView({ behavior: "smooth" });
        toast(reviewMessages.thanks);
      } catch (error) {
        console.warn("Could not submit shared product review.", error.message);
        feedback.textContent = reviewMessages.failed;
      } finally {
        submitButton.disabled = false;
      }
    }
    if (event.target.matches("[data-checkout-form]")) {
      event.preventDefault();
      const form = event.target;
      if (!form.reportValidity()) return;
      const values = Object.fromEntries(new FormData(form));
      values.phone = combinePhoneParts(values.phone_code, values.phone);
      delete values.phone_code;
      const feedback = root.querySelector("[data-checkout-feedback]");
      const submitButton = form.querySelector('[type="submit"]');
      const config = window.RUQO_SUPABASE_CONFIG;
      if (!config?.publishableKey || !window.RUQO_SUPABASE) {
        feedback.textContent = t.checkoutUnavailable;
        return;
      }
      if (values.payment !== "cod") {
        feedback.textContent = t.checkoutFailed;
        return;
      }

      const lines = lineItems();
      if (!lines.length) {
        renderCheckout();
        return;
      }
      if (lines.some((line) => line.option?.unavailable)) {
        feedback.textContent = t.outStock;
        return;
      }
      const enteredCouponCode = String(values.coupon_code || "").trim().toUpperCase();
      if (enteredCouponCode && (!checkoutPromotion || enteredCouponCode !== checkoutCouponCode)) {
        feedback.textContent = language === "ar"
          ? "تحقق من رمز الخصم أولاً قبل تأكيد الطلب."
          : "Apply and verify your discount code before placing the order.";
        return;
      }
      const items = lines.map(({ product, quantity, option }) => ({
        product_slug: product.slug || product.id,
        variant_key: option.variantKey,
        quantity,
      }));
      submitButton.disabled = true;
      feedback.textContent = "";
      try {
        const { data, error } = await window.RUQO_SUPABASE.functions.invoke(
          "create-guest-order",
          {
            body: {
              customer: {
                name: values.name,
                email: values.email,
                phone: values.phone,
                city: values.city,
                address: values.address,
                postal: values.postal,
                notes: values.notes,
                language,
              },
              items,
              coupon_code: String(values.coupon_code || "").trim().toUpperCase() || null,
            },
          },
        );
        if (error) {
          let serverMessage = "";
          try {
            serverMessage = (await error.context.json()).error || "";
          } catch {
            serverMessage = "";
          }
          throw new Error(serverMessage || t.checkoutFailed);
        }
        if (!data?.order?.order_number) throw new Error(t.checkoutFailed);

        const order = data.order;
        checkoutPromotion = null;
        checkoutCouponCode = "";
        checkoutCouponMessage = "";
        store.setProfile({
          name: values.name,
          email: values.email,
          phone: values.phone,
          city: values.city,
        });
        const formattedDate = new Intl.DateTimeFormat(localeByLanguage[language] || localeByLanguage.en, {
          dateStyle: "medium",
        }).format(new Date());

        store.setOrders([
          {
            id: order.order_number,
            verificationToken: order.verification_token,
            invoiceLanguage: language,
            createdAt: order.created_at || new Date().toISOString(),
            date: formattedDate,
            items: lines.map(({ product, quantity, option, unitPrice }) => ({
              id: product.id,
              brand: product.brand || "WEEXEY",
              name: product.name,
              nameTranslations: products.find((item) => item.id === product.id)?.name_translations,
              image: product.image,
              quantity,
              variant: option.label,
              price: unitPrice,
            })),
            subtotal: Number(order.subtotal || orderTotal.subtotal),
            discountTotal: Number(order.discount_total || 0),
            couponCode: order.coupon_code || "",
            shippingTotal: Number(order.shipping_total ?? orderTotal.shipping),
            total: Number(order.total),
            status: order.status || "confirmed",
            payment: "cod",
            customerName: values.name,
            email: values.email,
            address: values.address,
            city: values.city,
            postal: values.postal || "",
            notes: values.notes || "",
            phone: values.phone,
          },
          ...store.getOrders(),
        ]);
        Object.keys(store.cart()).forEach((id) => store.removeFromCart(id));
        renderOrderSuccess({ order, lines, values, formattedDate });
      } catch (error) {
        feedback.textContent = error.message || t.checkoutFailed;
        submitButton.disabled = false;
      }
    }
    if (event.target.matches("[data-orders-lookup-form]")) {
      event.preventDefault();
      const form = event.target;
      const oc = getOrdersCopy();
      const feedback = root.querySelector("[data-orders-lookup-feedback]");
      const rawNumber = String(form.elements.orderNumber?.value || "").trim().replace(/^#/, "");
      if (!rawNumber) return;
      const allOrders = store.getOrders();
      const localMatch = allOrders.find(
        (o) => String(o.id || "").toLowerCase() === rawNumber.toLowerCase(),
      );
      if (localMatch) {
        ordersFilterState.statusTab = "all";
        ordersFilterState.datePreset = "all";
        ordersFilterState.dateFrom = "";
        ordersFilterState.dateTo = "";
        ordersFilterState.searchQuery = localMatch.id;
        const searchInput = root.querySelector("[data-orders-search]");
        if (searchInput) searchInput.value = localMatch.id;
        if (feedback) {
          feedback.hidden = false;
          feedback.classList.remove("is-error");
          feedback.textContent = oc.lookupFoundLocal;
        }
        renderOrdersListArea();
        return;
      }
      // Try querying Supabase if available
      if (window.RUQO_SUPABASE) {
        try {
          const { data } = await window.RUQO_SUPABASE
            .from("orders")
            .select("order_number, status, total, created_at, shipping_address, customer_phone, order_items(product_slug, product_name_translations, variant_label_translations, quantity, unit_price)")
            .ilike("order_number", rawNumber)
            .maybeSingle();
          if (data?.order_number) {
            const addr = data.shipping_address || {};
            const importedOrder = {
              id: data.order_number,
              invoiceLanguage: addr.language || language,
              createdAt: data.created_at || new Date().toISOString(),
              date: new Intl.DateTimeFormat(localeByLanguage[language] || localeByLanguage.en, { dateStyle: "medium" }).format(new Date(data.created_at || Date.now())),
              status: data.status || "confirmed",
              total: Number(data.total) || 0,
              payment: "cod",
              city: addr.city || "",
              address: addr.address || "",
              phone: data.customer_phone || "",
              items: (data.order_items || []).map((oi) => ({
                id: oi.product_slug || "",
                name: oi.product_name_translations?.[language] || oi.product_name_translations?.en || oi.product_slug || "Product",
                nameTranslations: oi.product_name_translations,
                variantTranslations: oi.variant_label_translations,
                variant: oi.variant_label_translations?.[language] || oi.variant_label_translations?.en || "",
                quantity: Number(oi.quantity) || 1,
                price: Number(oi.unit_price) || 0,
              })),
            };
            store.setOrders([importedOrder, ...allOrders]);
            ordersFilterState.statusTab = "all";
            ordersFilterState.searchQuery = importedOrder.id;
            const searchInput = root.querySelector("[data-orders-search]");
            if (searchInput) searchInput.value = importedOrder.id;
            if (feedback) {
              feedback.hidden = false;
              feedback.classList.remove("is-error");
              feedback.textContent = oc.lookupFoundLocal;
            }
            renderOrdersListArea();
            return;
          }
        } catch (_) {}
      }
      if (feedback) {
        feedback.hidden = false;
        feedback.classList.add("is-error");
        feedback.textContent = oc.lookupNotFound;
      }
    }
    if (event.target.matches("[data-profile-form]")) {
      event.preventDefault();
      const values = Object.fromEntries(new FormData(event.target));
      values.phone = combinePhoneParts(values.phone_code, values.phone);
      delete values.phone_code;
      store.setProfile({ ...store.getProfile(), ...values });
      if (accountAuthUser?.id) {
        const authClient = getReviewVoteAuthClient();
        authClient?.from("profiles").upsert({
          id: accountAuthUser.id,
          full_name: String(values.name || "").trim() || null,
          phone: String(values.phone || "").trim() || null,
          preferred_language: language,
        }).then(() => {}, () => {});
      }
      root.querySelector("[data-profile-feedback]").textContent =
        t.profileSaved;
    }
    if (event.target.matches("[data-account-signup-form]")) {
      event.preventDefault();
      const form = event.target;
      if (!form.reportValidity()) return;
      const ac = getAccountAuthCopy();
      const authClient = getReviewVoteAuthClient();
      if (!authClient) {
        accountAuthMessage = ac.unavailable;
        accountAuthError = true;
        renderAccount();
        return;
      }
      const values = Object.fromEntries(new FormData(form));
      const fullName = String(values.full_name || "").trim();
      const email = String(values.email || "").trim().toLowerCase();
      const phone = combinePhoneParts(values.phone_code, values.phone);
      const city = String(values.city || "").trim();
      const password = String(values.password || "");
      const confirmPassword = String(values.confirm_password || "");
      if (password.length < 6) {
        accountAuthMessage = ac.passwordTooShort;
        accountAuthError = true;
        renderAccount();
        return;
      }
      if (password !== confirmPassword) {
        accountAuthMessage = ac.passwordMismatch;
        accountAuthError = true;
        renderAccount();
        return;
      }
      const submitBtn = form.querySelector('[type="submit"]');
      if (submitBtn) submitBtn.disabled = true;
      try {
        const { data, error } = await authClient.auth.signUp({
          email,
          password,
          options: {
            data: { full_name: fullName, phone, city },
            emailRedirectTo: `${location.origin}/account.html`,
          },
        });
        if (error) throw error;
        store.setProfile({
          ...store.getProfile(),
          name: fullName || store.getProfile().name,
          email,
          phone: phone || store.getProfile().phone,
          city: city || store.getProfile().city,
        });
        if (data?.session?.user) {
          accountAuthUser = data.session.user;
          await authClient.from("profiles").upsert({
            id: data.session.user.id,
            full_name: fullName || null,
            phone: phone || store.getProfile().phone || null,
            preferred_language: language,
          });
          accountAuthMessage = ac.signupDone;
          accountAuthError = false;
        } else {
          accountAuthMessage = ac.signupVerify;
          accountAuthError = false;
        }
        renderAccount();
      } catch (error) {
        accountAuthMessage = error?.message || ac.genericError;
        accountAuthError = true;
        renderAccount();
      }
    }
    if (event.target.matches("[data-account-signin-form]")) {
      event.preventDefault();
      const form = event.target;
      if (!form.reportValidity()) return;
      const ac = getAccountAuthCopy();
      const authClient = getReviewVoteAuthClient();
      if (!authClient) {
        accountAuthMessage = ac.unavailable;
        accountAuthError = true;
        renderAccount();
        return;
      }
      const values = Object.fromEntries(new FormData(form));
      const email = String(values.email || "").trim().toLowerCase();
      const password = String(values.password || "");
      const submitBtn = form.querySelector('[type="submit"]');
      if (submitBtn) submitBtn.disabled = true;
      try {
        const { data, error } = await authClient.auth.signInWithPassword({ email, password });
        if (error) throw error;
        accountAuthUser = data?.user || null;
        if (accountAuthUser) await syncAccountProfileFromSupabase(accountAuthUser);
        accountAuthMessage = ac.signinDone;
        accountAuthError = false;
        renderAccount();
      } catch (error) {
        accountAuthMessage = error?.message || ac.genericError;
        accountAuthError = true;
        renderAccount();
      }
    }
    if (event.target.matches("[data-account-reset-form]")) {
      event.preventDefault();
      const form = event.target;
      if (!form.reportValidity()) return;
      const ac = getAccountAuthCopy();
      const authClient = getReviewVoteAuthClient();
      if (!authClient) {
        accountAuthMessage = ac.unavailable;
        accountAuthError = true;
        renderAccount();
        return;
      }
      const email = String(new FormData(form).get("email") || "").trim().toLowerCase();
      const submitBtn = form.querySelector('[type="submit"]');
      if (submitBtn) submitBtn.disabled = true;
      try {
        const { error } = await authClient.auth.resetPasswordForEmail(email, {
          redirectTo: `${location.origin}/account.html`,
        });
        if (error) throw error;
        accountAuthMessage = ac.resetSent;
        accountAuthError = false;
        renderAccount();
      } catch (error) {
        accountAuthMessage = error?.message || ac.genericError;
        accountAuthError = true;
        renderAccount();
      }
    }
    if (event.target.matches("[data-settings-form]")) {
      event.preventDefault();
      store.setSettings({
        orderUpdates: event.target.elements.orderUpdates.checked,
        offers: event.target.elements.offers.checked,
      });
      root.querySelector("[data-settings-feedback]").textContent =
        t.settingsSaved;
    }
    if (event.target.matches("[data-contact-form]")) {
      event.preventDefault();
      const form = event.target;
      if (!form.reportValidity()) return;
      const feedback = root.querySelector("[data-contact-feedback]");
      const submit = form.querySelector('[type="submit"]');
      if (!window.RUQO_SUPABASE) {
        feedback.textContent = language === "ar" ? "تعذر الاتصال بالخدمة. حاول لاحقاً." : "The contact service is unavailable. Try again later.";
        return;
      }
      submit.disabled = true;
      try {
        const values = Object.fromEntries(new FormData(form));
        const { error } = await window.RUQO_SUPABASE.from("contact_messages").insert({
          customer_name: String(values.name || "").trim(),
          customer_email: String(values.email || "").trim().toLowerCase(),
          message: String(values.message || "").trim(),
          language_code: language,
        });
        if (error) throw error;
        feedback.textContent = {
          ar: "وصلت رسالتك إلى فريق الدعم.",
          fr: "Votre message a été envoyé à notre équipe.",
          es: "Tu mensaje se ha enviado al equipo de soporte.",
          zh: "消息已发送给客服团队。",
        }[language] || "Your message has been sent to our support team.";
        form.reset();
      } catch {
        feedback.textContent = language === "ar" ? "لم نتمكن من حفظ الرسالة. حاول مرة أخرى." : "We couldn't save your message. Please try again.";
      } finally {
        submit.disabled = false;
      }
    }
  });

  root.addEventListener("input", (event) => {
    const codeInput = event.target.closest('input[name="phone_code"]');
    if (!codeInput) return;
    const cleaned = codeInput.value.replace(/\D/g, "").slice(0, 4);
    if (codeInput.value !== cleaned) codeInput.value = cleaned;
  });

  root.addEventListener("click", async (event) => {
    const sectionTab = event.target.closest("[data-account-section-tab]");
    if (sectionTab) {
      const nextSection = sectionTab.dataset.accountSectionTab || "account";
      if (nextSection !== accountActiveSection) {
        accountActiveSection = nextSection;
        try {
          window.history.replaceState(null, "", nextSection === "account" ? "/account.html" : `/account.html#${nextSection}`);
        } catch {}
        renderAccount();
      }
      return;
    }

    const modeBtn = event.target.closest("[data-account-auth-mode]");
    if (modeBtn) {
      accountAuthMode = modeBtn.dataset.accountAuthMode || "signup";
      accountAuthMessage = "";
      accountAuthError = false;
      renderAccount();
      return;
    }

    const pwdToggle = event.target.closest("[data-toggle-password]");
    if (pwdToggle) {
      const wrap = pwdToggle.closest(".account-password-wrap");
      const input = wrap?.querySelector("input");
      if (!input) return;
      const ac = getAccountAuthCopy();
      const revealing = input.type === "password";
      input.type = revealing ? "text" : "password";
      pwdToggle.setAttribute("aria-label", revealing ? ac.hidePassword : ac.showPassword);
      pwdToggle.innerHTML = icon(revealing ? "eye-off" : "eye");
      window.lucide?.createIcons({ attrs: { "aria-hidden": "true" } });
      return;
    }

    const oauthBtn = event.target.closest("[data-oauth-provider]");
    if (oauthBtn) {
      const provider = oauthBtn.dataset.oauthProvider;
      const ac = getAccountAuthCopy();
      const authClient = getReviewVoteAuthClient();
      if (!authClient) {
        accountAuthMessage = ac.unavailable;
        accountAuthError = true;
        renderAccount();
        return;
      }
      oauthBtn.disabled = true;
      try {
        const { error } = await authClient.auth.signInWithOAuth({
          provider,
          options: { redirectTo: `${location.origin}/account.html` },
        });
        if (error) throw error;
      } catch (error) {
        const providerName = provider === "google" ? "Google" : provider === "apple" ? "Apple" : "Facebook";
        const msg = String(error?.message || "");
        accountAuthMessage = /unsupported|not enabled|provider/i.test(msg)
          ? ac.providerNotEnabled.replace("{provider}", providerName)
          : msg || ac.genericError;
        accountAuthError = true;
        renderAccount();
      }
      return;
    }

    const signOutBtn = event.target.closest("[data-account-signout]");
    if (signOutBtn) {
      const ac = getAccountAuthCopy();
      const authClient = getReviewVoteAuthClient();
      signOutBtn.disabled = true;
      try {
        await authClient?.auth.signOut();
      } catch {
        // Ignore sign-out errors
      }
      accountAuthUser = null;
      accountAuthMode = "signin";
      accountAuthMessage = ac.signedOut;
      accountAuthError = false;
      renderAccount();
    }
  });

  if (page === "support") {
    window.addEventListener("hashchange", () => scrollToSupportAnchor(true));
    document.addEventListener("click", (event) => {
      if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      const link = event.target.closest("a[href]");
      if (location.hash && link?.href === location.href && (!link.target || link.target === "_self") && !link.hasAttribute("download")) {
        scrollToSupportAnchor(true);
      }
    });
  }
  render();
  window.addEventListener("ruqo:language-updated", (event) => {
    language = event.detail?.language || store.getLanguage();
    render();
  });
  window.addEventListener("ruqo:currency-updated", render);
  window.addEventListener("ruqo:catalog-updated", render);
  window.addEventListener("ruqo:home-support-updated", () => {
    if (page === "support") render();
  });
  window.addEventListener("ruqo:store-settings-updated", () => {
    if (page === "product") {
      const product = productById(new URLSearchParams(location.search).get("id"));
      if (product) {
        document.title = `${product.name} | ${window.RUQO_STORE_SETTINGS?.store_name || "WEEXEY"}`;
      }
      renderShell();
      setupProductSideMenu(document.querySelector(".commerce-menu--product-page"));
      window.RUQO_APPLY_STORE_SETTINGS?.();
      return;
    }
    render();
  });
})();
