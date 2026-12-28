import { useMemo, useState } from 'react';
import { Box, Chip, Paper, Stack, Typography } from '@mui/material';
import AutoAwesomeOutlinedIcon from '@mui/icons-material/AutoAwesomeOutlined';
import type { ConversationalOpportunity, OpportunityCategory } from '../types/content';

const CATEGORY_META: Record<
  OpportunityCategory,
  { label: string; bg: string; fg: string }
> = {
  factual: { label: 'Factual', bg: 'surfaceRecessed', fg: 'text.primary' },
  emotional: { label: 'Emotional', bg: 'accentWarmSoft', fg: 'accentWarm' },
  personal: { label: 'Personal', bg: 'primarySoft', fg: 'primary.main' },
  motivational: { label: 'Motivational', bg: 'infoSoft', fg: 'info.main' },
  experiential: { label: 'Experiential', bg: 'warningSoft', fg: 'warning.main' },
};

interface OpportunityDiscoveryProps {
  statement: string;
  opportunities: ConversationalOpportunity[];
  title?: string;
}

export function OpportunityDiscovery({
  statement,
  opportunities,
  title = 'Conversational opportunities hidden in their message',
}: OpportunityDiscoveryProps) {
  const [selectedId, setSelectedId] = useState<string>(opportunities[0]?.id ?? '');

  const selected = useMemo(
    () => opportunities.find((o) => o.id === selectedId) ?? opportunities[0],
    [opportunities, selectedId],
  );

  if (opportunities.length === 0) return null;

  return (
    <Box
      sx={{
        p: 2,
        borderRadius: 2.5,
        bgcolor: 'surfaceRecessed',
      }}
    >
      <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
        <AutoAwesomeOutlinedIcon fontSize="small" sx={{ color: 'accentWarm' }} />
        <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
          {title}
        </Typography>
      </Stack>

      <Typography
        variant="body1"
        sx={{
          fontFamily: '"Newsreader", Georgia, serif',
          fontSize: '1.08rem',
          lineHeight: 1.6,
          mb: 1.5,
        }}
      >
        “{statement}”
      </Typography>

      <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 1 }}>
        Tap a phrase to see what it might signal and how you could explore it:
      </Typography>

      <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap sx={{ mb: 1.5 }}>
        {opportunities.map((opp) => {
          const isSelected = opp.id === selected?.id;
          const meta = CATEGORY_META[opp.category];
          return (
            <Chip
              key={opp.id}
              label={`“${opp.phrase}”`}
              clickable
              onClick={() => setSelectedId(opp.id)}
              sx={{
                bgcolor: isSelected ? meta.bg : 'background.paper',
                color: isSelected ? meta.fg : 'text.primary',
                border: '1.5px solid',
                borderColor: isSelected ? meta.fg : 'divider',
                fontWeight: isSelected ? 700 : 500,
              }}
            />
          );
        })}
      </Stack>

      {selected && (
        <Paper
          sx={{
            p: 1.75,
            borderRadius: 2,
            bgcolor: 'background.paper',
          }}
        >
          <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 0.75 }}>
            <Chip
              size="small"
              label={CATEGORY_META[selected.category].label}
              sx={{
                bgcolor: CATEGORY_META[selected.category].bg,
                color: CATEGORY_META[selected.category].fg,
                fontWeight: 700,
              }}
            />
            <Typography variant="caption" color="text.secondary">
              Possible interpretation
            </Typography>
          </Stack>

          <Typography variant="body2" sx={{ mb: 1 }}>
            {selected.whyInteresting}
          </Typography>

          <Typography
            variant="caption"
            color="text.secondary"
            sx={{ fontWeight: 700, display: 'block', mb: 0.5 }}
          >
            Questions this could inspire:
          </Typography>
          <Stack spacing={0.5}>
            {selected.possibleFollowUps.map((q, i) => (
              <Typography key={i} variant="body2" sx={{ fontWeight: 500 }}>
                • “{q}”
              </Typography>
            ))}
          </Stack>
        </Paper>
      )}
    </Box>
  );
}
