// Advertising Management System

export interface AdUnit {
  id: string;
  name: string;
  type: 'banner' | 'display' | 'affiliate';
  placement: 'redirect' | 'homepage' | 'dashboard';
  content: string;
  isActive: boolean;
  targetUsers: 'free' | 'premium' | 'all';
}

export interface AffiliateLink {
  id: string;
  title: string;
  description: string;
  url: string;
  imageUrl?: string;
  commission: string;
  isActive: boolean;
}

// Mock data for advertising units
export const mockAdUnits: AdUnit[] = [
  {
    id: '1',
    name: 'إعلان صفحة إعادة التوجيه',
    type: 'display',
    placement: 'redirect',
    content: `
      <div class="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-xl p-6 text-center">
        <h3 class="text-lg font-bold text-blue-800 mb-2">إعلان مدفوع</h3>
        <p class="text-blue-600 mb-4">اكتشف خدماتنا المتميزة واحص�� على خصم 20%</p>
        <button class="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold transition-colors">
          اعرف المزيد
        </button>
      </div>
    `,
    isActive: true,
    targetUsers: 'free'
  },
  {
    id: '2',
    name: 'بانر الصفحة الرئيسية',
    type: 'banner',
    placement: 'homepage',
    content: `
      <div class="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-xl p-4 text-center">
        <p class="text-green-700 font-medium">🎯 خدمات استضافة مواقع متطورة - ابدأ مجاناً اليوم!</p>
      </div>
    `,
    isActive: true,
    targetUsers: 'free'
  }
];

// Mock data for affiliate marketing
export const mockAffiliateLinks: AffiliateLink[] = [
  {
    id: '1',
    title: 'خدمات استضافة المواقع',
    description: 'استضافة سريعة وموثوقة مع دعم تقني 24/7',
    url: 'https://affiliate-link-1.com',
    imageUrl: '/placeholder-hosting.jpg',
    commission: '30%',
    isActive: true
  },
  {
    id: '2',
    title: 'أدوات التسويق الرقمي',
    description: 'مجموعة شاملة من أدوات التسويق والتحليلات',
    url: 'https://affiliate-link-2.com',
    imageUrl: '/placeholder-marketing.jpg',
    commission: '25%',
    isActive: true
  },
  {
    id: '3',
    title: 'دورات البرمجة العربية',
    description: 'تعلم البرمجة من الصفر باللغة العربية',
    url: 'https://affiliate-link-3.com',
    imageUrl: '/placeholder-course.jpg',
    commission: '40%',
    isActive: true
  }
];

// Get active ad units for specific placement
export function getAdUnitsForPlacement(placement: AdUnit['placement'], userType: 'free' | 'premium' = 'free'): AdUnit[] {
  return mockAdUnits.filter(ad => 
    ad.placement === placement && 
    ad.isActive && 
    (ad.targetUsers === userType || ad.targetUsers === 'all')
  );
}

// Get random affiliate link for rotation
export function getRandomAffiliateLink(): AffiliateLink | null {
  const activeLinks = mockAffiliateLinks.filter(link => link.isActive);
  if (activeLinks.length === 0) return null;
  
  const randomIndex = Math.floor(Math.random() * activeLinks.length);
  return activeLinks[randomIndex];
}

// Simulate Google AdSense integration
export function renderGoogleAd(adSlot: string): string {
  return `
    <div class="google-ad-container">
      <ins class="adsbygoogle"
           style="display:block"
           data-ad-client="ca-pub-XXXXXXXXX"
           data-ad-slot="${adSlot}"
           data-ad-format="auto"
           data-full-width-responsive="true"></ins>
      <script>
           (adsbygoogle = window.adsbygoogle || []).push({});
      </script>
    </div>
  `;
}

// Track ad impressions and clicks
export function trackAdInteraction(adId: string, action: 'impression' | 'click'): void {
  // In production, this would send data to analytics
  console.log(`Ad ${adId} ${action} tracked`);
}
