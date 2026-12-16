import SmartLink from '@/pages/landing/SmartLink.jsx';
import { NAV_MENUS } from '@/shared/navigation.js';
import Dropdown from './Dropdown.jsx';

export default function NavMenus({ language, buttonClassName }) {
  return NAV_MENUS.map((menu) => (
    <Dropdown
      key={menu.id}
      trigger={menu.label[language]}
      buttonClassName={buttonClassName}
      // El último menú cuelga hacia la izquierda para no salirse por el borde.
      align={menu.id === 'ahc' ? 'right' : 'left'}
    >
      {menu.groups.map((group) => (
        <div key={group.id} className="not-first:mt-2 not-first:border-t not-first:pt-2">
          {group.label && (
            <p className="px-3 py-1 text-xs font-bold uppercase tracking-wide text-brand-title">
              {group.label[language]}
            </p>
          )}
          <ul>
            {group.items.map((item) => (
              <li key={item.id}>
                <SmartLink
                  href={item.href[language]}
                  className="block rounded-lg px-3 py-2 text-sm font-semibold hover:bg-soft focus-visible:!-outline-offset-2 focus-visible:outline-2 focus-visible:outline-brand-dark"
                >
                  {item.label[language]}
                </SmartLink>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </Dropdown>
  ));
}
