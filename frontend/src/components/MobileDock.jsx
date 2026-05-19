import { NavLink } from 'react-router-dom';
import { mainNavItems } from '../constants/navigation.js';

export default function MobileDock() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 px-4 pb-4 lg:hidden">
      <div className="glass mx-auto grid max-w-md grid-cols-5 gap-1 rounded-[24px] p-2 shadow-glass">
        {mainNavItems.slice(0, 5).map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex flex-col items-center gap-1 rounded-2xl px-2 py-2 text-[11px] font-semibold transition ${isActive ? 'bg-cyan-400/15 text-cyan-200' : 'text-slate-400'}`
              }
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </NavLink>
          );
        })}
      </div>
    </div>
  );
}
