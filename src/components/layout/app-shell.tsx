import { useRef, useState, type ReactNode } from "react";
import {
  Avatar,
  Badge,
  Box,
  Button,
  CloseButton,
  Drawer,
  Flex,
  Heading,
  HStack,
  Icon,
  IconButton,
  Link as ChakraLink,
  Portal,
  Separator,
  Stack,
  Text,
  useBreakpointValue,
} from "@chakra-ui/react";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  ArrowUpRight,
  BookOpen,
  CircleHelp,
  Layers,
  LayoutDashboard,
  Menu,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  Sun,
} from "lucide-react";
import { useTheme } from "next-themes";

const navigation = [
  { to: "/", label: "概要", icon: LayoutDashboard },
  { to: "/tokens", label: "デザイントークン", icon: Layers },
  { to: "/about", label: "実装ガイド", icon: BookOpen },
] as const;

function useCurrentRouteId() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  // These static navigation paths follow Router's case-insensitive/slash matching.
  // Full-path comparison excludes partial matches retained for 404 layouts.
  // https://tanstack.com/router/latest/docs/framework/react/guide/route-matching
  const normalizedPath = pathname.toLowerCase().replace(/\/$/u, "") || "/";
  return navigation.find(({ to }) => to === normalizedPath)?.to;
}

function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <HStack
      gap="3"
      minH="header"
      px={compact ? "0" : "group"}
      justify={compact ? "center" : "start"}
    >
      <Flex
        bg="brand.solid"
        color="brand.contrast"
        boxSize="8"
        rounded="lg"
        align="center"
        justify="center"
        flexShrink="0"
      >
        <Icon size="md">
          <Layers />
        </Icon>
      </Flex>
      {!compact && (
        <Heading size="lg" letterSpacing="tight">
          Eleanor
        </Heading>
      )}
    </HStack>
  );
}

function Navigation({
  compact = false,
  onNavigate,
}: {
  compact?: boolean;
  onNavigate?: () => void;
}) {
  const routeId = useCurrentRouteId();
  return (
    <Stack as="nav" aria-label="メインナビゲーション" gap="inline" p={compact ? "inline" : "3"}>
      {navigation.map(({ to, label, icon }) => (
        // asChild preserves TanStack Router's native anchor and active state.
        // https://chakra-ui.com/docs/components/concepts/composition
        <Button
          key={to}
          asChild
          variant="ghost"
          justifyContent={compact ? "center" : "start"}
          color="fg.muted"
          title={compact ? label : undefined}
          _hover={{ bg: "bg.muted" }}
          _currentPage={{
            bg: "brand.subtle",
            color: "brand.fg",
            _hover: { bg: "brand.subtle" },
          }}
        >
          <Link
            to={to}
            activeOptions={{ exact: true, includeSearch: false }}
            aria-current={routeId === to ? "page" : undefined}
            onClick={onNavigate}
            aria-label={compact ? label : undefined}
          >
            <Icon size="md" as={icon} />
            {!compact && label}
          </Link>
        </Button>
      ))}
    </Stack>
  );
}

