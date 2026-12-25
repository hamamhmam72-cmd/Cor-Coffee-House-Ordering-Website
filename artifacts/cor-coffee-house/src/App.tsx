import { useEffect, useMemo, useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Clock3, Coffee, MapPin, Minus, Plus, Search, ShoppingBag, Trash2, X } from 'lucide-react';
import { categoryArabic, menuItems, type MenuItem } from './data/menu';

type Language = 'en' | 'ar';
type OrderType = 'dine' | 'pickup' | 'delivery';
type CartLine = { lineId: string; item: MenuItem; quantity: number; note: string; variant?: string; variantAr?: string; price: number };

const words = {
  en: {
    story:'Story', bar:'Bar Menu', kitchen:'Kitchen Menu', visit:'Visit Us', cart:'Your order', heroEyebrow:'Your neighborhood, your second home',
    titleFirst:'Your second', titleItalic:'home', titleLast:'in Zarqa.', desc:'From the first coffee of the morning to a late-night bite, there is always a place for you at Cor in Madent El-Sharq.',
    explore:'Explore the menu', whatsapp:'Order on WhatsApp', openDaily:'OPEN EVERY DAY', hours:'7:00 AM — 12:00 AM',
    winterEyebrow:'Seasonal at Cor · Winter', winterTitle:'A warmer kind of winter.', winterText:'Slow down with a familiar favorite, made for cool evenings and one more conversation.',
    winterButton:'Find your winter cup', menuEyebrow:'Made here, enjoyed here', menuTitle:'The menu', menuSub:'Coffee for the long talk. Plates for the table.',
    search:'Search the menu', noResults:'Nothing on the menu matches that yet.', clearSearch:'Try another name or category.',
    visitEyebrow:'Come as you are', visitTitle:'We saved you a seat.', location:'Find us', locationValue:'Madent El-Sharq, Zarqa', hoursLabel:'Every day', phoneLabel:'Call or WhatsApp',
    instagram:'Follow along', directions:'Open directions', cartSubtitle:'A little something for your table', emptyCart:'Your bag is taking a breather.', emptyCartSub:'Add something from the menu to get started.',
    orderType:'How would you like it?', dine:'Dine-in', pickup:'Pickup', delivery:'Delivery', yourName:'Your name', namePlaceholder:'What should we call you?',
    neighborhood:'Neighborhood & address', addressPlaceholder:'Street, building, or a nearby landmark', subtotal:'Subtotal', send:'Send order via WhatsApp',
    copy:'Copy order message', copySuccess:'Order message copied.', copyFailure:'Could not copy automatically. Select and copy the message below.',
    notePlaceholder:'A note for this item (optional)', remove:'Remove', burgerChoose:'Make it yours', burgerInfo:'Choose your burger size and how you’d like it served.',
    burgerSize:'Size', burgerServe:'Serve it as', sandwich:'Sandwich', meal:'Meal', addToOrder:'Add to order', choose:'Choose',
    enterName:'Please add your name before sending.', enterAddress:'Please add your delivery neighborhood and address.',
    popupBlocked:'WhatsApp did not open. Copy your order message below.', itemAdded:'Added to your order', deliveryArea:'Delivery in Zarqa',
    footerLine:'جميع الحقوق محفوظة وهمام طه 0781764789', tagline:'مكانك الثاني بعد بيتك — الزرقاء',
    menuBar:'Bar', menuKitchen:'Kitchen', totalItems:'items',
  },
  ar: {
    story:'قصتنا', bar:'قائمة البار', kitchen:'قائمة المطبخ', visit:'زورونا', cart:'طلبك', heroEyebrow:'حيّك، بيتك الثاني',
    titleFirst:'مكانك', titleItalic:'الثاني', titleLast:'بعد بيتك.', desc:'من أول فنجان قهوة في الصباح إلى لقمة آخر الليل، مكانك دايماً محفوظ في كور بمدينة الشرق.',
    explore:'تصفّح القائمة', whatsapp:'اطلب عبر واتساب', openDaily:'مفتوحون يومياً', hours:'٧:٠٠ صباحاً — ١٢:٠٠ ليلاً',
    winterEyebrow:'موسم كور · الشتاء', winterTitle:'شتاء أدفأ بقليل.', winterText:'خذ وقتك مع نكهة مألوفة، لأمسيات باردة وحديث لا ينتهي.',
    winterButton:'اكتشف مشروب الشتاء', menuEyebrow:'نحضّره هنا، وتستمتع به هنا', menuTitle:'القائمة', menuSub:'قهوة لحديث طويل. وأطباق للمشاركة.',
    search:'ابحث في القائمة', noResults:'لا يوجد شيء بهذا الاسم حالياً.', clearSearch:'جرّب اسماً أو تصنيفاً آخر.',
    visitEyebrow:'أهلاً بك كما أنت', visitTitle:'حافظنا لك على مقعد.', location:'موقعنا', locationValue:'مدينة الشرق، الزرقاء', hoursLabel:'كل يوم', phoneLabel:'اتصل أو راسلنا',
    instagram:'تابعنا', directions:'افتح الاتجاهات', cartSubtitle:'شيء طيب لطاولتك', emptyCart:'سلتك تأخذ استراحة.', emptyCartSub:'أضف شيئاً من القائمة لنبدأ.',
    orderType:'كيف تحب طلبك؟', dine:'داخل المقهى', pickup:'استلام', delivery:'توصيل', yourName:'اسمك', namePlaceholder:'بماذا نناديك؟',
    neighborhood:'الحي والعنوان', addressPlaceholder:'الشارع أو المبنى أو معلم قريب', subtotal:'المجموع', send:'أرسل الطلب عبر واتساب',
    copy:'انسخ رسالة الطلب', copySuccess:'تم نسخ رسالة الطلب.', copyFailure:'تعذّر النسخ تلقائياً. حدّد الرسالة وانسخها.',
    notePlaceholder:'ملاحظة لهذا الصنف (اختياري)', remove:'إزالة', burgerChoose:'اختر كما تحب', burgerInfo:'اختر حجم البرغر وطريقة تقديمه.',
    burgerSize:'الحجم', burgerServe:'طريقة التقديم', sandwich:'ساندويش', meal:'وجبة', addToOrder:'أضف إلى الطلب', choose:'اختر',
    enterName:'يرجى كتابة اسمك قبل الإرسال.', enterAddress:'يرجى كتابة الحي والعنوان للتوصيل.',
    popupBlocked:'لم يفتح واتساب. انسخ رسالة طلبك أدناه.', itemAdded:'تمت الإضافة إلى طلبك', deliveryArea:'توصيل في الزرقاء',
    footerLine:'جميع الحقوق محفوظة وهمام طه 0781764789', tagline:'مكانك الثاني بعد بيتك — الزرقاء',
    menuBar:'البار', menuKitchen:'المطبخ', totalItems:'أصناف',
  },
} as const;

