import { ModuleWorkspace } from "@/features/modules/module-workspace";
import { getModuleConfig } from "@/features/modules/module-config";
import { navigationGroups } from "@/constants/navigation";

type ModulePageProps = {
  params: Promise<{
    module: string[];
  }>;
};

function startCase(value: string) {
  return value
    .replace(/-/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

function flattenNavigation() {
  return navigationGroups.flatMap((group) =>
    group.items.flatMap((item) => [item, ...(item.children ?? [])])
  );
}

export default async function ModulePage({ params }: ModulePageProps) {
  const { module } = await params;
  const root = module[0] ?? "farmers";
  const routePath = module.join("/");
  const config = getModuleConfig(root);
  const navMatch = flattenNavigation().find((item) => item.href === `/${routePath}`);
  const childLinks = navigationGroups
    .flatMap((group) => group.items)
    .find((item) => item.href === `/${root}`)?.children;

  return (
    <ModuleWorkspace
      key={`${config.key}-${routePath}`}
      config={config}
      pageTitle={navMatch?.title ?? startCase(module.at(-1) ?? config.title)}
      routePath={routePath}
      childLinks={childLinks}
    />
  );
}
