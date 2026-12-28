import { Chip, Tooltip } from '@mui/material';
import CloudDoneOutlinedIcon from '@mui/icons-material/CloudDoneOutlined';
import CloudOffOutlinedIcon from '@mui/icons-material/CloudOffOutlined';
import HourglassEmptyIcon from '@mui/icons-material/HourglassEmpty';
import { usePwaStore } from '../app/pwaStore';

export function OfflineStatusBadge() {
  const { isOnline, offlineReady, cachedAssetCount } = usePwaStore();

  if (!isOnline) {
    return (
      <Tooltip
        title={
          offlineReady
            ? `Running offline from ${cachedAssetCount} cached local assets.`
            : 'Currently offline.'
        }
      >
        <Chip
          size="small"
          icon={<CloudOffOutlinedIcon />}
          label={offlineReady ? 'Offline · Ready' : 'Offline'}
          sx={{
            bgcolor: 'primarySoft',
            color: 'primary.main',
            fontWeight: 600,
          }}
        />
      </Tooltip>
    );
  }

  if (offlineReady) {
    return (
      <Tooltip title={`All ${cachedAssetCount} app and lesson assets cached locally.`}>
        <Chip
          size="small"
          icon={<CloudDoneOutlinedIcon />}
          label="Offline ready"
          sx={{
            bgcolor: 'surfaceRecessed',
            color: 'text.secondary',
            fontWeight: 600,
          }}
        />
      </Tooltip>
    );
  }

  return (
    <Tooltip title="Preparing local offline cache…">
      <Chip
        size="small"
        icon={<HourglassEmptyIcon />}
        label="Caching…"
        sx={{
          bgcolor: 'surfaceRecessed',
          color: 'text.secondary',
        }}
      />
    </Tooltip>
  );
}
