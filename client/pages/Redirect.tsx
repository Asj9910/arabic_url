import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { ExternalLink, Clock, Star } from "lucide-react";
import { getAdUnitsForPlacement, getRandomAffiliateLink, trackAdInteraction } from "../lib/advertising";

export default function Redirect() {
  const { shortCode } = useParams();
  const [destinationUrl, setDestinationUrl] = useState("https://example.com");
  const [countdown, setCountdown] = useState(5);
  const [currentAffiliateLink, setCurrentAffiliateLink] = useState(getRandomAffiliateLink());
  const adUnits = getAdUnitsForPlacement('redirect', 'free');

  useEffect(() => {
    // Simulate fetching the destination URL
    // In a real app, this would fetch from your database
    setDestinationUrl("https://example.com");

    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          window.location.href = destinationUrl;
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [destinationUrl]);

  const handleRedirect = () => {
    window.location.href = destinationUrl;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 arabic-calligraphy flex items-center justify-center">
      <div className="container mx-auto px-4">
        <div className="max-w-md mx-auto bg-white rounded-2xl shadow-lg p-8 text-center">
          <div className="mb-6">
            <ExternalLink className="w-16 h-16 text-primary mx-auto mb-4" />
            <h1 className="text-2xl font-bold text-gray-800 mb-2">
              أنت على وشك الانتقال إلى الرابط
            </h1>
          </div>

          <div className="bg-gray-50 rounded-xl p-4 mb-6">
            <p className="text-sm text-gray-600 mb-2">الرابط المقصر:</p>
            <p className="font-mono text-primary font-semibold" dir="ltr">
              رابط.موقع/{shortCode}
            </p>
          </div>

          <div className="bg-gray-50 rounded-xl p-4 mb-8">
            <p className="text-sm text-gray-600 mb-2">الوجهة:</p>
            <p className="font-mono text-gray-800 break-all" dir="ltr">
              {destinationUrl}
            </p>
          </div>

          {/* Advertising Space */}
          {adUnits.length > 0 && (
            <div className="mb-8">
              {adUnits.map((ad) => (
                <div
                  key={ad.id}
                  className="mb-4"
                  dangerouslySetInnerHTML={{ __html: ad.content }}
                  onClick={() => trackAdInteraction(ad.id, 'click')}
                />
              ))}
            </div>
          )}

          {/* Affiliate Marketing Section */}
          {currentAffiliateLink && (
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 rounded-xl p-6 mb-8">
              <div className="flex items-center gap-2 mb-3">
                <Star className="w-5 h-5 text-purple-600" />
                <h3 className="text-lg font-bold text-purple-800">عرض مميز</h3>
              </div>
              <h4 className="font-semibold text-gray-800 mb-2">{currentAffiliateLink.title}</h4>
              <p className="text-gray-600 mb-4">{currentAffiliateLink.description}</p>
              <div className="flex items-center justify-between">
                <span className="text-sm text-purple-600 font-medium">
                  عمولة تصل إلى {currentAffiliateLink.commission}
                </span>
                <a
                  href={currentAffiliateLink.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg font-semibold transition-colors text-sm"
                >
                  اعرف المزيد
                </a>
              </div>
            </div>
          )}

          <div className="space-y-4">
            <div className="flex items-center justify-center gap-3 text-gray-600">
              <Clock className="w-5 h-5" />
              <p>سيتم توجيهك تلقائياً خلال {countdown} ثانية</p>
            </div>

            {/* Progress Bar */}
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-primary h-2 rounded-full transition-all duration-1000"
                style={{ width: `${((5 - countdown) / 5) * 100}%` }}
              ></div>
            </div>

            <button
              onClick={handleRedirect}
              className="w-full bg-primary hover:bg-primary/90 text-white py-3 px-6 rounded-xl font-semibold transition-colors"
            >
              انتقل الآن
            </button>

            <button
              onClick={() => window.history.back()}
              className="w-full bg-gray-200 hover:bg-gray-300 text-gray-700 py-3 px-6 rounded-xl font-semibold transition-colors"
            >
              العودة
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
