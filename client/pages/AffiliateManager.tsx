import { useState } from "react";
import { Plus, Edit3, Trash2, ToggleLeft, ToggleRight, ExternalLink, DollarSign } from "lucide-react";
import Navigation from "../components/Navigation";
import { AffiliateLink, mockAffiliateLinks } from "../lib/advertising";

export default function AffiliateManager() {
  const [affiliateLinks, setAffiliateLinks] = useState<AffiliateLink[]>(mockAffiliateLinks);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editingLink, setEditingLink] = useState<AffiliateLink | null>(null);
  const [newLink, setNewLink] = useState<Partial<AffiliateLink>>({
    title: "",
    description: "",
    url: "",
    commission: "",
    isActive: true
  });

  const handleCreateLink = () => {
    if (!newLink.title || !newLink.url || !newLink.commission) return;

    const link: AffiliateLink = {
      id: Date.now().toString(),
      title: newLink.title,
      description: newLink.description || "",
      url: newLink.url,
      commission: newLink.commission,
      isActive: newLink.isActive ?? true
    };

    setAffiliateLinks([...affiliateLinks, link]);
    setNewLink({ title: "", description: "", url: "", commission: "", isActive: true });
    setShowCreateModal(false);
  };

  const toggleLinkStatus = (id: string) => {
    setAffiliateLinks(links =>
      links.map(link =>
        link.id === id ? { ...link, isActive: !link.isActive } : link
      )
    );
  };

  const deleteLink = (id: string) => {
    setAffiliateLinks(links => links.filter(link => link.id !== id));
  };

  const activeLinksCount = affiliateLinks.filter(link => link.isActive).length;
  const totalRevenue = "12,450"; // Mock data

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 arabic-calligraphy">
      <Navigation />
      
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-800 mb-2">إدارة التسويق بالعمولة</h1>
              <p className="text-gray-600">إدارة وتتبع روابط التسويق بالعمولة</p>
            </div>
            <button
              onClick={() => setShowCreateModal(true)}
              className="bg-primary hover:bg-primary/90 text-white px-6 py-3 rounded-xl font-semibold transition-colors flex items-center gap-2 mt-4 md:mt-0"
            >
              <Plus className="w-5 h-5" />
              إضافة رابط جديد
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">الروابط النشطة</p>
                <p className="text-2xl font-bold text-gray-800">{activeLinksCount}</p>
              </div>
              <ToggleRight className="w-12 h-12 text-green-500 bg-green-50 rounded-full p-3" />
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">إجمالي الروابط</p>
                <p className="text-2xl font-bold text-gray-800">{affiliateLinks.length}</p>
              </div>
              <ExternalLink className="w-12 h-12 text-blue-500 bg-blue-50 rounded-full p-3" />
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">العمولات المتوقعة</p>
                <p className="text-2xl font-bold text-gray-800">{totalRevenue} ريال</p>
              </div>
              <DollarSign className="w-12 h-12 text-amber-500 bg-amber-50 rounded-full p-3" />
            </div>
          </div>
        </div>

        {/* Affiliate Links Table */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-800">روابط التسويق بالعمولة</h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-gray-600">العنوان</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-gray-600">الوصف</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-gray-600">العمولة</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-gray-600">الحالة</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-gray-600">الإجراءات</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {affiliateLinks.map((link) => (
                  <tr key={link.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div className="font-semibold text-gray-800">{link.title}</div>
                      <div className="text-sm text-gray-500 truncate max-w-xs" dir="ltr">
                        {link.url}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="max-w-xs text-gray-600 truncate">
                        {link.description}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold">
                        {link.commission}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => toggleLinkStatus(link.id)}
                        className="flex items-center gap-2"
                      >
                        {link.isActive ? (
                          <>
                            <ToggleRight className="w-5 h-5 text-green-500" />
                            <span className="text-green-600 font-medium">نشط</span>
                          </>
                        ) : (
                          <>
                            <ToggleLeft className="w-5 h-5 text-gray-400" />
                            <span className="text-gray-500">معطل</span>
                          </>
                        )}
                      </button>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setEditingLink(link)}
                          className="text-gray-400 hover:text-primary transition-colors"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => deleteLink(link.id)}
                          className="text-gray-400 hover:text-red-600 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                        <a
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gray-400 hover:text-blue-600 transition-colors"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Create Link Modal */}
        {showCreateModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl p-8 max-w-md w-full">
              <h3 className="text-xl font-bold text-gray-800 mb-6">إضافة رابط تسويق بالعمولة</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">العنوان</label>
                  <input
                    type="text"
                    value={newLink.title}
                    onChange={(e) => setNewLink({ ...newLink, title: e.target.value })}
                    placeholder="عنوان المنتج أو الخدمة"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">الوصف</label>
                  <textarea
                    value={newLink.description}
                    onChange={(e) => setNewLink({ ...newLink, description: e.target.value })}
                    placeholder="وصف مختصر للمنتج أو الخدمة"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-primary focus:outline-none h-24 resize-none"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">رابط التسويق</label>
                  <input
                    type="url"
                    value={newLink.url}
                    onChange={(e) => setNewLink({ ...newLink, url: e.target.value })}
                    placeholder="https://affiliate-link.com"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-primary focus:outline-none"
                    dir="ltr"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">نسبة العمولة</label>
                  <input
                    type="text"
                    value={newLink.commission}
                    onChange={(e) => setNewLink({ ...newLink, commission: e.target.value })}
                    placeholder="25%"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-primary focus:outline-none"
                  />
                </div>
                <div className="flex gap-4">
                  <button
                    onClick={() => {
                      setShowCreateModal(false);
                      setNewLink({ title: "", description: "", url: "", commission: "", isActive: true });
                    }}
                    className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 py-3 rounded-xl font-semibold"
                  >
                    إلغاء
                  </button>
                  <button
                    onClick={handleCreateLink}
                    className="flex-1 bg-primary hover:bg-primary/90 text-white py-3 rounded-xl font-semibold"
                  >
                    إضافة الرابط
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
