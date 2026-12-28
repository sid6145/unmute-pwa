import { Box, Typography } from '@mui/material';
import type { DialogueTurn } from '../types/content';

interface DialogueBlockProps {
  turns: DialogueTurn[];
}

export function DialogueBlock({ turns }: DialogueBlockProps) {
  return (
    <Box
      sx={{
        bgcolor: 'surfaceRecessed',
        borderRadius: 2,
        p: { xs: 2, sm: 2.5 },
        display: 'flex',
        flexDirection: 'column',
        gap: 1.5,
      }}
    >
      {turns.map((turn, idx) => (
        <Box
          key={`${turn.speaker}-${idx}`}
          sx={{
            pl: 1.75,
            borderLeft: '3px solid',
            borderColor: turn.highlight ? 'primary.main' : 'divider',
          }}
        >
          <Typography
            variant="caption"
            sx={{
              display: 'block',
              fontWeight: 700,
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              color: turn.highlight ? 'primary.main' : 'text.secondary',
              mb: 0.25,
            }}
          >
            {turn.speaker}
          </Typography>
          <Typography
            variant="body1"
            sx={{
              fontFamily: '"Newsreader", Georgia, serif',
              fontSize: '1.08rem',
              lineHeight: 1.55,
              color: 'text.primary',
            }}
          >
            “{turn.text}”
          </Typography>
        </Box>
      ))}
    </Box>
  );
}