const formatPrice = (price: number) => `${price.toFixed(price % 1 === 0 ? 2 : price * 100 % 10 ? 2 : 2)} JD`;

function App() {
  const [lang, setLang] = useState<Language>('en');
  const [activeMenu, setActiveMenu] = useState<'Bar' | 'Kitchen'>('Bar');
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState<CartLine[]>([]);
  const [burgerItem, setBurgerItem] = useState<MenuItem | null>(null);
  const [burgerSize, setBurgerSize] = useState('Single');
  const [burgerServe, setBurgerServe] = useState<'Sandwich' | 'Meal'>('Sandwich');
  const [orderType, setOrderType] = useState<OrderType>('dine');
  const [customerName, setCustomerName] = useState('');
  const [address, setAddress] = useState('');
  const [toast, setToast] = useState('');
  const [copyText, setCopyText] = useState('');
  const [showCopy, setShowCopy] = useState(false);
  const t = words[lang];
  const isAr = lang === 'ar';

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = isAr ? 'rtl' : 'ltr';
  }, [lang, isAr]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(''), 2400);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const categories = useMemo(() => [...new Set(menuItems.filter(i => i.group === activeMenu).map(i => i.category))], [activeMenu]);
  const visibleGroups = useMemo(() => {
    const filtered = menuItems.filter((i) => i.group === activeMenu
      && (category === 'All' || i.category === category)
      && (!search.trim() || `${i.name} ${i.ar} ${i.category}`.toLowerCase().includes(search.trim().toLowerCase())));
    const grouped = new Map<string, MenuItem[]>();
    filtered.forEach((i) => grouped.set(i.category, [...(grouped.get(i.category) || []), i]));
    return [...grouped.entries()];
  }, [activeMenu, category, search]);

  const cartCount = cart.reduce((n, line) => n + line.quantity, 0);
  const subtotal = cart.reduce((n, line) => n + line.price * line.quantity, 0);

  const addLine = (item: MenuItem, price = item.price, variant?: string, variantAr?: string) => {
    const key = `${item.id}:${variant || ''}`;
    setCart((current) => {
      const existing = current.find((line) => `${line.item.id}:${line.variant || ''}` === key);
      if (existing) return current.map((line) => line === existing ? { ...line, quantity: line.quantity + 1 } : line);
      return [...current, { lineId: `${key}-${Date.now()}`, item, quantity: 1, note: '', price, variant, variantAr }];
    });
    setToast(t.itemAdded);
  };

  const addItem = (item: MenuItem) => {
    if (item.burger) {
      setBurgerItem(item);
      setBurgerSize(item.name);
      setBurgerServe('Sandwich');
      return;
    }
    addLine(item);
  };

  const confirmBurger = () => {
    if (!burgerItem) return;
    const sizePrices: Record<string, [number, number]> = { Single:[3,3.5], Double:[4,4.5], Triple:[5,5.5], '4x4':[6,6.5] };
    const prices = sizePrices[burgerSize] || [burgerItem.price, burgerItem.price + .5];
    const price = prices[burgerServe === 'Meal' ? 1 : 0];
    const variant = `${burgerSize} · ${burgerServe}`;
    const variantAr = `${({Single:'سنجل',Double:'دبل',Triple:'تريبل','4x4':'4×4'} as Record<string,string>)[burgerSize]} · ${burgerServe === 'Meal' ? 'وجبة' : 'ساندويش'}`;
    addLine(burgerItem, price, variant, variantAr);
    setBurgerItem(null);
  };

  const setQuantity = (lineId: string, change: number) => setCart((current) => current
    .map((line) => line.lineId === lineId ? { ...line, quantity: line.quantity + change } : line)
    .filter((line) => line.quantity > 0));
  const removeLine = (lineId: string) => setCart((current) => current.filter((line) => line.lineId !== lineId));
  const updateNote = (lineId: string, note: string) => setCart((current) => current.map((line) => line.lineId === lineId ? { ...line, note } : line));

  const buildMessage = () => {
    const heading = isAr ? 'طلب جديد من كور كوفي هاوس' : 'New order · Cor Coffee House';
    const lines = [
      heading,
      `${isAr ? 'الاسم' : 'Name'}: ${customerName.trim()}`,
      `${isAr ? 'نوع الطلب' : 'Order type'}: ${orderType === 'dine' ? t.dine : orderType === 'pickup' ? t.pickup : t.delivery}`,
      ...(orderType === 'delivery' ? [`${isAr ? 'العنوان' : 'Address'}: ${address.trim()}`] : []),
      '',
      ...cart.map((line) => {
        const name = isAr ? line.item.ar : line.item.name;
        const variant = line.variant ? ` (${isAr ? line.variantAr : line.variant})` : '';
        return `${line.quantity} × ${name}${variant} — ${formatPrice(line.price * line.quantity)}${line.note.trim() ? `\n  ${isAr ? 'ملاحظة' : 'Note'}: ${line.note.trim()}` : ''}`;
      }),
      '',
      `${isAr ? 'المجموع' : 'Subtotal'}: ${formatPrice(subtotal)}`,
    ];
    return lines.join('\n');
  };

  const sendWhatsApp = () => {
    if (!cart.length) return;
    if (!customerName.trim()) { setToast(t.enterName); return; }
    if (orderType === 'delivery' && !address.trim()) { setToast(t.enterAddress); return; }
    const message = buildMessage();
    setCopyText(message);
    const url = `https://wa.me/962790444016?text=${encodeURIComponent(message)}`;
    const opened = window.open(url, '_blank');
    if (!opened) {
      setShowCopy(true);
      setToast(t.popupBlocked);
    } else {
      opened.opener = null;
    }
  };

  const copyMessage = async () => {
    const message = copyText || buildMessage();
    try {
      await navigator.clipboard.writeText(message);
      setToast(t.copySuccess);
    } catch {
      setShowCopy(true);
      setCopyText(message);
      setToast(t.copyFailure);
    }
  };

  const scrollMenu = (which: 'Bar' | 'Kitchen') => {
    setActiveMenu(which);
    setCategory('All');
    document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' });
  };

  const displayCategory = (value: string) => isAr ? categoryArabic[value] || value : value;

  return (
    <div className={isAr ? 'arabic' : ''} dir={isAr ? 'rtl' : 'ltr'} data-testid="cor-home">
      <header className="site-header">
        <div className="shell nav">
          <a className="brand" href="#top" aria-label="Cor Coffee House home" data-testid="brand-home">
            <span className="brand-mark" aria-hidden="true">cor</span>
            <span className="brand-copy"><strong>Cor Coffee House</strong><span>corcoffeejo · Zarqa</span></span>
          </a>
          <nav className="nav-links" aria-label={isAr ? 'التنقل الرئيسي' : 'Main navigation'}>
            <a href="#story">{t.story}</a>
            <a href="#menu" onClick={() => scrollMenu('Bar')}>{t.bar}</a>
            <a href="#menu" onClick={() => scrollMenu('Kitchen')}>{t.kitchen}</a>
            <a href="#visit">{t.visit}</a>
          </nav>
          <div className="nav-actions">
            <button className="lang-btn" type="button" aria-label={isAr ? 'Switch to English' : 'التبديل إلى العربية'} onClick={() => setLang(isAr ? 'en' : 'ar')} data-testid="language-toggle">
              {isAr ? 'EN' : 'عربي'}
            </button>
            <button className="cart-nav" type="button" onClick={() => setCartOpen(true)} aria-label={`${t.cart}, ${cartCount} ${t.totalItems}`} data-testid="open-cart">
              <ShoppingBag size={16} aria-hidden="true" /> <span>{t.cart}</span><span className="cart-count">{cartCount}</span>
            </button>
          </div>
        </div>
      </header>

      <main id="top">
        <section className="shell hero" id="story" aria-labelledby="hero-heading">
          <div className="hero-copy">
            <div className="eyebrow">{t.heroEyebrow}</div>
            <h1 id="hero-heading">{t.titleFirst}<br /><em>{t.titleItalic}</em><br />{t.titleLast}</h1>
            <p className="hero-desc">{t.desc}</p>
            <div className="hero-meta">
              <span><MapPin size={14} /> Zarqa, Jordan</span>
              <span><Clock3 size={14} /> {t.openDaily}</span>
            </div>
            <div className="button-row">
              <a className="btn btn-dark" href="#menu" onClick={() => scrollMenu('Bar')} data-testid="explore-menu">{t.explore}<ArrowDownRight size={16} /></a>
              <button className="btn btn-outline" type="button" onClick={() => setCartOpen(true)} data-testid="hero-whatsapp">{t.whatsapp}<ArrowUpRight size={15} /></button>
            </div>
          </div>
          <div className="hero-visual">
            <img className="hero-photo" src={`${import.meta.env.BASE_URL}images/cor-reference/storefront.jpg`} alt={isAr ? 'واجهة كور كوفي هاوس في مدينة الشرق، الزرقاء' : 'Cor Coffee House storefront in Madent El-Sharq, Zarqa'} />
            <span className="hero-photo-shade" aria-hidden="true" />
            <span className="hero-photo-mark" aria-hidden="true"><span className="brand-mark">cor</span><small>YOUR PLACE<br />IN ZARQA</small></span>
            <div className="visual-caption"><strong>Cor Coffee House</strong><span>MADENT EL-SHARQ · ZARQA</span></div>
          </div>
        </section>

        <section className="shell photo-journal" aria-label={isAr ? 'من كور كوفي هاوس' : 'A little of Cor Coffee House'}>
          <div className="photo-journal-intro">
            <div className="eyebrow">{isAr ? 'من طاولتنا' : 'From our table'}</div>
            <h2>{isAr ? 'قهوة وأكل، ووقت على راحتك.' : 'Coffee, food, and time to stay.'}</h2>
            <p>{isAr ? 'تفاصيل يومية من المكان الذي يجمعنا.' : 'Everyday moments from the place that brings us together.'}</p>
          </div>
          <figure className="journal-photo journal-food">
            <img src={`${import.meta.env.BASE_URL}images/cor-reference/coffee-and-food.jpg`} alt={isAr ? 'قهوة وطبق من مطبخ كور' : 'Coffee and a plate from Cor’s kitchen'} loading="lazy" />
            <figcaption><span>{isAr ? 'من البار والمطبخ' : 'FROM THE BAR & KITCHEN'}</span><strong>{isAr ? 'حضّرناها بمحبة.' : 'Made for the table.'}</strong></figcaption>
          </figure>
          <figure className="journal-photo journal-v60">
            <img src={`${import.meta.env.BASE_URL}images/cor-reference/v60.jpg`} alt={isAr ? 'قهوة V60 من كور' : 'Cor’s V60 coffee'} loading="lazy" />
            <figcaption><span>POUR OVER · COR</span><strong>V60</strong></figcaption>
          </figure>
        </section>

        <section className="shell season" aria-labelledby="winter-title">
          <div className="season-art"><img src={`${import.meta.env.BASE_URL}images/cor-reference/winter-drink.jpg`} alt={isAr ? 'مشروب الشتاء من كور كوفي هاوس' : 'Cor Coffee House winter drink'} loading="lazy" /></div>
          <div className="season-content">
            <div className="eyebrow">{t.winterEyebrow}</div>
            <h2 id="winter-title">{t.winterTitle}</h2>
            <p>{t.winterText}</p>
            <button type="button" className="btn btn-outline" style={{ alignSelf:'flex-start', color:'#f6efe5', borderColor:'#655d55' }} onClick={() => {
              setActiveMenu('Bar'); setCategory('Hot Coffee · Lattes'); document.getElementById('menu')?.scrollIntoView({ behavior:'smooth' });
            }} data-testid="winter-menu">{t.winterButton}<ArrowUpRight size={15} /></button>
          </div>
        </section>

        <section className="section shell" id="menu" aria-labelledby="menu-title">
          <div className="section-heading">
            <div><div className="eyebrow">{t.menuEyebrow}</div><h2 id="menu-title">{t.menuTitle}</h2></div>
            <p>{t.menuSub}</p>
          </div>
          <div className="menu-frame">
            <div className="menu-toolbar">
              <div className="tabs" role="tablist" aria-label={isAr ? 'أقسام القائمة' : 'Menu sections'}>
                <button className={`tab ${activeMenu === 'Bar' ? 'active' : ''}`} role="tab" aria-selected={activeMenu === 'Bar'} onClick={() => { setActiveMenu('Bar'); setCategory('All'); }} data-testid="menu-tab-bar">{t.menuBar}</button>
                <button className={`tab ${activeMenu === 'Kitchen' ? 'active' : ''}`} role="tab" aria-selected={activeMenu === 'Kitchen'} onClick={() => { setActiveMenu('Kitchen'); setCategory('All'); }} data-testid="menu-tab-kitchen">{t.menuKitchen}</button>
              </div>
              <label className="searchbox"><Search size={15} aria-hidden="true" /><input type="search" value={search} maxLength={80} onChange={(e) => setSearch(e.target.value)} placeholder={t.search} aria-label={t.search} data-testid="menu-search" /></label>
            </div>
            <div className="category-row" role="group" aria-label={isAr ? 'تصفية حسب التصنيف' : 'Filter by category'}>
              <button className={`category-chip ${category === 'All' ? 'selected' : ''}`} onClick={() => setCategory('All')} type="button" data-testid="category-all">{isAr ? 'الكل' : 'Everything'}</button>
              {categories.map((c) => <button key={c} className={`category-chip ${category === c ? 'selected' : ''}`} onClick={() => setCategory(c)} type="button" data-testid={`category-${c.toLowerCase().replaceAll(/[^a-z0-9]+/g,'-')}`}>{displayCategory(c)}</button>)}
            </div>
            <div className="menu-grid" aria-live="polite" data-testid="menu-items">
              {visibleGroups.length ? visibleGroups.map(([group, items]) => (
                <article className="menu-category" key={group}>
                  <div className="category-title"><h3>{displayCategory(group)}</h3><span>{String(items.length).padStart(2,'0')} {isAr ? 'أصناف' : 'ITEMS'}</span></div>
                  {items.map((item) => (
                    <div className="menu-item" key={item.id} data-testid={`menu-item-${item.id}`}>
                      <div className="item-info"><strong>{isAr ? item.ar : item.name}</strong>{item.detail && <small>{item.detail}</small>}{item.burger && <small>{isAr ? '90 / 180 / 270 / 360 غرام · ساندويش أو وجبة' : '90 / 180 / 270 / 360 g · Sandwich or meal'}</small>}</div>
                      <div className="item-price"><span className="price">{item.burger ? '3.00–6.50 JD' : formatPrice(item.price)}</span><button type="button" className="add-btn" onClick={() => addItem(item)} aria-label={`${t.choose} ${isAr ? item.ar : item.name}`} data-testid={`add-${item.id}`}><Plus size={15} /></button></div>
                    </div>
                  ))}
                </article>
              )) : <div className="empty-results"><strong>{t.noResults}</strong>{t.clearSearch}</div>}
            </div>
          </div>
        </section>

        <section className="visit" id="visit" aria-labelledby="visit-title">
          <div className="shell visit-grid">
            <div>
              <div className="eyebrow">{t.visitEyebrow}</div><h2 id="visit-title">{t.visitTitle}</h2>
              <div className="visit-details">
                <div className="detail"><span>{t.location}</span><strong>{t.locationValue}</strong></div>
                <div className="detail"><span>{t.hoursLabel}</span><strong>{t.hours}</strong></div>
                <div className="detail"><span>{t.phoneLabel}</span><a href="tel:0790444016" dir="ltr">0790444016</a></div>
                <div className="detail"><span>{t.instagram}</span><a href="https://www.instagram.com/corcoffeejo/" target="_blank" rel="noreferrer">@corcoffeejo</a></div>
              </div>
            </div>
            <a className="map-card" href="https://www.google.com/maps/search/?api=1&query=Cor+Coffee+House+Madent+El-Sharq+Zarqa+Jordan" target="_blank" rel="noreferrer" aria-label={t.directions} data-testid="directions-link">
              <span className="map-pattern" /><span className="map-pin"><MapPin size={27} /></span>
              <span className="map-label"><strong>Cor Coffee House</strong><span>Madent El-Sharq · Zarqa</span></span>
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="shell">
          <div className="footer-top">
            <a className="brand footer-brand" href="#top">
              <span className="brand-mark" aria-hidden="true">cor</span>
              <span className="brand-copy"><strong>Cor Coffee House</strong><span>{t.tagline}</span></span>
            </a>
            <div className="footer-note">ZARQA · JORDAN&nbsp;&nbsp; / &nbsp;&nbsp;7:00 AM — 12:00 AM</div>
          </div>
          <div className="footer-bottom"><span>© Cor Coffee House · corcoffeejo</span><span className="footer-credit" lang="ar" dir="rtl">{t.footerLine}</span></div>
        </div>
      </footer>

      {cartOpen && <>
        <button className="drawer-backdrop" type="button" aria-label={isAr ? 'إغلاق الطلب' : 'Close order'} onClick={() => setCartOpen(false)} data-testid="cart-backdrop" />
        <aside className="cart-drawer" role="dialog" aria-modal="true" aria-labelledby="cart-title" data-testid="cart-drawer">
          <div className="drawer-head"><div><h2 id="cart-title">{t.cart}</h2><p>{t.cartSubtitle}</p></div><button className="icon-button" type="button" aria-label={isAr ? 'إغلاق' : 'Close'} onClick={() => setCartOpen(false)} data-testid="close-cart"><X size={17} /></button></div>
          <div className="cart-items">
            {!cart.length ? <div className="cart-empty"><div><Coffee size={27} /><strong>{t.emptyCart}</strong><span>{t.emptyCartSub}</span></div></div> :
              cart.map((line) => <div className="cart-line" key={line.lineId} data-testid={`cart-line-${line.item.id}`}>
                <div className="line-top"><div><strong>{isAr ? line.item.ar : line.item.name}</strong>{line.variant && <small>{isAr ? line.variantAr : line.variant}</small>}</div><span className="line-price">{formatPrice(line.price * line.quantity)}</span></div>
                <div className="line-actions"><div className="quantity" aria-label={isAr ? 'الكمية' : 'Quantity'}>
                  <button type="button" aria-label={isAr ? 'تقليل الكمية' : 'Decrease quantity'} onClick={() => setQuantity(line.lineId,-1)} data-testid={`decrease-${line.item.id}`}><Minus size={13} /></button>
                  <span>{line.quantity}</span>
                  <button type="button" aria-label={isAr ? 'زيادة الكمية' : 'Increase quantity'} onClick={() => setQuantity(line.lineId,1)} data-testid={`increase-${line.item.id}`}><Plus size={13} /></button>
                </div><button type="button" className="remove-btn" onClick={() => removeLine(line.lineId)} data-testid={`remove-${line.item.id}`}><Trash2 size={13} />{t.remove}</button></div>
                <label className="sr-only" htmlFor={`note-${line.lineId}`}>{t.notePlaceholder}</label>
                <input className="item-note" id={`note-${line.lineId}`} maxLength={240} placeholder={t.notePlaceholder} value={line.note} onChange={(e) => updateNote(line.lineId,e.target.value)} data-testid={`note-${line.item.id}`} />
              </div>)}
          </div>
          <div className="checkout">
            <p className="checkout-title">{t.orderType}</p>
            <div className="order-types" role="group" aria-label={t.orderType}>
              {(['dine','pickup','delivery'] as OrderType[]).map((type) => <button key={type} className={`order-type ${orderType === type ? 'active' : ''}`} type="button" aria-pressed={orderType === type} onClick={() => setOrderType(type)} data-testid={`order-type-${type}`}>{type === 'dine' ? t.dine : type === 'pickup' ? t.pickup : t.delivery}</button>)}
            </div>
            {orderType === 'delivery' && <div className="field"><label htmlFor="order-address">{t.neighborhood} · {t.deliveryArea}</label><textarea id="order-address" maxLength={240} placeholder={t.addressPlaceholder} value={address} onChange={(e) => setAddress(e.target.value)} data-testid="customer-address" /></div>}
            <div className="field"><label htmlFor="customer-name">{t.yourName}</label><input id="customer-name" maxLength={80} placeholder={t.namePlaceholder} value={customerName} onChange={(e) => setCustomerName(e.target.value)} data-testid="customer-name" /></div>
            <div className="total-row"><span>{t.subtotal}</span><strong>{formatPrice(subtotal)}</strong></div>
            <button type="button" className="btn btn-dark" onClick={sendWhatsApp} disabled={!cart.length} data-testid="send-whatsapp"><ShoppingBag size={16} />{t.send}<ArrowUpRight size={15} /></button>
            {showCopy && <><button type="button" className="copy-fallback" onClick={copyMessage} data-testid="copy-order">{t.copy}</button><label className="sr-only" htmlFor="copy-order-message">{isAr ? 'رسالة الطلب' : 'Order message'}</label><textarea id="copy-order-message" className="item-note" value={copyText || buildMessage()} readOnly rows={5} data-testid="copy-order-message" /></>}
          </div>
        </aside>
      </>}

      {burgerItem && <div className="burger-modal-backdrop" role="presentation" onMouseDown={(e) => { if (e.target === e.currentTarget) setBurgerItem(null); }}>
        <section className="burger-modal" role="dialog" aria-modal="true" aria-labelledby="burger-dialog-title" data-testid="burger-selector">
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', gap:15 }}>
            <div><h2 id="burger-dialog-title">{isAr ? burgerItem.ar : burgerItem.name}</h2><p>{t.burgerInfo}</p></div>
            <button className="icon-button" type="button" aria-label={isAr ? 'إغلاق' : 'Close'} onClick={() => setBurgerItem(null)}><X size={17} /></button>
          </div>
          <strong style={{ fontSize:11 }}>{t.burgerSize}</strong>
          <div className="choice-row">
            {(['Single','Double','Triple','4x4'] as const).map((size) => <button key={size} type="button" className={`choice ${burgerSize === size ? 'active' : ''}`} aria-pressed={burgerSize === size} onClick={() => setBurgerSize(size)} data-testid={`burger-size-${size}`}>{isAr ? ({Single:'سنجل',Double:'دبل',Triple:'تريبل','4x4':'4×4'}[size]) : size}<br /><small>{({Single:'90g',Double:'180g',Triple:'270g','4x4':'360g'})[size]}</small></button>)}
          </div>
          <strong style={{ fontSize:11 }}>{t.burgerServe}</strong>
          <div className="choice-row">
            {(['Sandwich','Meal'] as const).map((serve) => <button key={serve} type="button" className={`choice ${burgerServe === serve ? 'active' : ''}`} aria-pressed={burgerServe === serve} onClick={() => setBurgerServe(serve)} data-testid={`burger-serve-${serve.toLowerCase()}`}>{isAr ? (serve === 'Meal' ? t.meal : t.sandwich) : serve}</button>)}
          </div>
          <button type="button" className="btn btn-dark" onClick={confirmBurger} data-testid="confirm-burger">{t.addToOrder} · {formatPrice(({Single:[3,3.5],Double:[4,4.5],Triple:[5,5.5],'4x4':[6,6.5]} as Record<string,[number,number]>)[burgerSize][burgerServe === 'Meal' ? 1 : 0])}</button>
        </section>
      </div>}
      {toast && <div role="status" className="toast" data-testid="app-toast">{toast}</div>}
    </div>
  );
}

export default App;
