import {
  Check,
  Star,
  Crown,
  BarChart3,
  Upload,
  Link2,
  Zap,
} from "lucide-react";
import Navigation from "../components/Navigation";

export default function Pricing() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 arabic-calligraphy">
      <Navigation />
      <div className="container mx-auto px-4 py-16">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold text-gradient mb-6">
            الأسعار
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 max-w-2xl mx-auto">
            اختر الخطة المناسبة لاحتياجاتك
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Free Plan */}
          <div className="bg-white rounded-2xl shadow-lg p-8 border-2 border-gray-200 hover:shadow-xl transition-all duration-300">
            <div className="text-center mb-8">
              <div className="bg-gray-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="w-8 h-8 text-gray-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">
                الخطة المجانية
              </h2>
              <div className="text-4xl font-bold text-gray-800 mb-2">
                مجاني
                <span className="text-lg font-normal text-gray-600">
                  {" "}
                  / إلى الأبد
                </span>
              </div>
              <p className="text-gray-600">للاستخدام الشخصي البسيط</p>
            </div>

            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-3">
                <Check className="w-5 h-5 text-primary flex-shrink-0" />
                <span>تقصير روابط غير محدود</span>
              </div>
              <div className="flex items-center gap-3">
                <Check className="w-5 h-5 text-primary flex-shrink-0" />
                <span>إعادة توجيه سريعة</span>
              </div>
              <div className="flex items-center gap-3">
                <Check className="w-5 h-5 text-primary flex-shrink-0" />
                <span>فحص أمني متقدم ضد الفيروسات والمواقع المشبوهة</span>
              </div>
              <div className="flex items-center gap-3">
                <Check className="w-5 h-5 text-primary flex-shrink-0" />
                <span>واجهة بسيطة وسهلة</span>
              </div>
              <div className="flex items-center gap-3">
                <Check className="w-5 h-5 text-primary flex-shrink-0" />
                <span>بدون تسجيل مطلوب</span>
              </div>
            </div>

            <button className="w-full bg-gray-200 hover:bg-gray-300 text-gray-700 py-3 px-6 rounded-xl font-semibold transition-colors">
              البدء مجاناً
            </button>
          </div>

          {/* Professional Plan */}
          <div className="bg-white rounded-2xl shadow-xl p-8 border-2 border-primary relative hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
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
              <h2 className="text-2xl font-bold text-gray-800 mb-2">
                الخطة الاحترافية
              </h2>
              <div className="text-4xl font-bold text-primary mb-2">
                ٢٩ ريال
                <span className="text-lg font-normal text-gray-600">
                  {" "}
                  / شهرياً
                </span>
              </div>
              <p className="text-gray-600">للمحترفين والشركات</p>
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
                <span className="font-semibold">رفع دفعة واحدة للروابط</span>
              </div>
              <div className="flex items-center gap-3">
                <Link2 className="w-5 h-5 text-primary flex-shrink-0" />
                <span className="font-semibold">روابط مخصصة باسمك (مثل: رابط.موقع/حملتي-الجديدة)</span>
              </div>
              <div className="flex items-center gap-3">
                <BarChart3 className="w-5 h-5 text-primary flex-shrink-0" />
                <span className="font-semibold">إحصائيات مفصلة للنقرات</span>
              </div>
              <div className="flex items-center gap-3">
                <Check className="w-5 h-5 text-primary flex-shrink-0" />
                <span>خرائط جغرافية للزوار</span>
              </div>
              <div className="flex items-center gap-3">
                <Check className="w-5 h-5 text-primary flex-shrink-0" />
                <span>تتبع المصادر والمراجع</span>
              </div>
              <div className="flex items-center gap-3">
                <Check className="w-5 h-5 text-primary flex-shrink-0" />
                <span>تصدير البيانات</span>
              </div>
              <div className="flex items-center gap-3">
                <Check className="w-5 h-5 text-primary flex-shrink-0" />
                <span>دعم تقني مميز</span>
              </div>
            </div>

            <button className="w-full bg-primary hover:bg-primary/90 text-white py-3 px-6 rounded-xl font-semibold transition-colors">
              اشترك الآن
            </button>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="max-w-2xl mx-auto mt-16">
          <h3 className="text-2xl font-bold text-center text-gray-800 mb-8">
            الأسئلة الشائعة
          </h3>

          <div className="space-y-6">
            <div className="bg-white rounded-xl p-6 shadow-md">
              <h4 className="font-semibold text-gray-800 mb-2">
                هل يمكنني إلغاء الاشتراك في أي وقت؟
              </h4>
              <p className="text-gray-600">
                نعم، يمكنك إلغاء اشتراكك في أي وقت. ستستمر خدمتك حتى نهاية
                الفترة المدفوعة.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-md">
              <h4 className="font-semibold text-gray-800 mb-2">
                ماذا يحدث لروابطي المقصرة عند انتهاء الاشتراك؟
              </h4>
              <p className="text-gray-600">
                ستبقى روابطك المقصرة تعمل بشكل طبيعي، لكن ستفقد الوصول للوحة
                التحكم والإحصائيات المتقدمة.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-md">
              <h4 className="font-semibold text-gray-800 mb-2">
                هل توجد خصومات للاشتراك السنوي؟
              </h4>
              <p className="text-gray-600">
                نعم، نقدم خصم 20% عند الاشتراك السنوي. تواصل معنا للحصول على
                التفاصيل.
              </p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-2xl p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">
              جاهز للبدء؟
            </h3>
            <p className="text-gray-600 mb-6">
              ابدأ بتجربة الخطة المجانية أو احصل على المزايا الاحترافية الآن
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-primary hover:bg-primary/90 text-white py-3 px-8 rounded-xl font-semibold transition-colors">
                ابدأ الاشتراك المدفوع
              </button>
              <button className="bg-white hover:bg-gray-50 text-gray-700 py-3 px-8 rounded-xl font-semibold border-2 border-gray-200 transition-colors">
                جرب النسخة المجانية
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
