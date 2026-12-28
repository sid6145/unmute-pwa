import { useState } from 'react';
import {
  Box,
  Button,
  Chip,
  Collapse,
  Paper,
  Stack,
  Typography,
} from '@mui/material';
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
import type { HiddenPerspectiveReveal } from '../types/content';

interface HiddenPerspectivePanelProps {
  speakerName: string;
  data: HiddenPerspectiveReveal;
  defaultOpen?: boolean;
}

export function HiddenPerspectivePanel({
  speakerName,
  data,
  defaultOpen = false,
}: HiddenPerspectivePanelProps) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <Box>
      <Button
        variant="outlined"
        size="small"
        startIcon={<VisibilityOutlinedIcon fontSize="small" />}
        onClick={() => setOpen((v) => !v)}
        sx={{
          borderColor: 'accentWarm',
          color: 'accentWarm',
        }}
      >
        {open
          ? `Hide ${speakerName}’s perspective`
          : `Reveal The Hidden Perspective (${speakerName})`}
      </Button>

      <Collapse in={open}>
        <Paper
          sx={{
            mt: 1.5,
            p: 2.25,
            borderRadius: 2.5,
            bgcolor: 'surfaceRecessed',
            borderLeft: '3px solid',
            borderColor: 'accentWarm',
          }}
        >
          <Stack spacing={1.5}>
            <Box>
              <Chip
                size="small"
                label="The Hidden Perspective · One Fictional Possibility"
                sx={{
                  bgcolor: 'accentWarmSoft',
                  color: 'accentWarm',
                  fontWeight: 700,
                  mb: 0.75,
                }}
              />
              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                {data.fictionalExperience}
              </Typography>
            </Box>

            <Box>
              <Typography variant="caption" color="primary.main" sx={{ fontWeight: 700 }}>
                EXPLICITLY COMMUNICATED
              </Typography>
              {data.explicitlyCommunicated.map((item, i) => (
                <Typography key={i} variant="body2">
                  • {item}
                </Typography>
              ))}
            </Box>

            <Box>
              <Typography variant="caption" color="warning.main" sx={{ fontWeight: 700 }}>
                WHAT REMAINED UNCERTAIN
              </Typography>
              {data.remainedUncertain.map((item, i) => (
                <Typography key={i} variant="body2">
                  • {item}
                </Typography>
              ))}
            </Box>

            <Box>
              <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 700 }}>
                COULD ONLY BE DISCOVERED BY ASKING
              </Typography>
              {data.couldOnlyDiscoverByAsking.map((item, i) => (
                <Typography key={i} variant="body2">
                  • {item}
                </Typography>
              ))}
            </Box>

            <Box sx={{ p: 1.5, borderRadius: 2, bgcolor: 'background.paper' }}>
              <Typography variant="caption" sx={{ fontWeight: 700, display: 'block', mb: 0.5 }}>
                OTHER EQUALLY PLAUSIBLE PERSPECTIVES FOR THE SAME WORDS
              </Typography>
              {data.alternativePlausiblePerspectives.map((alt, i) => (
                <Typography key={i} variant="caption" color="text.secondary" sx={{ display: 'block' }}>
                  • {alt}
                </Typography>
              ))}
            </Box>

            <Typography variant="caption" color="text.secondary">
              {data.note}
            </Typography>
          </Stack>
        </Paper>
      </Collapse>
    </Box>
  );
}
