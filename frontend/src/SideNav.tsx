import { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';

const STATIC_LINKS = [
  { value: 'empty', label: 'Empty' },
  { value: 'effector', label: 'Effector' },
  { value: 'zustand', label: 'Zustand' },
  { value: 'mobx', label: 'MobX' },
  { value: 'rxjs', label: 'RxJS' },
  { value: 'reatom', label: 'Reatom' },
  { value: 'xstate', label: 'XState' },
  { value: 'jotai', label: 'Jotai' },
  { value: 'effector-page-model', label: 'Effector (page model)' },
  { value: 'mobx-page-model', label: 'MobX (page model)' },
];

const DYNAMIC_LINKS = [
  { value: 'react-query', label: 'React Query' },
  { value: 'effector-dynamic-models', label: 'Effector' },
  { value: 'zustand-dynamic-models', label: 'Zustand' },
  { value: 'mobx-dynamic-models', label: 'MobX' },
  { value: 'rxjs-dynamic-models', label: 'RxJS' },
  { value: 'reatom-dynamic-models', label: 'Reatom' },
  { value: 'xstate-dynamic-models', label: 'XState' },
  { value: 'jotai-dynamic-models', label: 'Jotai' },
];

const ARCHITECTURE_FAMILIES = [
  {
    id: 'react-query',
    label: 'React Query',
    links: [
      { value: 'react-query-fsd', label: 'FSD' },
      { value: 'react-query-atomic-design', label: 'Atomic Design' },
      { value: 'react-query-clean-architecture', label: 'Clean Architecture' },
      { value: 'react-query-ddd', label: 'DDD' },
      {
        value: 'react-query-vertical-slice-architecture',
        label: 'Vertical Slice Architecture',
      },
      { value: 'react-query-mvvm', label: 'MVVM' },
      {
        value: 'react-query-hexagonal-architecture',
        label: 'Hexagonal Architecture',
      },
    ],
  },
  {
    id: 'zustand',
    label: 'Zustand',
    links: [
      { value: 'zustand-fsd', label: 'FSD' },
      { value: 'zustand-atomic-design', label: 'Atomic Design' },
      { value: 'zustand-clean-architecture', label: 'Clean Architecture' },
      { value: 'zustand-ddd', label: 'DDD' },
      {
        value: 'zustand-vertical-slice-architecture',
        label: 'Vertical Slice Architecture',
      },
      { value: 'zustand-mvvm', label: 'MVVM' },
      {
        value: 'zustand-hexagonal-architecture',
        label: 'Hexagonal Architecture',
      },
    ],
  },
  {
    id: 'effector',
    label: 'Effector',
    links: [
      { value: 'effector-fsd', label: 'FSD' },
      { value: 'effector-atomic-design', label: 'Atomic Design' },
      { value: 'effector-clean-architecture', label: 'Clean Architecture' },
      { value: 'effector-ddd', label: 'DDD' },
      {
        value: 'effector-vertical-slice-architecture',
        label: 'Vertical Slice Architecture',
      },
      { value: 'effector-mvvm', label: 'MVVM' },
      {
        value: 'effector-hexagonal-architecture',
        label: 'Hexagonal Architecture',
      },
    ],
  },
  {
    id: 'mobx',
    label: 'MobX',
    links: [
      { value: 'mobx-fsd', label: 'FSD' },
      { value: 'mobx-atomic-design', label: 'Atomic Design' },
      { value: 'mobx-clean-architecture', label: 'Clean Architecture' },
      { value: 'mobx-ddd', label: 'DDD' },
      {
        value: 'mobx-vertical-slice-architecture',
        label: 'Vertical Slice Architecture',
      },
      { value: 'mobx-mvvm', label: 'MVVM' },
      {
        value: 'mobx-hexagonal-architecture',
        label: 'Hexagonal Architecture',
      },
    ],
  },
  {
    id: 'jotai',
    label: 'Jotai',
    links: [
      { value: 'jotai-fsd', label: 'FSD' },
      { value: 'jotai-atomic-design', label: 'Atomic Design' },
      { value: 'jotai-clean-architecture', label: 'Clean Architecture' },
      { value: 'jotai-ddd', label: 'DDD' },
      {
        value: 'jotai-vertical-slice-architecture',
        label: 'Vertical Slice Architecture',
      },
      { value: 'jotai-mvvm', label: 'MVVM' },
      {
        value: 'jotai-hexagonal-architecture',
        label: 'Hexagonal Architecture',
      },
    ],
  },
  {
    id: 'rxjs',
    label: 'RxJS',
    links: [
      { value: 'rxjs-fsd', label: 'FSD' },
      { value: 'rxjs-atomic-design', label: 'Atomic Design' },
      { value: 'rxjs-clean-architecture', label: 'Clean Architecture' },
      { value: 'rxjs-ddd', label: 'DDD' },
      {
        value: 'rxjs-vertical-slice-architecture',
        label: 'Vertical Slice Architecture',
      },
      { value: 'rxjs-mvvm', label: 'MVVM' },
      {
        value: 'rxjs-hexagonal-architecture',
        label: 'Hexagonal Architecture',
      },
    ],
  },
  {
    id: 'reatom',
    label: 'Reatom',
    links: [
      { value: 'reatom-fsd', label: 'FSD' },
      { value: 'reatom-atomic-design', label: 'Atomic Design' },
      { value: 'reatom-clean-architecture', label: 'Clean Architecture' },
      { value: 'reatom-ddd', label: 'DDD' },
      {
        value: 'reatom-vertical-slice-architecture',
        label: 'Vertical Slice Architecture',
      },
      { value: 'reatom-mvvm', label: 'MVVM' },
      {
        value: 'reatom-hexagonal-architecture',
        label: 'Hexagonal Architecture',
      },
    ],
  },
  {
    id: 'xstate',
    label: 'XState',
    links: [
      { value: 'xstate-fsd', label: 'FSD' },
      { value: 'xstate-atomic-design', label: 'Atomic Design' },
      { value: 'xstate-clean-architecture', label: 'Clean Architecture' },
      { value: 'xstate-ddd', label: 'DDD' },
      {
        value: 'xstate-vertical-slice-architecture',
        label: 'Vertical Slice Architecture',
      },
      { value: 'xstate-mvvm', label: 'MVVM' },
      {
        value: 'xstate-hexagonal-architecture',
        label: 'Hexagonal Architecture',
      },
    ],
  },
];

const WRONG_WAY_FAMILIES = ARCHITECTURE_FAMILIES.map((family) => {
  return {
    ...family,
    id: `wrong-way-${family.id}`,
    links: family.links.map((link) => {
      return { ...link, value: `wrong-way/${link.value}` };
    }),
  };
});

type Group = 'static' | 'dynamic' | 'architecture' | 'architecture-wrong-way';
type MenuLink = { value: string; label: string };

function groupForRoute(route: string): Group {
  if (route.startsWith('wrong-way/')) {
    return 'architecture-wrong-way';
  }
  if (
    DYNAMIC_LINKS.some((link) => {
      return link.value === route;
    })
  ) {
    return 'dynamic';
  }
  for (const family of ARCHITECTURE_FAMILIES) {
    if (
      family.links.some((link) => {
        return link.value === route;
      })
    ) {
      return 'architecture';
    }
  }
  return 'static';
}

function familyForRoute(route: string): string | null {
  for (const family of [...ARCHITECTURE_FAMILIES, ...WRONG_WAY_FAMILIES]) {
    if (
      family.links.some((link) => {
        return link.value === route;
      })
    ) {
      return family.id;
    }
  }
  return null;
}

function MenuLinks({
  links,
  nested = false,
}: {
  links: MenuLink[];
  nested?: boolean;
}) {
  return (
    <ul
      className={
        nested ? 'side-nav-links side-nav-links-nested' : 'side-nav-links'
      }
    >
      {links.map((link) => {
        return (
          <li key={link.value}>
            <NavLink
              to={`/${link.value}`}
              end
              className={({ isActive }) => {
                return isActive ? 'side-nav-link active' : 'side-nav-link';
              }}
            >
              {link.label}
            </NavLink>
          </li>
        );
      })}
    </ul>
  );
}

function SideNavMenu({ route }: { route: string }) {
  const [openGroups, setOpenGroups] = useState<Set<Group>>(() => {
    return new Set([groupForRoute(route)]);
  });
  const [openFamilies, setOpenFamilies] = useState<Set<string>>(() => {
    const family = familyForRoute(route);
    return new Set(family ? [family] : []);
  });

  const toggleGroup = (group: Group) => {
    setOpenGroups((current) => {
      const next = new Set(current);
      if (next.has(group)) {
        next.delete(group);
      } else {
        next.add(group);
      }
      return next;
    });
  };

  const toggleFamily = (family: string) => {
    setOpenFamilies((current) => {
      const next = new Set(current);
      if (next.has(family)) {
        next.delete(family);
      } else {
        next.add(family);
      }
      return next;
    });
  };

  return (
    <nav className="side-nav" aria-label="Examples">
      <div className="side-nav-section">
        <button
          className="side-nav-toggle"
          type="button"
          aria-expanded={openGroups.has('static')}
          onClick={() => {
            toggleGroup('static');
          }}
        >
          Static
        </button>
        {openGroups.has('static') && <MenuLinks links={STATIC_LINKS} />}
      </div>

      <div className="side-nav-section">
        <button
          className="side-nav-toggle"
          type="button"
          aria-expanded={openGroups.has('dynamic')}
          onClick={() => {
            toggleGroup('dynamic');
          }}
        >
          Dynamic
        </button>
        {openGroups.has('dynamic') && <MenuLinks links={DYNAMIC_LINKS} />}
      </div>

      <div className="side-nav-section">
        <button
          className="side-nav-toggle"
          type="button"
          aria-expanded={openGroups.has('architecture')}
          onClick={() => {
            toggleGroup('architecture');
          }}
        >
          Architecture Approaches
        </button>
        {openGroups.has('architecture') &&
          ARCHITECTURE_FAMILIES.map((family) => {
            return (
              <div className="side-nav-family" key={family.id}>
                <button
                  className="side-nav-toggle side-nav-toggle-nested"
                  type="button"
                  aria-expanded={openFamilies.has(family.id)}
                  onClick={() => {
                    toggleFamily(family.id);
                  }}
                >
                  {family.label}
                </button>
                {openFamilies.has(family.id) && (
                  <MenuLinks links={family.links} nested />
                )}
              </div>
            );
          })}
      </div>

      <div className="side-nav-section">
        <button
          className="side-nav-toggle"
          type="button"
          aria-expanded={openGroups.has('architecture-wrong-way')}
          onClick={() => {
            toggleGroup('architecture-wrong-way');
          }}
        >
          Architecture Approaches (wrong way, dont do that in a real project)
        </button>
        {openGroups.has('architecture-wrong-way') &&
          WRONG_WAY_FAMILIES.map((family) => {
            return (
              <div className="side-nav-family" key={family.id}>
                <button
                  className="side-nav-toggle side-nav-toggle-nested"
                  type="button"
                  aria-expanded={openFamilies.has(family.id)}
                  onClick={() => {
                    toggleFamily(family.id);
                  }}
                >
                  {family.label}
                </button>
                {openFamilies.has(family.id) && (
                  <MenuLinks links={family.links} nested />
                )}
              </div>
            );
          })}
      </div>
    </nav>
  );
}

export function SideNav() {
  const { pathname } = useLocation();
  const route = pathname.replace(/\/$/, '').slice(1);
  return <SideNavMenu route={route} />;
}
