import { Box, Stack, Typography } from '@mui/material';
import type { CharacterPersona } from '../types/content';

interface CharacterAvatarProps {
  persona: CharacterPersona;
  size?: 'small' | 'medium';
}

export function CharacterAvatar({ persona, size = 'medium' }: CharacterAvatarProps) {
  const dim = size === 'small' ? 36 : 44;

  const bgToken =
    persona.toneColor === 'terracotta'
      ? 'accentWarmSoft'
      : persona.toneColor === 'slate'
        ? 'infoSoft'
        : 'primarySoft';

  const fgToken =
    persona.toneColor === 'terracotta'
      ? 'accentWarm'
      : persona.toneColor === 'slate'
        ? 'info.main'
        : 'primary.main';

  return (
    <Stack direction="row" spacing={1.25} alignItems="center">
      <Box
        aria-hidden="true"
        sx={{
          width: dim,
          height: dim,
          borderRadius: '50%',
          bgcolor: bgToken,
          color: fgToken,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontWeight: 800,
          fontSize: size === 'small' ? '0.8rem' : '0.9rem',
          letterSpacing: '0.04em',
          flexShrink: 0,
          border: '1.5px solid',
          borderColor: fgToken,
        }}
      >
        {persona.initials}
      </Box>
      <Box sx={{ minWidth: 0 }}>
        <Typography variant="subtitle2" sx={{ fontWeight: 700, lineHeight: 1.2 }}>
          {persona.name}
        </Typography>
        <Typography
          variant="caption"
          color="text.secondary"
          sx={{ display: 'block', lineHeight: 1.25 }}
        >
          {persona.trait}
        </Typography>
      </Box>
    </Stack>
  );
}
