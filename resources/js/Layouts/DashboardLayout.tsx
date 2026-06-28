import { PropsWithChildren, useRef, useEffect } from "react";
import { Link, usePage, router } from "@inertiajs/react";
import {
  ChevronRight,
  Command,
  LayoutDashboard,
  Users,
  Lock,
  ShoppingBag,
  Tag,
  CircleUser,
  LogOut,
  Settings,
  ChevronsUpDown,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Search } from "@/components/Search";
import { ProfileDropdown } from "@/components/ProfileDropdown";
import { ThemeSwitch } from "@/components/ThemeSwitch";

interface NavItem {
  title: string;
  url: string;
  icon?: React.ComponentType<{ className?: string }>;
  isActive?: boolean;
  subItems?: { title: string; url: string; isActive?: boolean }[];
}

interface NavGroup {
  label?: string;
  items: NavItem[];
}

function getInitials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

function AppSidebar() {
  const { permissions } = usePage().props as any;
  const currentUrl = usePage().url;
  const sidebarScrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const saved = sessionStorage.getItem("sidebar-scroll");
    if (saved && sidebarScrollRef.current) {
      sidebarScrollRef.current.scrollTop = parseInt(saved, 10);
    }
  }, []);

  useEffect(() => {
    const saveScroll = () => {
      if (sidebarScrollRef.current) {
        sessionStorage.setItem("sidebar-scroll", String(sidebarScrollRef.current.scrollTop));
      }
    };
    const removeListener = router.on("before", saveScroll);
    return () => { removeListener(); };
  }, []);

  const navGroups: NavGroup[] = [
    {
      label: "General",
      items: [
        {
          title: "Dasbor",
          url: "/dashboard",
          icon: LayoutDashboard,
          isActive: currentUrl === "/dashboard",
        },
        {
          title: "Manajemen User",
          url: "#",
          icon: Users,
          isActive: currentUrl.startsWith("/users") || currentUrl.startsWith("/roles"),
          subItems: [
            {
              title: "User",
              url: "/users",
              isActive: currentUrl.startsWith("/users"),
            },
            {
              title: "Role",
              url: "/roles",
              isActive: currentUrl.startsWith("/roles"),
            },
          ],
        },
        {
          title: "Manajemen Produk",
          url: "#",
          icon: ShoppingBag,
          isActive: currentUrl.startsWith("/products") || currentUrl.startsWith("/categories"),
          subItems: [
            {
              title: "Produk",
              url: "/products",
              isActive: currentUrl.startsWith("/products"),
            },
            {
              title: "Kategori",
              url: "/categories",
              isActive: currentUrl.startsWith("/categories"),
            },
          ],
        },
      ],
    },
  ];

  return (
    <Sidebar collapsible="icon" variant="sidebar">
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <Link href="/dashboard">
                <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                  <Command className="size-4" />
                </div>
                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="truncate font-semibold">Admin Panel</span>
                  <span className="truncate text-xs text-muted-foreground">Laravel + React</span>
                </div>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent ref={sidebarScrollRef}>
        {navGroups.map((group, idx) => (
          <SidebarGroup key={idx}>
            {group.label && <SidebarGroupLabel>{group.label}</SidebarGroupLabel>}
            <SidebarGroupContent>
              <SidebarMenu>
                {group.items.map((item) => {
                  if (item.subItems && item.subItems.length > 0) {
                    const isGroupActive = item.subItems.some((sub) => sub.isActive);
                    return (
                      <Collapsible key={item.title} asChild defaultOpen={isGroupActive}>
                        <SidebarMenuItem>
                          <CollapsibleTrigger asChild>
                            <SidebarMenuButton tooltip={item.title} isActive={item.isActive || isGroupActive}>
                              {item.icon && <item.icon />}
                              <span>{item.title}</span>
                              <ChevronRight className="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
                            </SidebarMenuButton>
                          </CollapsibleTrigger>
                          <CollapsibleContent>
                            <SidebarMenuSub>
                              {item.subItems.map((sub) => (
                                <SidebarMenuSubItem key={sub.title}>
                                  <SidebarMenuSubButton asChild isActive={sub.isActive}>
                                    <Link href={sub.url} preserveScroll>
                                      <span>{sub.title}</span>
                                    </Link>
                                  </SidebarMenuSubButton>
                                </SidebarMenuSubItem>
                              ))}
                            </SidebarMenuSub>
                          </CollapsibleContent>
                        </SidebarMenuItem>
                      </Collapsible>
                    );
                  }

                  return (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton asChild tooltip={item.title} isActive={item.isActive}>
                        <Link href={item.url} preserveScroll>
                          {item.icon && <item.icon />}
                          <span>{item.title}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  );
}

function NavUser() {
  const { auth } = usePage().props as any;
  const user = auth?.user;
  const { isMobile } = useSidebar();

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton
              size="lg"
              className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
            >
              <Avatar className="h-8 w-8 rounded-lg">
                <AvatarFallback className="rounded-lg">
                  {user ? getInitials(user.name) : "U"}
                </AvatarFallback>
              </Avatar>
              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-semibold">{user?.name}</span>
                <span className="truncate text-xs">{user?.email}</span>
              </div>
              <ChevronsUpDown className="ml-auto size-4" />
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            className="w-56 rounded-lg"
            side={isMobile ? "bottom" : "right"}
            align="end"
            sideOffset={4}
          >
            <DropdownMenuLabel className="p-0 font-normal">
              <div className="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
                <Avatar className="h-8 w-8 rounded-lg">
                  <AvatarFallback className="rounded-lg">
                    {user ? getInitials(user.name) : "U"}
                  </AvatarFallback>
                </Avatar>
                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="truncate font-semibold">{user?.name}</span>
                  <span className="truncate text-xs">{user?.email}</span>
                </div>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem asChild>
                <Link href="/profile">
                  <CircleUser className="mr-2 h-4 w-4" />
                  Profil
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/profile">
                  <Settings className="mr-2 h-4 w-4" />
                  Pengaturan
                </Link>
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link href="/logout" method="post" as="button" className="w-full text-destructive">
                <LogOut className="mr-2 h-4 w-4" />
                Keluar
              </Link>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}

export function Header({
  className,
  children,
  fixed = false,
}: {
  className?: string;
  children?: React.ReactNode;
  fixed?: boolean;
}) {
  return (
    <header
      className={cn(
        "flex h-16 shrink-0 items-center gap-2 border-b transition-[width,height] ease-linear group-has-[[data-collapsible=icon]]/sidebar-wrapper:h-12",
        fixed && "sticky top-0 z-50 bg-background/80 backdrop-blur-md",
        className
      )}
    >
      <div className="flex w-full items-center gap-3 px-4 sm:gap-4">
        <SidebarTrigger className="-ml-1" />
        <Separator orientation="vertical" className="h-6" />
        {children}
      </div>
    </header>
  );
}

export function Main({
  className,
  children,
  fixed = false,
}: {
  className?: string;
  children?: React.ReactNode;
  fixed?: boolean;
}) {
  return (
    <main
      className={cn(
        fixed && "flex grow flex-col overflow-hidden",
        className
      )}
    >
      {children}
    </main>
  );
}

export default function DashboardLayout({ children }: PropsWithChildren) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset className="min-w-0 overflow-x-clip">
        <Header fixed>
          <div className="ml-auto flex items-center gap-2">
            <ThemeSwitch />
            <ProfileDropdown />
          </div>
        </Header>
        <div className="flex-1 px-4 py-6">
          {children}
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
