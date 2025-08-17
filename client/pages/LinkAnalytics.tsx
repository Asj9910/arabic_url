import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { 
  ArrowLeft, 
  TrendingUp, 
  Users, 
  Globe, 
  Calendar,
  Eye,
  MousePointer,
  Share2,
  MapPin,
  Clock,
  BarChart3
} from "lucide-react";
import Navigation from "../components/Navigation";

interface AnalyticsData {
  totalClicks: number;
  uniqueVisitors: number;
  clicksToday: number;
  clicksThisWeek: number;
  clicksThisMonth: number;
  dailyStats: Array<{ date: string; clicks: number; visitors: number }>;
  topCountries: Array<{ country: string; clicks: number; percentage: number }>;
  topCities: Array<{ city: string; clicks: number; percentage: number }>;
  topReferrers: Array<{ source: string; clicks: number; percentage: number }>;
  deviceTypes: Array<{ device: string; clicks: number; percentage: number }>;
  hourlyDistribution: Array<{ hour: number; clicks: number }>;
  weeklyDistribution: Array<{ day: string; clicks: number }>;
}

export default function LinkAnalytics() {
  const { shortCode } = useParams();
  const [timeRange, setTimeRange] = useState<"7d" | "30d" | "90d" | "1y">("30d");
  const [loading, setLoading] = useState(true);

  // Mock analytics data
  const [analyticsData] = useState<AnalyticsData>({
    totalClicks: 1456,
    uniqueVisitors: 892,
    clicksToday: 45,
    clicksThisWeek: 234,
    clicksThisMonth: 567,
    dailyStats: [
      { date: "2025-01-01", clicks: 23, visitors: 18 },
      { date: "2025-01-02", clicks: 34, visitors: 28 },
      { date: "2025-01-03", clicks: 45, visitors: 32 },
      { date: "2025-01-04", clicks: 56, visitors: 41 },
      { date: "2025-01-05", clicks: 67, visitors: 48 },
      { date: "2025-01-06", clicks: 43, visitors: 35 },
      { date: "2025-01-07", clicks: 52, visitors: 39 },
      { date: "2025-01-08", clicks: 78, visitors: 61 },
      { date: "2025-01-09", clicks: 45, visitors: 34 }
    ],
    topCountries: [
      { country: "السعودية", clicks: 623, percentage: 43 },
      { country: "الإمارات", clicks: 291, percentage: 20 },
      { country: "الكويت", clicks: 218, percentage: 15 },
      { country: "قطر", clicks: 175, percentage: 12 },
      { country: "البحرين", clicks: 149, percentage: 10 }
    ],
    topCities: [
      { city: "الرياض", clicks: 324, percentage: 22 },
      { city: "دبي", clicks: 198, percentage: 14 },
      { city: "جدة", clicks: 167, percentage: 11 },
      { city: "الكويت", clicks: 145, percentage: 10 },
      { city: "الدوحة", clicks: 132, percentage: 9 }
    ],
    topReferrers: [
      { source: "تويتر", clicks: 445, percentage: 31 },
      { source: "مباشر", clicks: 367, percentage: 25 },
      { source: "فيسبوك", clicks: 289, percentage: 20 },
      { source: "واتساب", clicks: 201, percentage: 14 },
      { source: "لينكد إن", clicks: 154, percentage: 10 }
    ],
    deviceTypes: [
      { device: "الهاتف المحمول", clicks: 892, percentage: 61 },
      { device: "الكمبيوتر المكتبي", clicks: 378, percentage: 26 },
      { device: "الجهاز اللوحي", clicks: 186, percentage: 13 }
    ],
    hourlyDistribution: [
      { hour: 0, clicks: 12 }, { hour: 1, clicks: 8 }, { hour: 2, clicks: 5 },
      { hour: 3, clicks: 3 }, { hour: 4, clicks: 2 }, { hour: 5, clicks: 4 },
      { hour: 6, clicks: 15 }, { hour: 7, clicks: 28 }, { hour: 8, clicks: 45 },
      { hour: 9, clicks: 67 }, { hour: 10, clicks: 78 }, { hour: 11, clicks: 82 },
      { hour: 12, clicks: 89 }, { hour: 13, clicks: 95 }, { hour: 14, clicks: 92 },
      { hour: 15, clicks: 88 }, { hour: 16, clicks: 84 }, { hour: 17, clicks: 76 },
      { hour: 18, clicks: 69 }, { hour: 19, clicks: 58 }, { hour: 20, clicks: 47 },
      { hour: 21, clicks: 38 }, { hour: 22, clicks: 28 }, { hour: 23, clicks: 18 }
    ],
    weeklyDistribution: [
      { day: "الأحد", clicks: 198 },
      { day: "الاثنين", clicks: 234 },
      { day: "الثلاثاء", clicks: 189 },
      { day: "الأربعاء", clicks: 267 },
      { day: "الخميس", clicks: 298 },
      { day: "الجمعة", clicks: 156 },
      { day: "السبت", clicks: 114 }
    ]
  });

  useEffect(() => {
    // Simulate loading
    setTimeout(() => setLoading(false), 1000);
  }, [timeRange]);

  const formatNumber = (num: number) => {
    return num.toLocaleString('ar');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 arabic-calligraphy">
        <Navigation />
        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-gray-600">جاري تحميل الإحصائيات...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 arabic-calligraphy">
      <Navigation />
      
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-4">
            <Link
              to="/dashboard"
              className="flex items-center gap-2 text-gray-600 hover:text-primary transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              العودة للوحة التحكم
            </Link>
          </div>
          
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-800 mb-2">تحليلات مفصلة</h1>
              <div className="flex items-center gap-3">
                <span className="text-gray-600">الرابط المقصر:</span>
                <span className="font-mono text-primary bg-primary/10 px-3 py-1 rounded-lg" dir="ltr">
                  رابط.موقع/{shortCode}
                </span>
              </div>
            </div>
            
            {/* Time Range Selector */}
            <div className="flex flex-wrap gap-2">
              {[
                { value: "7d", label: "7 أيام" },
                { value: "30d", label: "30 يوم" },
                { value: "90d", label: "90 يوم" },
                { value: "1y", label: "سنة" }
              ].map((range) => (
                <button
                  key={range.value}
                  onClick={() => setTimeRange(range.value as any)}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    timeRange === range.value
                      ? "bg-primary text-white"
                      : "bg-white text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  {range.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-6 mb-8">
          <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
            <MousePointer className="w-8 h-8 text-primary mx-auto mb-3" />
            <p className="text-2xl font-bold text-gray-800">{formatNumber(analyticsData.totalClicks)}</p>
            <p className="text-gray-600 text-sm">إجمالي النقرات</p>
          </div>
          
          <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
            <Users className="w-8 h-8 text-blue-600 mx-auto mb-3" />
            <p className="text-2xl font-bold text-gray-800">{formatNumber(analyticsData.uniqueVisitors)}</p>
            <p className="text-gray-600 text-sm">زوار فريدون</p>
          </div>
          
          <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
            <Calendar className="w-8 h-8 text-green-600 mx-auto mb-3" />
            <p className="text-2xl font-bold text-gray-800">{formatNumber(analyticsData.clicksToday)}</p>
            <p className="text-gray-600 text-sm">اليوم</p>
          </div>
          
          <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
            <TrendingUp className="w-8 h-8 text-purple-600 mx-auto mb-3" />
            <p className="text-2xl font-bold text-gray-800">{formatNumber(analyticsData.clicksThisWeek)}</p>
            <p className="text-gray-600 text-sm">هذا الأسبوع</p>
          </div>
          
          <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
            <BarChart3 className="w-8 h-8 text-amber-600 mx-auto mb-3" />
            <p className="text-2xl font-bold text-gray-800">{formatNumber(analyticsData.clicksThisMonth)}</p>
            <p className="text-gray-600 text-sm">هذا الشهر</p>
          </div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 mb-8">
          {/* Daily Clicks Chart */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-6 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-primary" />
              النقرات اليومية
            </h3>
            <div className="space-y-3">
              {analyticsData.dailyStats.slice(-7).map((day, index) => (
                <div key={index} className="flex items-center justify-between">
                  <span className="text-gray-600 w-20">{new Date(day.date).toLocaleDateString('ar', { weekday: 'short' })}</span>
                  <div className="flex-1 mx-4">
                    <div className="bg-gray-200 rounded-full h-3">
                      <div 
                        className="bg-gradient-to-r from-primary to-secondary h-3 rounded-full"
                        style={{ width: `${(day.clicks / 100) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                  <span className="font-semibold text-gray-800 w-8">{day.clicks}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Hourly Distribution */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-6 flex items-center gap-2">
              <Clock className="w-5 h-5 text-primary" />
              التوزيع الساعي للنقرات
            </h3>
            <div className="grid grid-cols-6 gap-2">
              {analyticsData.hourlyDistribution.map((hour) => (
                <div key={hour.hour} className="text-center">
                  <div 
                    className="bg-gradient-to-t from-primary to-primary/50 rounded-sm mb-1"
                    style={{ height: `${(hour.clicks / 100) * 40 + 10}px` }}
                  ></div>
                  <span className="text-xs text-gray-500">{hour.hour}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Geographic and Traffic Data */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 mb-8">
          {/* Top Countries */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-6 flex items-center gap-2">
              <Globe className="w-5 h-5 text-primary" />
              أعلى الدول ({formatNumber(analyticsData.topCountries.reduce((sum, c) => sum + c.clicks, 0))} نقرة)
            </h3>
            <div className="space-y-4">
              {analyticsData.topCountries.map((country, index) => (
                <div key={index}>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-gray-700 font-medium">{country.country}</span>
                    <div className="text-left">
                      <span className="text-gray-800 font-semibold">{formatNumber(country.clicks)}</span>
                      <span className="text-gray-500 text-sm mr-2">({country.percentage}%)</span>
                    </div>
                  </div>
                  <div className="bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-primary h-2 rounded-full"
                      style={{ width: `${country.percentage}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Top Cities */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-6 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-primary" />
              أعلى المدن
            </h3>
            <div className="space-y-4">
              {analyticsData.topCities.map((city, index) => (
                <div key={index}>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-gray-700 font-medium">{city.city}</span>
                    <div className="text-left">
                      <span className="text-gray-800 font-semibold">{formatNumber(city.clicks)}</span>
                      <span className="text-gray-500 text-sm mr-2">({city.percentage}%)</span>
                    </div>
                  </div>
                  <div className="bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-secondary h-2 rounded-full"
                      style={{ width: `${city.percentage}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Referrers and Device Types */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {/* Top Referrers */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-6 flex items-center gap-2">
              <Share2 className="w-5 h-5 text-primary" />
              مصادر الزيارات
            </h3>
            <div className="space-y-3">
              {analyticsData.topReferrers.map((referrer, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="text-gray-700 font-medium">{referrer.source}</span>
                  <div className="text-left">
                    <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-semibold">
                      {formatNumber(referrer.clicks)}
                    </span>
                    <span className="text-gray-500 text-xs mr-2">({referrer.percentage}%)</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Device Types */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-6 flex items-center gap-2">
              <Eye className="w-5 h-5 text-primary" />
              أنواع الأجهزة
            </h3>
            <div className="space-y-4">
              {analyticsData.deviceTypes.map((device, index) => (
                <div key={index}>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-gray-700 font-medium">{device.device}</span>
                    <div className="text-left">
                      <span className="text-gray-800 font-semibold">{formatNumber(device.clicks)}</span>
                      <span className="text-gray-500 text-sm mr-2">({device.percentage}%)</span>
                    </div>
                  </div>
                  <div className="bg-gray-200 rounded-full h-3">
                    <div 
                      className="bg-gradient-to-r from-primary to-secondary h-3 rounded-full"
                      style={{ width: `${device.percentage}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