export function AppShell({
  children,
  defaultSidebarOpen = true,
}: {
  children: ReactNode;
  defaultSidebarOpen?: boolean;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(defaultSidebarOpen);
  const [mobileMenuLocation, setMobileMenuLocation] = useState<string | null>(null);
  const desktopToggleRef = useRef<HTMLButtonElement>(null);
  const mobileTriggerRef = useRef<HTMLButtonElement>(null);
  const isDesktop = useBreakpointValue({ base: false, md: true }, { ssr: false }) ?? false;
  const { resolvedTheme, forcedTheme, setTheme } = useTheme();
  const href = useRouterState({ select: (state) => state.location.href });
  // Use the matched route, not the raw URL: Router accepts trailing slash/case variants.
  // https://tanstack.com/router/latest/docs/framework/react/guide/route-matching
  const routeId = useCurrentRouteId();
  const pageTitle = navigation.find(({ to }) => to === routeId)?.label ?? "ページが見つかりません";
  const isDark = (forcedTheme ?? resolvedTheme) === "dark";

  // Clear stale modal state before rendering on route history/breakpoint changes.
  // https://chakra-ui.com/docs/styling/responsive-design
  if (mobileMenuLocation !== null && (isDesktop || mobileMenuLocation !== href)) {
    setMobileMenuLocation(null);
  }

  return (
    <Flex minH="100dvh">
      {/* React 19 hoists this element to the document head, including in this SPA.
          https://react.dev/reference/react-dom/components/title */}
      <title>{`${pageTitle} | Eleanor`}</title>
      <ChakraLink
        href="#main-content"
        position="fixed"
        top="2"
        left="2"
        zIndex="skipNav"
        bg="bg"
        p="inline"
        transform="translateY(-200%)"
        _focus={{ transform: "translateY(0)" }}
      >
        本文へ移動
      </ChakraLink>
      {/* CSS breakpoints keep desktop and mobile presentation in sync with Chakra.
          https://chakra-ui.com/docs/styling/responsive-design */}
      <Flex
        as="aside"
        hideBelow="md"
        direction="column"
        w={sidebarOpen ? "sidebar" : "sidebarRail"}
        flexShrink="0"
        borderRightWidth="1px"
        bg="bg"
        position="sticky"
        top="0"
        h="100dvh"
        overflowY="auto"
      >
        <Brand compact={!sidebarOpen} />
        <Separator />
        <Box id="desktop-navigation" flex="1">
          {sidebarOpen && (
            <Text
              px="gutter"
              pt="card"
              pb="inline"
              fontSize="xs"
              fontWeight="medium"
              color="fg.muted"
            >
              ワークスペース
            </Text>
          )}
          <Navigation compact={!sidebarOpen} />
        </Box>
        {sidebarOpen && (
          <Box m="group" p="group" borderWidth="1px" rounded="lg" bg="bg.subtle">
            <HStack gap="inline" mb="inline">
              <Icon as={CircleHelp} size="sm" />
              <Text fontSize="sm" fontWeight="medium">
                Chakra UI v3 の実装サンプル
              </Text>
            </HStack>
            <Text fontSize="xs" color="fg.muted" lineHeight="tall">
              Chakra UI の標準を活かした、リファレンス実装です。
            </Text>
          </Box>
        )}
        <Box p="group" borderTopWidth="1px">
          <Button
            ref={desktopToggleRef}
            w="full"
            variant="plain"
            size="sm"
            justifyContent="center"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            aria-expanded={sidebarOpen}
            aria-controls="desktop-navigation"
            aria-label={sidebarOpen ? "サイドメニューを折りたたむ" : "サイドメニューを展開する"}
          >
            <Icon as={sidebarOpen ? PanelLeftClose : PanelLeftOpen} size="md" />
            {sidebarOpen && "メニューを折りたたむ"}
          </Button>
        </Box>
      </Flex>
      {/* A modal Drawer supplies focus trapping, Escape, backdrop and focus return.
          https://chakra-ui.com/docs/components/drawer */}
      <Drawer.Root
        placement="start"
        open={mobileMenuLocation === href && !isDesktop}
        onOpenChange={({ open }) => setMobileMenuLocation(open ? href : null)}
        finalFocusEl={() => (isDesktop ? desktopToggleRef.current : mobileTriggerRef.current)}
      >
        <Portal>
          <Drawer.Backdrop />
          <Drawer.Positioner>
            <Drawer.Content>
              <Drawer.Header>
                <Drawer.Title>ナビゲーション</Drawer.Title>
              </Drawer.Header>
              <Drawer.Body p="0">
                <Navigation onNavigate={() => setMobileMenuLocation(null)} />
              </Drawer.Body>
              <Drawer.CloseTrigger asChild>
                <CloseButton aria-label="メニューを閉じる" size="sm" />
              </Drawer.CloseTrigger>
            </Drawer.Content>
          </Drawer.Positioner>
        </Portal>
        <Flex direction="column" flex="1" minW="0">
          <Flex
            as="header"
            h="header"
            flexShrink="0"
            align="center"
            justify="space-between"
            gap="group"
            px={{ base: "gutterCompact", md: "gutter" }}
            borderBottomWidth="1px"
            bg="bg"
          >
            <HStack gap="inline" minW="0">
              <Drawer.Trigger asChild>
                <IconButton
                  ref={mobileTriggerRef}
                  hideFrom="md"
                  variant="ghost"
                  aria-label="メニューを開く"
                >
                  <Icon as={Menu} size="md" />
                </IconButton>
              </Drawer.Trigger>
              <Text hideBelow="sm" color="fg.muted" fontSize="sm">
                ワークスペース
              </Text>
              <Text hideBelow="sm" color="fg.subtle">
                /
              </Text>
              <Text fontSize="sm" fontWeight="medium" truncate>
                {pageTitle}
              </Text>
            </HStack>
            <HStack gap="inline">
              <Badge variant="outline" hideBelow="sm">
                Chakra UI v3
              </Badge>
              <IconButton
                variant="ghost"
                size="sm"
                disabled={!!forcedTheme}
                title={
                  forcedTheme ? "Storybook の theme ツールバーで切り替えてください" : undefined
                }
                aria-label={isDark ? "ライトモードに切り替える" : "ダークモードに切り替える"}
                onClick={() => setTheme(isDark ? "light" : "dark")}
              >
                <Icon as={isDark ? Sun : Moon} size="md" />
              </IconButton>
              {/* https://chakra-ui.com/docs/components/avatar */}
              <Avatar.Root size="xs" colorPalette="brand">
                <Avatar.Fallback name="Eleanor サンプル">EL</Avatar.Fallback>
              </Avatar.Root>
            </HStack>
          </Flex>
          <Box
            as="main"
            id="main-content"
            tabIndex={-1}
            flex="1"
            p={{ base: "gutterCompact", md: "gutter" }}
            outline="none"
          >
            <Box maxW="6xl" mx="auto">
              {children}
            </Box>
          </Box>
          <Flex
            as="footer"
            px={{ base: "gutterCompact", md: "gutter" }}
            py="group"
            gap="inline"
            justify="space-between"
            flexWrap="wrap"
            fontSize="xs"
            color="fg.muted"
          >
            <Text>Eleanor · Reference workspace</Text>
            <ChakraLink
              href="https://chakra-ui.com/docs"
              target="_blank"
              rel="noreferrer"
              color="fg.muted"
            >
              Chakra UI ドキュメント <Icon as={ArrowUpRight} size="xs" />
            </ChakraLink>
          </Flex>
        </Flex>
      </Drawer.Root>
    </Flex>
  );
}
