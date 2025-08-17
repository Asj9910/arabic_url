import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Link,
  Copy,
  Edit3,
  Trash2,
  BarChart3,
  Calendar,
  Upload,
  Globe,
  TrendingUp,
  Users,
  MapPin,
  AlertTriangle,
  QrCode,
  LogOut,
  Crown,
} from "lucide-react";
import Navigation from "../components/Navigation";
import { shortenUrl } from "../lib/urlGenerator";
import { generateQRCodeSVG, downloadQRCode, getQRCodeStats } from "../lib/qrCode";
import { useAuth, requirePremium } from "../lib/auth";

interface ShortLink {
  id: string;
  shortCode: string;
  originalUrl: string;
  clicks: number;
  createdAt: string;
}

export default function Dashboard() {
  const navigate = useNavigate();
  const { user, isAuthenticated, signOut } = useAuth();

  // Redirect if not authenticated
  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/register");
    }
  }, [isAuthenticated, navigate]);

  // Show loading if checking auth
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 arabic-calligraphy">
        <Navigation />
        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-gray-600">جاري التحقق من صحة الدخول...</p>
          </div>
        </div>
      </div>
    );
  }

  const isPremiumUser = user?.subscription === 'premium';

  const [links] = useState<ShortLink[]>([
    {
      id: "1",
      shortCode: "س١٢ت٣",
      originalUrl: "https://example.com/very-long-url-that-needs-shortening",
      clicks: 156,
      createdAt: "2024-01-15",
    },
    {
      id: "2",
      shortCode: "ب٤٥ك٦",
      originalUrl: "https://another-example.com/another-long-url",
      clicks: 89,
      createdAt: "2024-01-14",
    },
    {
      id: "3",
      shortCode: "ن٧٨م٩",
      originalUrl: "https://third-example.com/yet-another-url",
      clicks: 234,
      createdAt: "2024-01-13",
    },
  ]);

  const [showBulkUpload, setShowBulkUpload] = useState(false);
  const [showCustomLink, setShowCustomLink] = useState(false);
  const [newUrl, setNewUrl] = useState("");
  const [customSlug, setCustomSlug] = useState("");
  const [linkError, setLinkError] = useState("");
  const [linkLoading, setLinkLoading] = useState(false);

  // Advanced link management
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState<"all" | "active" | "expired">("all");
  const [sortBy, setSortBy] = useState<"date" | "clicks" | "name">("date");
  const [editingLink, setEditingLink] = useState<ShortLink | null>(null);
  const [qrCodeLink, setQrCodeLink] = useState<ShortLink | null>(null);

  // Analytics data
  const analyticsData = {
    dailyClicks: [
      { day: "السبت", clicks: 45 },
      { day: "الأحد", clicks: 52 },
      { day: "الاثنين", clicks: 38 },
      { day: "الثلاثاء", clicks: 64 },
      { day: "الأربعاء", clicks: 71 },
      { day: "الخميس", clicks: 58 },
      { day: "الجمعة", clicks: 49 },
    ],
    topCountries: [
      { country: "السعودية", percentage: 45, clicks: 218 },
      { country: "الإمارات", percentage: 22, clicks: 106 },
      { country: "الكويت", percentage: 18, clicks: 87 },
      { country: "قطر", percentage: 15, clicks: 68 },
    ],
    topReferrers: [
      { source: "تويتر", clicks: 145 },
      { source: "فيسبوك", clicks: 98 },
      { source: "واتساب", clicks: 76 },
      { source: "مباشر", clicks: 160 },
    ],
  };

  const copyLink = (shortCode: string) => {
    navigator.clipboard.writeText(`رابط.موقع/${shortCode}`);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("ar");
  };

  const handleCreateLink = async () => {
    if (!newUrl.trim()) {
      setLinkError("يرجى إدخال الرابط الأصلي");
      return;
    }

    setLinkLoading(true);
    setLinkError("");

    try {
      const result = await shortenUrl(newUrl, customSlug || undefined);

      if (result.success) {
        // In production, would refresh the links list here
        setShowCustomLink(false);
        setNewUrl("");
        setCustomSlug("");
        // Show success message or update the links list
      } else {
        setLinkError(result.error || "حدث خطأ غير متوقع");
      }
    } catch (err) {
      setLinkError("حدث خطأ في الاتصال، يرجى المحاولة مرة أخرى");
    }

    setLinkLoading(false);
  };

  // Filter and search links
  const filteredLinks = links.filter(link => {
    const matchesSearch = link.originalUrl.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         link.shortCode.includes(searchTerm);

    // For demo purposes, assuming all links are active
    const matchesFilter = filterStatus === "all" || filterStatus === "active";

    return matchesSearch && matchesFilter;
  }).sort((a, b) => {
    switch (sortBy) {
      case "clicks":
        return b.clicks - a.clicks;
      case "name":
        return a.originalUrl.localeCompare(b.originalUrl);
      case "date":
      default:
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    }
  });

  const handleEditLink = (link: ShortLink) => {
    setEditingLink(link);
  };

  const handleUpdateLink = (updatedUrl: string) => {
    // In production, this would update the database
    console.log("Updating link:", editingLink?.id, "to:", updatedUrl);
    setEditingLink(null);
  };

  const handleDeleteLink = (linkId: string) => {
    if (window.confirm("هل أنت متأكد من حذف هذا الرابط؟")) {
      // In production, this would delete from database
      console.log("Deleting link:", linkId);
    }
  };

  const handleShowQRCode = (link: ShortLink) => {
    setQrCodeLink(link);
  };

  const handleDownloadQRCode = (link: ShortLink) => {
    const fullUrl = `رابط.موقع/${link.shortCode}`;
    downloadQRCode(fullUrl, `qr-${link.shortCode}.png`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 arabic-calligraphy">
      <Navigation />
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-3xl font-bold text-gray-800">
                  {isPremiumUser ? "لوحة التحكم الاحترافية" : "لوحة التحكم"}
                </h1>
                {isPremiumUser && (
                  <div className="bg-gradient-to-r from-primary to-secondary text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
                    <Crown className="w-4 h-4" />
                    احترافي
                  </div>
                )}
              </div>
              <p className="text-gray-600">
                مرحباً {user?.name || user?.email} • {isPremiumUser ? "إدارة الروابط المقصرة وتحليل الإحصائيات المتقدمة" : "إدارة الروابط المقصرة الأساسية"}
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              {isPremiumUser && (
                <>
                  <button
                    onClick={() => setShowBulkUpload(true)}
                    className="bg-secondary hover:bg-secondary/90 text-black px-4 py-2 rounded-xl font-semibold transition-colors flex items-center gap-2"
                  >
                    <Upload className="w-4 h-4" />
                    رفع دفعة واحدة
                  </button>
                  <button
                    onClick={() => setShowCustomLink(true)}
                    className="bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-xl font-semibold transition-colors flex items-center gap-2"
                  >
                    <Link className="w-4 h-4" />
                    رابط مخصص
                  </button>
                </>
              )}

              {!isPremiumUser && (
                <button
                  onClick={() => navigate("/register")}
                  className="bg-gradient-to-r from-primary to-secondary text-white px-4 py-2 rounded-xl font-semibold transition-colors flex items-center gap-2"
                >
                  <Crown className="w-4 h-4" />
                  ترقية للاحترافي
                </button>
              )}

              <button
                onClick={signOut}
                className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-4 py-2 rounded-xl font-semibold transition-colors flex items-center gap-2"
              >
                <LogOut className="w-4 h-4" />
                خروج
              </button>
            </div>
          </div>
        </div>

        {/* Advanced Analytics Section */}
        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          {/* Daily Clicks Chart */}
          <div className="lg:col-span-2 bg-white rounded-2xl shadow-lg p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-6 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-primary" />
              النقرات اليومية (آخر 7 أيام)
            </h3>
            <div className="space-y-3">
              {analyticsData.dailyClicks.map((day, index) => (
                <div key={index} className="flex items-center justify-between">
                  <span className="text-gray-600 w-16">{day.day}</span>
                  <div className="flex-1 mx-4">
                    <div className="bg-gray-200 rounded-full h-3">
                      <div
                        className="bg-gradient-to-r from-primary to-secondary h-3 rounded-full"
                        style={{ width: `${(day.clicks / 80) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                  <span className="font-semibold text-gray-800 w-8">
                    {day.clicks}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Top Countries */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-6 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-primary" />
              أعلى ال��ول
            </h3>
            <div className="space-y-4">
              {analyticsData.topCountries.map((country, index) => (
                <div key={index}>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-gray-700">{country.country}</span>
                    <span className="text-sm text-gray-500">
                      {country.clicks}
                    </span>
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
        </div>

        {/* Secondary Analytics Row */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* Top Referrers */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-6 flex items-center gap-2">
              <Globe className="w-5 h-5 text-primary" />
              أعلى المصادر
            </h3>
            <div className="space-y-3">
              {analyticsData.topReferrers.map((referrer, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                >
                  <span className="text-gray-700">{referrer.source}</span>
                  <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-semibold">
                    {referrer.clicks}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-6">
              إجراءات سريعة
            </h3>
            <div className="space-y-4">
              <button className="w-full text-right p-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors">
                تصدير جميع البيانات
              </button>
              <button className="w-full text-right p-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors">
                إنشاء تقرير شهري
              </button>
              <button className="w-full text-right p-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors">
                تحديد روابط منتهية الصلاحية
              </button>
              <button className="w-full text-right p-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors">
                إعدادات الإشعارات
              </button>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">إجمالي الروابط</p>
                <p className="text-2xl font-bold text-gray-800">
                  {links.length}
                </p>
              </div>
              <Link className="w-12 h-12 text-primary bg-primary/10 rounded-full p-3" />
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">إجمالي النقرات</p>
                <p className="text-2xl font-bold text-gray-800">
                  {links.reduce((total, link) => total + link.clicks, 0)}
                </p>
              </div>
              <BarChart3 className="w-12 h-12 text-secondary bg-secondary/10 rounded-full p-3" />
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">هذا الشهر</p>
                <p className="text-2xl font-bold text-gray-800">167</p>
              </div>
              <Calendar className="w-12 h-12 text-primary bg-primary/10 rounded-full p-3" />
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">زوار فريدون</p>
                <p className="text-2xl font-bold text-gray-800">324</p>
              </div>
              <Users className="w-12 h-12 text-primary bg-primary/10 rounded-full p-3" />
            </div>
          </div>
        </div>

        {/* Links Table */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="p-6 border-b border-gray-200">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              <h2 className="text-xl font-semibold text-gray-800">
                الروابط المقصرة ({filteredLinks.length})
              </h2>

              {/* Search and Filter Controls */}
              <div className="flex flex-col sm:flex-row gap-4">
                <input
                  type="text"
                  placeholder="البحث في الروابط..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                />

                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value as "all" | "active" | "expired")}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                >
                  <option value="all">جميع الروابط</option>
                  <option value="active">الروابط النشطة</option>
                  <option value="expired">الروابط المنتهية</option>
                </select>

                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as "date" | "clicks" | "name")}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:border-primary focus:outline-none"
                >
                  <option value="date">الترتيب بالتاريخ</option>
                  <option value="clicks">الترتيب بالنقرات</option>
                  <option value="name">الترتيب أبجدياً</option>
                </select>
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px]">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-gray-600">
                    الرابط المقصر
                  </th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-gray-600">
                    الرابط الأصلي
                  </th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-gray-600">
                    النقرات
                  </th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-gray-600">
                    تاريخ ��لإنشاء
                  </th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-gray-600">
                    الإجراءات
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredLinks.map((link) => (
                  <tr key={link.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-primary" dir="ltr">
                          رابط.موقع/{link.shortCode}
                        </span>
                        <button
                          onClick={() => copyLink(link.shortCode)}
                          className="text-gray-400 hover:text-gray-600 transition-colors"
                          title="نسخ الرابط"
                        >
                          <Copy className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div
                        className="max-w-xs truncate text-gray-600"
                        dir="ltr"
                        title={link.originalUrl}
                      >
                        {link.originalUrl}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-semibold">
                        {link.clicks}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-gray-600">
                      {formatDate(link.createdAt)}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleEditLink(link)}
                          className="text-gray-400 hover:text-primary transition-colors"
                          title="تعديل الرابط"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteLink(link.id)}
                          className="text-gray-400 hover:text-red-600 transition-colors"
                          title="حذف الرابط"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleShowQRCode(link)}
                          className="text-gray-400 hover:text-green-600 transition-colors"
                          title="إنشاء QR Code"
                        >
                          <QrCode className="w-4 h-4" />
                        </button>
                        <Link
                          to={`/analytics/${link.shortCode}`}
                          className="text-gray-400 hover:text-blue-600 transition-colors"
                          title="عرض التحليلات"
                        >
                          <BarChart3 className="w-4 h-4" />
                        </Link>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Bulk Upload Modal */}
        {showBulkUpload && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl p-8 max-w-md w-full">
              <h3 className="text-xl font-bold text-gray-800 mb-6">
                رفع ��فعة واحدة للروابط
              </h3>
              <div className="space-y-4">
                <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center">
                  <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600 mb-2">
                    اسحب ملف CSV هنا أو انقر للتحديد
                  </p>
                  <p className="text-sm text-gray-500">
                    يجب أن يحتوي الملف على عمود واحد بالروابط
                  </p>
                  <input type="file" accept=".csv" className="hidden" />
                  <button className="mt-4 bg-primary hover:bg-primary/90 text-white px-6 py-2 rounded-lg">
                    اختر ملف
                  </button>
                </div>
                <div className="flex gap-4">
                  <button
                    onClick={() => setShowBulkUpload(false)}
                    className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 py-3 rounded-xl font-semibold"
                  >
                    إلغاء
                  </button>
                  <button className="flex-1 bg-primary hover:bg-primary/90 text-white py-3 rounded-xl font-semibold">
                    رفع الروابط
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Custom Link Modal */}
        {showCustomLink && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl p-8 max-w-md w-full">
              <h3 className="text-xl font-bold text-gray-800 mb-6">
                إنشاء رابط مخصص
              </h3>
              <div className="space-y-4">
                {linkError && (
                  <div className="p-4 bg-red-50 border border-red-200 rounded-xl flex items-center gap-3">
                    <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0" />
                    <p className="text-red-700 text-sm">{linkError}</p>
                  </div>
                )}
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">
                    الرابط الأصلي
                  </label>
                  <input
                    type="url"
                    value={newUrl}
                    onChange={(e) => setNewUrl(e.target.value)}
                    placeholder="https://example.com"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-primary focus:outline-none"
                    dir="ltr"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">
                    تخصيص الرابط (اختياري)
                  </label>
                  <div className="flex items-center gap-2">
                    <span className="text-gray-600" dir="ltr">
                      رابط.موقع/
                    </span>
                    <input
                      type="text"
                      value={customSlug}
                      onChange={(e) => setCustomSlug(e.target.value)}
                      placeholder="س١٢ن٣"
                      className="flex-1 px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-primary focus:outline-none"
                      dir="rtl"
                    />
                  </div>
                  <div className="mt-2 space-y-2">
                    <p className="text-sm text-gray-500">
                      يُسمح بالأحرف العربية والأرقام العربية الشرقية فقط. لا يُسمح بحرفين متتاليين.
                    </p>
                    <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                      <p className="text-xs text-green-700 font-semibold mb-1">أمثلة صحيحة:</p>
                      <div className="flex flex-wrap gap-2 text-xs">
                        <span className="bg-green-100 text-green-800 px-2 py-1 rounded font-mono">ح١م٢ل٣</span>
                        <span className="bg-green-100 text-green-800 px-2 py-1 rounded font-mono">ت٥س٦و٧</span>
                        <span className="bg-green-100 text-green-800 px-2 py-1 rounded font-mono">ن٩ب٨</span>
                      </div>
                    </div>
                    <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                      <p className="text-xs text-red-700 font-semibold mb-1">أمثلة خاطئة:</p>
                      <div className="flex flex-wrap gap-2 text-xs">
                        <span className="bg-red-100 text-red-800 px-2 py-1 rounded font-mono">حمل (حرفين متتاليين)</span>
                        <span className="bg-red-100 text-red-800 px-2 py-1 rounded font-mono">abc123 (أحرف إنجليزية)</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex gap-4">
                  <button
                    onClick={() => {
                      setShowCustomLink(false);
                      setLinkError("");
                      setNewUrl("");
                      setCustomSlug("");
                    }}
                    className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 py-3 rounded-xl font-semibold"
                    disabled={linkLoading}
                  >
                    إلغاء
                  </button>
                  <button
                    onClick={handleCreateLink}
                    disabled={linkLoading}
                    className="flex-1 bg-primary hover:bg-primary/90 text-white py-3 rounded-xl font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {linkLoading ? "جاري الإنشاء..." : "إنشاء الرابط"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Edit Link Modal */}
        {editingLink && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl p-8 max-w-md w-full">
              <h3 className="text-xl font-bold text-gray-800 mb-6">تعديل الرابط</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">الرابط المقصر</label>
                  <div className="px-4 py-3 bg-gray-50 rounded-xl font-mono text-primary" dir="ltr">
                    رابط.موقع/{editingLink.shortCode}
                  </div>
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">الرابط الأصلي</label>
                  <input
                    type="url"
                    defaultValue={editingLink.originalUrl}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-primary focus:outline-none"
                    dir="ltr"
                    onChange={(e) => editingLink.originalUrl = e.target.value}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">النقرات</label>
                    <div className="px-4 py-3 bg-gray-50 rounded-xl text-gray-600">
                      {editingLink.clicks}
                    </div>
                  </div>
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">تاريخ الإنشاء</label>
                    <div className="px-4 py-3 bg-gray-50 rounded-xl text-gray-600">
                      {formatDate(editingLink.createdAt)}
                    </div>
                  </div>
                </div>
                <div className="flex gap-4">
                  <button
                    onClick={() => setEditingLink(null)}
                    className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 py-3 rounded-xl font-semibold"
                  >
                    إلغاء
                  </button>
                  <button
                    onClick={() => handleUpdateLink(editingLink.originalUrl)}
                    className="flex-1 bg-primary hover:bg-primary/90 text-white py-3 rounded-xl font-semibold"
                  >
                    حفظ التغييرات
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* QR Code Modal */}
        {qrCodeLink && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl p-6 sm:p-8 max-w-md w-full max-h-[90vh] overflow-y-auto">
              <h3 className="text-xl font-bold text-gray-800 mb-6 text-center">
                QR Code للرابط المقصر
              </h3>

              <div className="text-center mb-6">
                <div className="inline-block p-4 bg-white border-2 border-gray-200 rounded-xl shadow-lg">
                  <div
                    dangerouslySetInnerHTML={{
                      __html: generateQRCodeSVG(`رابط.موقع/${qrCodeLink.shortCode}`, {
                        size: 200,
                        color: { dark: '#009688', light: '#ffffff' }
                      })
                    }}
                  />
                </div>
              </div>

              <div className="bg-gray-50 rounded-xl p-4 mb-6">
                <div className="text-center">
                  <p className="text-sm text-gray-600 mb-2">الرا��ط المقصر:</p>
                  <p className="font-mono text-primary font-semibold" dir="ltr">
                    رابط.موقع/{qrCodeLink.shortCode}
                  </p>
                </div>
              </div>

              {/* QR Code Stats */}
              <div className="mb-6">
                {(() => {
                  const stats = getQRCodeStats(`رابط.موقع/${qrCodeLink.shortCode}`);
                  return (
                    <div className="grid grid-cols-2 gap-4 text-center">
                      <div>
                        <p className="text-xs text-gray-500">طول الرابط</p>
                        <p className="font-semibold">{stats.length} حرف</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">حجم الرمز</p>
                        <p className="font-semibold">{stats.estimatedSize}</p>
                      </div>
                    </div>
                  );
                })()}
              </div>

              <div className="space-y-3">
                <button
                  onClick={() => handleDownloadQRCode(qrCodeLink)}
                  className="w-full bg-primary hover:bg-primary/90 text-white py-3 rounded-xl font-semibold transition-colors"
                >
                  تحميل كصورة PNG
                </button>

                <button
                  onClick={() => {
                    navigator.clipboard.writeText(`رابط.موقع/${qrCodeLink.shortCode}`);
                  }}
                  className="w-full bg-secondary hover:bg-secondary/90 text-black py-3 rounded-xl font-semibold transition-colors"
                >
                  نسخ الرابط
                </button>

                <button
                  onClick={() => setQrCodeLink(null)}
                  className="w-full bg-gray-200 hover:bg-gray-300 text-gray-700 py-3 rounded-xl font-semibold transition-colors"
                >
                  إغلاق
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
