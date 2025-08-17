import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../lib/auth";
import { 
  Mail, 
  Check, 
  Star, 
  Crown, 
  BarChart3, 
  Upload, 
  Link2, 
  Zap,
  Shield,
  QrCode
} from "lucide-react";
import Navigation from "../components/Navigation";

// Social login icons (using simple colored divs for demo)
const GoogleIcon = () => (
  <div className="w-5 h-5 bg-gradient-to-r from-red-500 to-yellow-500 rounded-full flex items-center justify-center text-white text-xs font-bold">G</div>
);

const FacebookIcon = () => (
  <div className="w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center text-white text-xs font-bold">f</div>
);

const TwitterIcon = () => (
  <div className="w-5 h-5 bg-blue-400 rounded-full flex items-center justify-center text-white text-xs font-bold">T</div>
);

const LinkedInIcon = () => (
  <div className="w-5 h-5 bg-blue-700 rounded-full flex items-center justify-center text-white text-xs font-bold">in</div>
);

export default function Register() {
  const navigate = useNavigate();
  const { signIn } = useAuth();
  const [selectedPlan, setSelectedPlan] = useState<"free" | "premium">("free");
  const [isRegistering, setIsRegistering] = useState(false);
  const [email, setEmail] = useState("");
  const [showEmailForm, setShowEmailForm] = useState(false);
  const [error, setError] = useState("");

  const handleSocialLogin = async (provider: string) => {
    setIsRegistering(true);
    setError("");

    try {
      const result = await signIn(provider);

      if (result.success) {
        if (selectedPlan === "premium") {
          // TODO: Handle premium subscription payment
          navigate("/dashboard");
        } else {
          navigate("/dashboard");
        }
      } else {
        setError(result.error || "فشل في التسجيل");
      }
    } catch (err) {
      setError("حدث خطأ غير متوقع");
    }

    setIsRegistering(false);
  };

  const handleEmailRegistration = async () => {
    if (!email || !email.includes("@")) {
      setError("يرجى إدخال بريد إلكتروني صحيح");
      return;
    }

    setIsRegistering(true);
    setError("");

    try {
      const result = await signIn("email", email);

      if (result.success) {
        navigate("/dashboard");
      } else {
        setError(result.error || "فشل في التسجيل");
      }
    } catch (err) {
      setError("حدث خطأ غير متوقع");
    }

    setIsRegistering(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 arabic-calligraphy">
      <Navigation />
      
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold text-gradient mb-6">
            انضم إلى رابط الموقع
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 max-w-2xl mx-auto">
            اختر خطتك وابدأ في تقصير الروابط بالعربية
          </p>
        </div>

        {/* Plan Selection */}
        <div className="max-w-4xl mx-auto mb-12">
          <div className="grid md:grid-cols-2 gap-8">
            
            {/* Free Plan */}
            <div 
              className={`bg-white rounded-2xl shadow-lg p-8 cursor-pointer transition-all duration-300 ${
                selectedPlan === "free" 
                  ? "ring-4 ring-primary scale-105" 
                  : "hover:shadow-xl"
              }`}
              onClick={() => setSelectedPlan("free")}
            >
              <div className="text-center mb-8">
                <div className="bg-gray-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Zap className="w-8 h-8 text-gray-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-800 mb-2">الخطة المجانية</h2>
                <div className="text-4xl font-bold text-gray-800 mb-2">
                  مجاني
                  <span className="text-lg font-normal text-gray-600"> / إلى الأبد</span>
                </div>
              </div>

              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-primary flex-shrink-0" />
                  <span>تقصير روابط غير محدود</span>
                </div>
                <div className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-primary flex-shrink-0" />
                  <span>روابط عربية فريدة</span>
                </div>
                <div className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-primary flex-shrink-0" />
                  <span>فحص أمني متقدم</span>
                </div>
                <div className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-primary flex-shrink-0" />
                  <span>سرعة عالية</span>
                </div>
              </div>

              {selectedPlan === "free" && (
                <div className="bg-primary/10 border border-primary rounded-xl p-4">
                  <div className="flex items-center gap-2 text-primary font-semibold">
                    <Check className="w-5 h-5" />
                    <span>محدد حالياً</span>
                  </div>
                </div>
              )}
            </div>

            {/* Premium Plan */}
            <div 
              className={`bg-white rounded-2xl shadow-xl p-8 cursor-pointer transition-all duration-300 relative ${
                selectedPlan === "premium" 
                  ? "ring-4 ring-primary scale-105" 
                  : "hover:shadow-2xl"
              }`}
              onClick={() => setSelectedPlan("premium")}
            >
              {/* Popular Badge */}
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <div className="bg-primary text-white px-6 py-2 rounded-full text-sm font-semibold flex items-center gap-2">
                  <Star className="w-4 h-4" />
                  الأكثر شعبية
                </div>
              </div>

              <div className="text-center mb-8 mt-4">
                <div className="bg-gradient-to-r from-primary to-secondary w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Crown className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-gray-800 mb-2">الخطة الاحترافية</h2>
                <div className="text-4xl font-bold text-primary mb-2">
                  ٢٩ ريال
                  <span className="text-lg font-normal text-gray-600"> / شهرياً</span>
                </div>
              </div>

              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-primary flex-shrink-0" />
                  <span>كل مزايا الخطة المجانية</span>
                </div>
                <div className="flex items-center gap-3">
                  <BarChart3 className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="font-semibold">لوحة تحكم متقدمة</span>
                </div>
                <div className="flex items-center gap-3">
                  <Upload className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="font-semibold">رفع دفعة واحدة</span>
                </div>
                <div className="flex items-center gap-3">
                  <Link2 className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="font-semibold">روابط مخصصة</span>
                </div>
                <div className="flex items-center gap-3">
                  <QrCode className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="font-semibold">توليد QR Codes</span>
                </div>
                <div className="flex items-center gap-3">
                  <Shield className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="font-semibold">إحصائيات مفصلة</span>
                </div>
              </div>

              {selectedPlan === "premium" && (
                <div className="bg-primary/10 border border-primary rounded-xl p-4">
                  <div className="flex items-center gap-2 text-primary font-semibold">
                    <Check className="w-5 h-5" />
                    <span>محدد حالياً</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Registration Options */}
        <div className="max-w-md mx-auto">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h3 className="text-xl font-bold text-center text-gray-800 mb-6">
              {selectedPlan === "premium" ? "الاشتراك في الخطة الاحترافية" : "التسجيل في الخطة المجانية"}
            </h3>

            {/* Error Display */}
            {error && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl">
                <p className="text-red-700 text-sm text-center">{error}</p>
              </div>
            )}

            {/* Social Login Options */}
            <div className="space-y-3 mb-6">
              <button
                onClick={() => handleSocialLogin("google")}
                disabled={isRegistering}
                className="w-full flex items-center justify-center gap-3 bg-white border-2 border-gray-200 hover:border-gray-300 py-3 px-4 rounded-xl font-semibold transition-colors disabled:opacity-50"
              >
                <GoogleIcon />
                <span>متابعة مع قوقل</span>
              </button>

              <button
                onClick={() => handleSocialLogin("facebook")}
                disabled={isRegistering}
                className="w-full flex items-center justify-center gap-3 bg-white border-2 border-gray-200 hover:border-gray-300 py-3 px-4 rounded-xl font-semibold transition-colors disabled:opacity-50"
              >
                <FacebookIcon />
                <span>متابعة مع فيسبوك</span>
              </button>

              <button
                onClick={() => handleSocialLogin("twitter")}
                disabled={isRegistering}
                className="w-full flex items-center justify-center gap-3 bg-white border-2 border-gray-200 hover:border-gray-300 py-3 px-4 rounded-xl font-semibold transition-colors disabled:opacity-50"
              >
                <TwitterIcon />
                <span>متابعة مع تويتر</span>
              </button>

              <button
                onClick={() => handleSocialLogin("linkedin")}
                disabled={isRegistering}
                className="w-full flex items-center justify-center gap-3 bg-white border-2 border-gray-200 hover:border-gray-300 py-3 px-4 rounded-xl font-semibold transition-colors disabled:opacity-50"
              >
                <LinkedInIcon />
                <span>متابعة مع لينكد إن</span>
              </button>
            </div>

            {/* Divider */}
            <div className="flex items-center gap-4 mb-6">
              <div className="flex-1 h-px bg-gray-200"></div>
              <span className="text-gray-500 text-sm">أو</span>
              <div className="flex-1 h-px bg-gray-200"></div>
            </div>

            {/* Email Registration */}
            {!showEmailForm ? (
              <button
                onClick={() => setShowEmailForm(true)}
                className="w-full flex items-center justify-center gap-3 bg-gray-100 hover:bg-gray-200 text-gray-700 py-3 px-4 rounded-xl font-semibold transition-colors"
              >
                <Mail className="w-5 h-5" />
                <span>متابعة مع الإيميل</span>
              </button>
            ) : (
              <div className="space-y-4">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="البريد الإلكتروني"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-primary focus:outline-none"
                  dir="ltr"
                />
                <div className="flex gap-3">
                  <button
                    onClick={() => setShowEmailForm(false)}
                    className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 py-3 rounded-xl font-semibold transition-colors"
                  >
                    إلغاء
                  </button>
                  <button
                    onClick={handleEmailRegistration}
                    disabled={isRegistering}
                    className="flex-1 bg-primary hover:bg-primary/90 text-white py-3 rounded-xl font-semibold transition-colors disabled:opacity-50"
                  >
                    {isRegistering ? "جاري التسجيل..." : "متابعة"}
                  </button>
                </div>
              </div>
            )}

            {/* Terms */}
            <div className="mt-6 text-center">
              <p className="text-xs text-gray-500">
                بالمتابعة، أنت توافق على 
                <span className="text-primary"> شروط الخدمة </span>
                و
                <span className="text-primary"> سياسة الخصوصية</span>
              </p>
            </div>

            {/* Loading State */}
            {isRegistering && (
              <div className="mt-6 text-center">
                <div className="inline-flex items-center gap-2 text-primary">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary"></div>
                  <span>جاري التسجيل...</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Benefits */}
        <div className="max-w-3xl mx-auto mt-12 text-center">
          <h3 className="text-2xl font-bold text-gray-800 mb-6">لماذا رابط الموقع؟</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="bg-primary/10 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                <Shield className="w-6 h-6 text-primary" />
              </div>
              <h4 className="font-semibold mb-2">أمان متقدم</h4>
              <p className="text-gray-600 text-sm">فحص شامل لجميع الروابط ضد الفيروسات والمواقع الضارة</p>
            </div>
            <div className="text-center">
              <div className="bg-primary/10 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                <Link2 className="w-6 h-6 text-primary" />
              </div>
              <h4 className="font-semibold mb-2">روابط عربية فريدة</h4>
              <p className="text-gray-600 text-sm">نظام تشفير عربي متقدم لروابط قصيرة وجميلة</p>
            </div>
            <div className="text-center">
              <div className="bg-primary/10 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                <BarChart3 className="w-6 h-6 text-primary" />
              </div>
              <h4 className="font-semibold mb-2">إحصائيات مفصلة</h4>
              <p className="text-gray-600 text-sm">تتبع شامل للنقرات والزوار مع رسوم بيانية متقدمة</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
