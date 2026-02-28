"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Sidebar } from "./Sidebar";
import { DashboardTab } from "./admin/DashboardTab";
import { AdminsTab } from "./admin/AdminsTab";
import { SessionsTab } from "./admin/SessionsTab";
import { HolderTab } from "./admin/HolderTab";
import { decodeRole, setAuth } from "@/app/api/admin/adminApi";
import { AdminApi } from "@/app/api/admin/api-utils";
import { ProductsSection } from "./product/ProductsSection";
import { BrandSection } from "./brands/BrandsSection";
import { VipBrandSection } from "./vip-brands/VipBrandSection";
import { DescriptionCategorySection } from "./descriptionCategory/description-category-section";
import { BlogSection } from "./blog/blog-section";
import { CertificateSection } from "./certificate/certificate-section";
import { CategoryTypeSection } from "./category-types/category-type-section";
import { CategorySection } from "./categories/CategoriesSection";
import { ContentBlockSection } from "./admin/content-block/ContentBlockSection";
import { StoredFileSection } from "./stored-file/StoredFileSection";
import OzonAdminPage from "./ozon/OzonAdminPage";
import { getAdmin } from "@/app/api/getAuthHeaders";
import { Tab } from "./type/tab.type";
import { Role } from "./enum/Role.enum";

interface Admin {
  id: string;
  name: string;
  email: string;
  role: Role;
}

export default function AdminPanel() {
  const router = useRouter();

  const [token, setToken] = useState<string | null>(() => getAdmin());

  const [admin, setAdmin] = useState<Admin | null>(() => {
    const stored = localStorage.getItem("admin");
    return stored ? JSON.parse(stored) : null;
  });

  const [role, setRole] = useState<string | null>(() => decodeRole(getAdmin()));

  const [tab, setTab] = useState<string>("");
  const [message, setMessage] = useState<string | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    setAuth(token);
    setRole(decodeRole(token));
    if (admin?.id) localStorage.setItem("admin_id", admin.id);
  }, [token, admin]);

  const logout = () => {
    localStorage.removeItem("admin_token");
    localStorage.removeItem("admin");
    localStorage.removeItem("admin_id");
    setAuth(null);
    setToken(null);
    setAdmin(null);
    setRole(null);
    router.push("admin/login");
  };

  const renderTab = () => {
    if (!tab) {
      return (
        <div className="text-gray-400 text-center mt-20">
          Выберите раздел в меню
        </div>
      );
    }

    switch (tab) {
      case "создание админов":
        return (
          <DashboardTab
            setMessage={setMessage}
            refreshAdmins={() =>
              AdminApi.getAll().then((data) =>
                console.log("Admins refreshed", data),
              )
            }
            adminRole={admin?.role ?? ""}
          />
        );
      case "изменение админов":
        return (
          <AdminsTab currentRole={admin?.role ?? ""} setMessage={setMessage} />
        );
      case "сессии":
        return <SessionsTab token={token ?? ""} setMessage={setMessage} />;
      case "изменнение владельца":
        return <HolderTab setMessage={setMessage} role={admin?.role ?? ""} />;
      case "продукты":
        return <ProductsSection userRole={admin!.role} />;
      case "бренды":
        return <BrandSection userRole={admin!.role} />;
      case "vip бренды":
        return <VipBrandSection userRole={admin!.role} />;
      case "Подкатегории":
        return <DescriptionCategorySection userRole={admin!.role} />;
      case "блог":
        return <BlogSection userRole={admin!.role} />;
      case "сертификаты":
        return <CertificateSection userRole={admin!.role} />;
      case "типы категорий":
        return <CategoryTypeSection userRole={admin!.role} />;
      case "категории":
        return <CategorySection userRole={admin!.role} />;
      case "контентные блоки":
        return <ContentBlockSection userRole={admin!.role} />;
      case "хранилище файлов":
        return <StoredFileSection userRole={admin!.role} />;
      case "ozon":
        return <OzonAdminPage userRole={admin!.role} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-slate-100">
      <div className="lg:hidden flex justify-between items-center p-4 bg-white shadow sticky top-0 z-30">
        <div className="font-semibold text-lg">Админ панель</div>
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-2 rounded-md bg-gray-100 hover:bg-gray-200 transition"
        >
          ☰
        </button>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-12 gap-6 p-4">
        <div className="hidden lg:block col-span-3">
          <Sidebar
            token={token}
            admin={admin}
            role={role}
            tab={tab}
            setTab={setTab}
            logout={logout}
          />
        </div>

        {sidebarOpen && (
          <>
            <div
              className="fixed inset-0 bg-black/30 z-20 lg:hidden"
              onClick={() => setSidebarOpen(false)}
            />

            <div className="fixed top-0 left-0 w-72 h-full bg-white shadow-xl p-4 z-30 lg:hidden animate-slideIn">
              <Sidebar
                token={token}
                admin={admin}
                role={role}
                tab={tab}
                setTab={(t) => {
                  setTab(t);
                  setSidebarOpen(false);
                }}
                logout={logout}
              />
            </div>
          </>
        )}

        <main className="col-span-12 lg:col-span-9">
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200 min-h-[500px]">
            {renderTab()}
          </div>

          {message && (
            <div className="mt-4 text-sm text-gray-600 bg-white border border-gray-200 p-3 rounded-lg shadow-sm">
              {message}
            </div>
          )}
        </main>
      </div>

      <style>{`
        .input {
          padding: .6rem .9rem;
          border-radius: .6rem;
          border: 1px solid #e5e7eb;
          width: 100%;
          transition: all .2s ease;
        }

        .input:focus {
          outline: none;
          border-color: #6366f1;
          box-shadow: 0 0 0 2px rgba(99,102,241,.2);
        }

        .btn-primary {
          background: linear-gradient(90deg,#6366f1,#ec4899);
          color: white;
          padding: .6rem 1.2rem;
          border-radius: .6rem;
          cursor: pointer;
          transition: all .2s ease;
        }

        .btn-primary:hover {
          opacity: .9;
        }

        .btn-outline {
          border: 1px solid #e5e7eb;
          padding: .6rem 1.2rem;
          border-radius: .6rem;
          cursor: pointer;
          transition: all .2s ease;
        }

        .btn-outline:hover {
          background: #f3f4f6;
        }

        .btn-danger {
          background: #fee2e2;
          border: 1px solid #fca5a5;
          padding: .5rem .9rem;
          border-radius: .6rem;
          cursor: pointer;
        }

        @keyframes slideIn {
          from { transform: translateX(-100%); }
          to { transform: translateX(0); }
        }

        .animate-slideIn {
          animation: slideIn .25s ease-out;
        }
      `}</style>
    </div>
  );
}
