import type { ReactNode } from 'react';
import {
  AppBar,
  BottomNavigation,
  BottomNavigationAction,
  Box,
  Button,
  Container,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Paper,
  Stack,
  Toolbar,
  Tooltip,
  Typography,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import TodayOutlinedIcon from '@mui/icons-material/TodayOutlined';
import MenuBookOutlinedIcon from '@mui/icons-material/MenuBookOutlined';
import FitnessCenterOutlinedIcon from '@mui/icons-material/FitnessCenterOutlined';
import InsightsOutlinedIcon from '@mui/icons-material/InsightsOutlined';
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined';
import { useLocation, useNavigate } from 'react-router-dom';
import { OfflineStatusBadge } from '../components/OfflineStatusBadge';
import { usePwaStore } from './pwaStore';

const NAV_ITEMS = [
  { label: 'Today', path: '/', icon: <TodayOutlinedIcon /> },
  { label: 'Learn', path: '/learn', icon: <MenuBookOutlinedIcon /> },
  { label: 'Practice', path: '/practice', icon: <FitnessCenterOutlinedIcon /> },
  { label: 'Progress', path: '/progress', icon: <InsightsOutlinedIcon /> },
] as const;

const RAIL_WIDTH = 228;

interface AppShellProps {
  children: ReactNode;
  hideNav?: boolean;
}

export function AppShell({ children, hideNav = false }: AppShellProps) {
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up('md'));
  const location = useLocation();
  const navigate = useNavigate();
  const { needRefresh, updateSwFn } = usePwaStore();

  const currentNavPath =
    NAV_ITEMS.find((item) =>
      item.path === '/'
        ? location.pathname === '/'
        : location.pathname.startsWith(item.path),
    )?.path ?? false;

  return (
    <Box
      sx={{
        display: 'flex',
        minHeight: '100dvh',
        bgcolor: 'background.default',
      }}
    >
      {!hideNav && isDesktop && (
        <Drawer
          variant="permanent"
          sx={{
            width: RAIL_WIDTH,
            flexShrink: 0,
            '& .MuiDrawer-paper': {
              width: RAIL_WIDTH,
              boxSizing: 'border-box',
              bgcolor: 'background.paper',
              borderRight: '1px solid',
              borderColor: 'divider',
              px: 1.5,
              py: 2.5,
            },
          }}
        >
          <Box sx={{ px: 1.5, mb: 3 }}>
            <Typography
              variant="h3"
              sx={{
                fontWeight: 800,
                letterSpacing: '0.08em',
                color: 'primary.main',
                fontSize: '0.95rem',
              }}
            >
              UNMUTE
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Train the way you connect.
            </Typography>
          </Box>
          <List sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
            {NAV_ITEMS.map((item) => {
              const active = currentNavPath === item.path;
              return (
                <ListItemButton
                  key={item.path}
                  selected={active}
                  onClick={() => navigate(item.path)}
                  sx={{
                    borderRadius: 2,
                    minHeight: 44,
                    '&.Mui-selected': {
                      bgcolor: 'primarySoft',
                      color: 'primary.main',
                      '& .MuiListItemIcon-root': { color: 'primary.main' },
                    },
                  }}
                >
                  <ListItemIcon sx={{ minWidth: 38 }}>{item.icon}</ListItemIcon>
                  <ListItemText
                    primary={item.label}
                    primaryTypographyProps={{ fontWeight: active ? 700 : 500, fontSize: '0.95rem' }}
                  />
                </ListItemButton>
              );
            })}
          </List>
        </Drawer>
      )}

      <Box
        sx={{
          flexGrow: 1,
          display: 'flex',
          flexDirection: 'column',
          minWidth: 0,
          pb: !hideNav && !isDesktop ? 'calc(72px + env(safe-area-inset-bottom))' : 3,
        }}
      >
        {!hideNav && (
          <AppBar
            position="sticky"
            color="transparent"
            elevation={0}
            sx={{
              bgcolor: 'background.default',
              borderBottom: '1px solid',
              borderColor: 'divider',
              pt: 'env(safe-area-inset-top)',
            }}
          >
            <Toolbar sx={{ justifyContent: 'space-between', minHeight: 56 }}>
              <Stack direction="row" spacing={1.25} alignItems="center">
                {!isDesktop && (
                  <Typography
                    variant="subtitle1"
                    sx={{
                      fontWeight: 800,
                      letterSpacing: '0.08em',
                      color: 'primary.main',
                    }}
                  >
                    UNMUTE
                  </Typography>
                )}
                <OfflineStatusBadge />
              </Stack>

              <Tooltip title="Settings">
                <IconButton
                  aria-label="Settings"
                  onClick={() => navigate('/settings')}
                  color={location.pathname === '/settings' ? 'primary' : 'default'}
                >
                  <SettingsOutlinedIcon />
                </IconButton>
              </Tooltip>
            </Toolbar>
          </AppBar>
        )}

        {needRefresh && updateSwFn && (
          <Container maxWidth="md" sx={{ pt: 1.5 }}>
            <Paper
              sx={{
                p: 1.5,
                bgcolor: 'primarySoft',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 2,
              }}
            >
              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                A new version of UNMUTE is ready.
              </Typography>
              <Button
                size="small"
                variant="contained"
                onClick={() => updateSwFn(true)}
              >
                Update
              </Button>
            </Paper>
          </Container>
        )}

        <Container
          maxWidth="md"
          sx={{
            flexGrow: 1,
            py: { xs: 2.25, sm: 3 },
            px: { xs: 2, sm: 3 },
            maxWidth: '720px !important',
          }}
        >
          {children}
        </Container>
      </Box>

      {!hideNav && !isDesktop && (
        <Paper
          elevation={0}
          sx={{
            position: 'fixed',
            bottom: 0,
            left: 0,
            right: 0,
            borderTop: '1px solid',
            borderColor: 'divider',
            bgcolor: 'background.paper',
            pb: 'env(safe-area-inset-bottom)',
            zIndex: (t) => t.zIndex.appBar,
          }}
        >
          <BottomNavigation
            showLabels
            value={currentNavPath}
            onChange={(_e, newValue: string) => navigate(newValue)}
            sx={{
              height: 64,
              bgcolor: 'transparent',
              '& .MuiBottomNavigationAction-root': {
                minWidth: 64,
                color: 'text.secondary',
              },
              '& .Mui-selected': {
                color: 'primary.main',
                fontWeight: 700,
              },
            }}
          >
            {NAV_ITEMS.map((item) => (
              <BottomNavigationAction
                key={item.path}
                label={item.label}
                value={item.path}
                icon={item.icon}
              />
            ))}
          </BottomNavigation>
        </Paper>
      )}
    </Box>
  );
}
