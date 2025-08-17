import { Link, useLocation } from "react-router-dom";
import { Home, DollarSign, BarChart3 } from "lucide-react";

export default function Navigation() {
  const location = useLocation();

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <nav className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <img
              src="https://cdn.builder.io/api/v1/image/assets%2F522ec9dd39de452fb46d9ea1af4d100a%2Ffc521493eb0e40d382c63d59edd8a110?format=webp&width=800"
              alt="رابط الموقع"
              className="h-8 w-auto mix-blend-multiply"
            />
            <span className="text-xl font-bold text-gradient hidden sm:block">
              رابط الموقع
            </span>
          </Link>

          {/* Navigation Links */}
          <div className="flex items-center gap-6">
            <Link
              to="/"
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                isActive("/")
                  ? "bg-primary/10 text-primary"
                  : "text-gray-600 hover:text-primary hover:bg-primary/5"
              }`}
            >
              <Home className="w-5 h-5" />
              الرئيسية
            </Link>

            <Link
              to="/register"
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                isActive("/register")
                  ? "bg-primary/10 text-primary"
                  : "text-gray-600 hover:text-primary hover:bg-primary/5"
              }`}
            >
              <DollarSign className="w-5 h-5" />
              تسجيل/اشتراك
            </Link>

            <Link
              to="/dashboard"
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                isActive("/dashboard")
                  ? "bg-primary/10 text-primary"
                  : "text-gray-600 hover:text-primary hover:bg-primary/5"
              }`}
            >
              <BarChart3 className="w-5 h-5" />
              لوحة التحكم
            </Link>

            {/* Register Button */}
            <Link
              to="/register"
              className="bg-primary hover:bg-primary/90 text-white px-6 py-2 rounded-lg font-semibold transition-colors"
            >
              سجّل الآن
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
