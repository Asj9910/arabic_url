import { useState } from "react";
import {
  Link,
  ArrowLeft,
  ExternalLink,
  BarChart3,
  Zap,
  AlertTriangle,
  Shield,
} from "lucide-react";
import Navigation from "../components/Navigation";
import { shortenUrl, getSecurityReport } from "../lib/urlGenerator";
import { getAdUnitsForPlacement } from "../lib/advertising";

export default function Index() {
  const [url, setUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [securityReport, setSecurityReport] = useState<string[]>([]);
  const [showSecurityReport, setShowSecurityReport] = useState(false);

  // Get advertising units for free users
  const homepageAds = getAdUnitsForPlacement('homepage', 'free');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim()) return;

    setIsLoading(true);
    setError("");
    setShortUrl("");

    try {
      const result = await shortenUrl(url);

      if (result.success && result.shortCode) {
        setShortUrl(`رابط.موقع/${result.shortCode}`);
        // Show security report if available
        if (result.securityScanResults) {
          const report = getSecurityReport(result.securityScanResults);
          setSecurityReport(report);
          setShowSecurityReport(true);
        }
      } else {
        setError(result.error || "حدث خطأ غير متوقع");
        setSecurityReport([]);
        setShowSecurityReport(false);
      }
    } catch (err) {
      setError("حدث خطأ في الاتصال، يرجى المحاولة مرة أخرى");
      setSecurityReport([]);
      setShowSecurityReport(false);
    }

    setIsLoading(false);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(shortUrl);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 arabic-calligraphy">
      <Navigation />
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-4 mb-6">
            <img
              src="https://cdn.builder.io/api/v1/image/assets%2F522ec9dd39de452fb46d9ea1af4d100a%2Ffc521493eb0e40d382c63d59edd8a110?format=webp&width=800"
              alt="رابط الموقع"
              className="h-16 md:h-24 w-auto mix-blend-multiply"
            />
            <h1 className="text-5xl md:text-7xl font-bold text-gradient my-auto leading-tight py-2">
              رابط الموقع
            </h1>
          </div>
          <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-2xl mx-auto">
            قصّر روابطك بسهولة، وشاركها بشكل أنيق
          </p>

          {/* URL Shortener Form */}
          <div className="max-w-2xl mx-auto">
            <form
              onSubmit={handleSubmit}
              className="bg-white rounded-2xl shadow-lg p-6 mb-8"
            >
              {error && (
                <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-xl flex items-center gap-3">
                  <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0" />
                  <p className="text-red-700">{error}</p>
                </div>
              )}
              <div className="flex flex-col md:flex-row gap-4">
                <input
                  type="url"
                  placeholder="الصق رابطك الطويل هنا..."
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  className="flex-1 px-6 py-4 text-right border-2 border-gray-200 rounded-xl focus:border-primary focus:outline-none text-lg"
                  dir="ltr"
                />
                <button
                  type="submit"
                  disabled={isLoading || !url.trim()}
                  className="bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? "جاري الفحص الأمني والتقصير..." : "قصّر الرابط"}
                </button>
              </div>
            </form>

            {/* Result */}
            {shortUrl && (
              <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
                <h3 className="text-lg font-semibold mb-4 text-gray-700">
                  رابطك المقصر:
                </h3>
                <div className="flex flex-col md:flex-row items-center gap-4 bg-gray-50 rounded-xl p-4 mb-4">
                  <div
                    className="flex-1 text-lg font-mono text-primary"
                    dir="ltr"
                  >
                    {shortUrl}
                  </div>
                  <button
                    onClick={copyToClipboard}
                    className="bg-secondary hover:bg-secondary/90 text-black px-6 py-2 rounded-lg font-semibold transition-colors"
                  >
                    نسخ الرابط
                  </button>
                </div>

                {/* Security Report */}
                {showSecurityReport && securityReport.length > 0 && (
                  <div className="bg-green-50 border border-green-200 rounded-xl p-4">
                    <div className="flex items-center gap-2 mb-3">
                      <Shield className="w-5 h-5 text-green-600" />
                      <h4 className="font-semibold text-green-800">تقرير الفحص الأمني</h4>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                      {securityReport.map((result, index) => (
                        <div key={index} className="text-gray-700">
                          {result}
                        </div>
                      ))}
                    </div>
                    <div className="mt-3 pt-3 border-t border-green-200">
                      <p className="text-xs text-green-600 font-medium">
                        ✅ تم فحص الرابط بنجاح وهو آمن للاستخدام
                      </p>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Example */}
            <div className="text-center text-gray-500">
              <p className="mb-2">مثال:</p>
              <span className="font-mono text-primary" dir="ltr">
                رابط.موقع/س١٢ص٣
              </span>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          <div className="bg-white rounded-2xl shadow-lg p-8 text-center hover:shadow-xl transition-shadow">
            <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
              <Link className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-xl font-bold mb-4 text-gray-800">
              روابط قصيرة عربية
            </h3>
            <p className="text-gray-600 leading-relaxed">
              احصل على روابط قصيرة باللغة العربية وباستخدام نطاق عربي مميز
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8 text-center hover:shadow-xl transition-shadow">
            <div className="bg-secondary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
              <BarChart3 className="w-8 h-8 text-amber-600" />
            </div>
            <h3 className="text-xl font-bold mb-4 text-gray-800">
              إحصائيات دقيقة
            </h3>
            <p className="text-gray-600 leading-relaxed">
              تتبع عدد النقرات والإحصائيات التفصيلية لكل رابط مقصر
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8 text-center hover:shadow-xl transition-shadow">
            <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
              <Zap className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-xl font-bold mb-4 text-gray-800">
              واجهة بسيطة وسريعة
            </h3>
            <p className="text-gray-600 leading-relaxed">
              تصميم بسيط وسهل الاستخدام مع سرعة في تقصير الروابط
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8 text-center hover:shadow-xl transition-shadow">
            <div className="bg-green-500/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
              <Shield className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-xl font-bold mb-4 text-gray-800">
              روابط آمنة تماماً
            </h3>
            <p className="text-gray-600 leading-relaxed">
              فحص متقدم لجميع الروابط ضد الفي��وسات والمواقع المشبوهة قبل التقصير
            </p>
          </div>
        </div>

        {/* Advertising Banner for Free Users */}
        {homepageAds.length > 0 && (
          <div className="mt-16 mb-8">
            {homepageAds.map((ad) => (
              <div
                key={ad.id}
                className="max-w-4xl mx-auto mb-4"
                dangerouslySetInnerHTML={{ __html: ad.content }}
              />
            ))}
          </div>
        )}

        {/* Footer */}
        <div className="text-center mt-8 text-gray-500">
          <p>© 2025 رابط الموقع - خدمة تقصير الروابط العربية المجانية</p>
        </div>
      </div>
    </div>
  );
}
