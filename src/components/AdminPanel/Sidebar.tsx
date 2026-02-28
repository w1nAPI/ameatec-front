import { Role } from "./enum/Role.enum";
import { SidebarProps } from "./interface/sidebar-props.interface";
import { Badge } from "./UI/Badge";
import { Button } from "./UI/Button";

export function Sidebar({
  token,
  admin,
  tab,
  setTab,
  logout,
  sidebarOpen = true,
  setSidebarOpen,
}: SidebarProps) {
  const kingRole = [Role.MODERATOR, Role.HOLDER];
  const allRole = [Role.EDITOR, Role.HOLDER, Role.MODERATOR];

  const tabsRoles: Record<string, string[]> = {
    "создание админов": kingRole,
    "изменение админов": kingRole,
    сессии: [Role.HOLDER],
    "изменнение владельца": [Role.HOLDER],
    продукты: allRole,
    бренды: allRole,
    "vip бренды": kingRole,
    Подкатегории: allRole,
    блог: allRole,
    сертификаты: allRole,
    "типы категорий": allRole,
    категории: allRole,
    "контентные блоки": allRole,
    "хранилище файлов": [Role.HOLDER],
    ozon: [Role.HOLDER],
  };

  const tabs = [
    "создание админов",
    "изменение админов",
    "изменнение владельца",
    "сессии",
    "категории",
    "Подкатегории",
    "типы категорий",
    "бренды",
    "продукты",
    "контентные блоки",
    "блог",
    "vip бренды",
    "сертификаты",
    
    "хранилище файлов",
    "ozon",
  ];

  const availableTabs = tabs.filter(
    (t) => !admin?.role || tabsRoles[t].includes(admin.role),
  );

  const handleTabClick = (t: string) => {
    setTab(t);
    if (setSidebarOpen) setSidebarOpen(false);
  };

  return (
    <aside
      className={`
        bg-white rounded-2xl p-4 shadow-sm sticky top-6
        md:relative md:translate-x-0
        fixed z-30 h-full w-64 transform transition-transform
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
      `}
    >
      <div className="flex items-center gap-3 mb-4">
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-400 to-pink-400 flex items-center justify-center text-white font-bold">
          {admin ? admin.name.charAt(0) : "A"}
        </div>
        <div>
          <div className="text-sm font-semibold">Админ панель</div>
          <div className="text-xs text-gray-500">
            {token && admin ? (
              <Badge>
                {admin.name} ({admin.role})
              </Badge>
            ) : (
              <Badge>Не в системе</Badge>
            )}
          </div>
        </div>
      </div>

      <nav className="flex flex-col gap-2">
        {availableTabs.map((t) => (
          <button
            key={t}
            onClick={() => handleTabClick(t)}
            className={`text-left px-3 py-2 rounded-lg w-full ${
              tab === t ? "bg-indigo-50" : "hover:bg-gray-50"
            }`}
          >
            {t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
      </nav>

      {token && (
        <div className="mt-4">
          <Button onClick={logout} variant="outline" className="w-full">
            Выйти
          </Button>
        </div>
      )}
    </aside>
  );
}
