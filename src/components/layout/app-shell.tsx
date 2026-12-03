import { useState, type ReactNode } from "react";
import {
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

function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <HStack
      gap="3"
      minH="header"
      px={compact ? "0" : "group"}
      justify={compact ? "center" : "start"}
    >
      <Flex
        bg="teal.solid"
        color="teal.contrast"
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
          _currentPage={{ bg: "teal.subtle", color: "teal.fg" }}
        >
          <Link
            to={to}
            activeOptions={{ exact: true }}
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
  const [mobileOpen, setMobileOpen] = useState(false);
  const { resolvedTheme, forcedTheme, setTheme } = useTheme();
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const pageTitle = navigation.find(({ to }) => to === pathname)?.label ?? "ページが見つかりません";
  const isDark = (forcedTheme ?? resolvedTheme) === "dark";

  return (
    <Flex minH="100dvh" colorPalette="teal">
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
                小さく、素直につくる
              </Text>
            </HStack>
            <Text fontSize="xs" color="fg.muted" lineHeight="tall">
              Chakra UI の標準を活かした、リファレンス実装です。
            </Text>
          </Box>
        )}
        <Box p="group" borderTopWidth="1px">
          <Button
            w="full"
            variant="ghost"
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
        open={mobileOpen}
        onOpenChange={({ open }) => setMobileOpen(open)}
      >
        <Portal>
          <Drawer.Backdrop />
          <Drawer.Positioner>
            <Drawer.Content>
              <Drawer.Header>
                <Drawer.Title>ナビゲーション</Drawer.Title>
              </Drawer.Header>
              <Drawer.Body p="0">
                <Navigation onNavigate={() => setMobileOpen(false)} />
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
                <IconButton hideFrom="md" variant="ghost" aria-label="メニューを開く">
                  <Menu size={20} />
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
              <Flex
                rounded="full"
                bg="teal.subtle"
                color="teal.fg"
                boxSize="8"
                align="center"
                justify="center"
                fontSize="xs"
                fontWeight="semibold"
                aria-label="Eleanor サンプル"
              >
                EL
              </Flex>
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
              Chakra UI ドキュメント <ArrowUpRight size={14} />
            </ChakraLink>
          </Flex>
        </Flex>
      </Drawer.Root>
    </Flex>
  );
}
