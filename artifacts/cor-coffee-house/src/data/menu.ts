export type MenuItem = {
  id: string;
  name: string;
  ar: string;
  price: number;
  category: string;
  group: 'Bar' | 'Kitchen';
  detail?: string;
  burger?: boolean;
};

const item = (id: string, name: string, ar: string, price: number, category: string, group: 'Bar' | 'Kitchen', detail?: string, burger = false): MenuItem =>
  ({ id, name, ar, price, category, group, detail, burger });

export const menuItems: MenuItem[] = [
  ...[
    ['Spanish','سبانيش',3],['Pistachio','فستق',3],['White Mocha','وايت موكا',3],['Dark Mocha','دارك موكا',3],
    ['Salted Caramel','كراميل مملح',3],['Caramel Macchiato','كراميل مكياتو',3],['Coco Moco','كوكو موكو',3],
  ].map(([n,a,p]) => item(`hot-latte-${String(n).toLowerCase().replaceAll(' ','-')}`,String(n),String(a),Number(p),'Hot Coffee · Lattes','Bar')),
  ...[
    ['American','أمريكان',2],['Americano','أمريكانو',2],['Chemex','كيمكس',3],['Red Eye','ريد آي',3],['V60','V60',3],
  ].map(([n,a,p]) => item(`hot-strong-${String(n).toLowerCase().replaceAll(' ','-')}`,String(n),String(a),Number(p),'Hot Coffee · Strong','Bar')),
  ...[
    ['Espresso','إسبريسو',1.75],['Turkish','تركي',2],['Cortado','كورتادو',2.25],['Flat White','فلات وايت',2.25],['Cappuccino','كابتشينو',2.5],
  ].map(([n,a,p]) => item(`hot-classic-${String(n).toLowerCase().replaceAll(' ','-')}`,String(n),String(a),Number(p),'Hot Coffee · Classic','Bar')),
  ...[
    ['Salted Caramel','كراميل مملح',3],['Spanish','سبانيش',3],['Pistachio','فستق',3],['White Mocha','وايت موكا',3],
    ['Dark Mocha','دارك موكا',3],['Caramel Frappe','كراميل فرابيه',3.5],['Americano','أمريكانو',2],
    ['Coco Mocho','كوكو موكو',3],['Affogatto','أفوجاتو',2.5],['V60','V60',3],
  ].map(([n,a,p]) => item(`iced-${String(n).toLowerCase().replaceAll(' ','-')}`,String(n),String(a),Number(p),'Iced Coffee · Flavored','Bar')),
  ...[
    ['Bonsai','بونساي',3,'Smoothies'],['East','إيست',3,'Smoothies'],['Minty','مينتي',3,'Smoothies'],
    ['Blue Moon','بلو مون',3,'Mojito'],['Red Chill','ريد تشيل',3,'Mojito'],['Tropical','تروبيكال',3,'Mojito'],
    ['Peach','خوخ',2.5,'Iced Tea & Juice'],['Raspberry','توت العليق',2.5,'Iced Tea & Juice'],['Orange Juice','عصير برتقال',2.5,'Iced Tea & Juice'],
    ['Himalayan','هيمالايا',3.5,'Milkshakes'],['Choco Coco','شوكو كوكو',3.5,'Milkshakes'],['Fruit','فواكه',3.5,'Milkshakes'],
    ['Pistachio','فستق',3.5,'Milkshakes'],['Arabica','أرابيكا',3.5,'Milkshakes'],['Strawberry','فراولة',3.5,'Milkshakes'],
  ].map(([n,a,p,c]) => item(`extras-${String(c).toLowerCase().replaceAll(' ','-')}-${String(n).toLowerCase().replaceAll(' ','-')}`,String(n),String(a),Number(p),`Extras · ${String(c)}`,'Bar')),
  ...[
    ['Single','سنجل',3,3.5,'90g'],['Double','دبل',4,4.5,'180g'],['Triple','تريبل',5,5.5,'270g'],['4x4','4×4',6,6.5,'360g'],
  ].map(([n,a,p,m,d]) => item(`burger-${String(n).toLowerCase()}`,String(n),String(a),Number(p),'Burgers','Kitchen',`${d} · Sandwich`,true)),
  ...[
    ['Turkey Cheese','تركي وجبنة',2.5,'Breakfast'],['Roast Beef','روست بيف',2.75,'Breakfast'],['Halloumi Sandwich','ساندويش حلوم',2.5,'Breakfast'],
    ['Blueberry Cheesecake','تشيزكيك توت أزرق',3,'Dessert'],['Tiramisu','تيراميسو',3,'Dessert'],['Chocolate Crunch Cake','كيكة كرانش شوكولاتة',3.5,'Dessert'],
    ['Cookies','كوكيز',1,'Dessert'],['Nutella Cheesecake','تشيزكيك نوتيلا',3.5,'Dessert'],['Coffee Cake','كيكة القهوة',2.5,'Dessert'],['Chocolate Tiramisu','تيراميسو شوكولاتة',3.25,'Dessert'],
    ['Halloumi','حلوم',3,'Salads'],['Caesar','سيزر',3,'Salads'],['Rocca','روكا',3,'Salads'],
    ['Pesto Pasta','باستا بيستو',3.5,'Dinner'],['Club Sandwich','كلوب ساندويش',3,'Dinner'],['Tuna Sandwich','ساندويش تونة',3,'Dinner'],
    ['Fries','بطاطا مقلية',1,'Add-ons'],['Loaded Fries','بطاطا محملة',3.5,'Add-ons'],['Extra Patty','قطعة برغر إضافية',1,'Add-ons'],['Jalapeno','هالبينو',.5,'Add-ons'],['Sauce','صوص',.5,'Add-ons'],
  ].map(([n,a,p,c]) => item(`kitchen-${String(c).toLowerCase().replaceAll(' ','-')}-${String(n).toLowerCase().replaceAll(' ','-')}`,String(n),String(a),Number(p),String(c),'Kitchen')),
];

export const categoryArabic: Record<string,string> = {
  'Hot Coffee · Lattes':'قهوة ساخنة · لاتيه','Hot Coffee · Strong':'قهوة ساخنة · قوية','Hot Coffee · Classic':'قهوة ساخنة · كلاسيك',
  'Iced Coffee · Flavored':'قهوة باردة · منكّهة','Extras · Smoothies':'إضافات · سموذي','Extras · Mojito':'إضافات · موهيتو',
  'Extras · Iced Tea & Juice':'إضافات · شاي مثلج وعصير','Extras · Milkshakes':'إضافات · ميلك شيك',
  Burgers:'برغر','Breakfast':'فطور','Dessert':'حلويات','Salads':'سلطات','Dinner':'عشاء','Add-ons':'إضافات',
};
