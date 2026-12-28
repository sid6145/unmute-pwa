import { Box, Typography } from '@mui/material';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';

interface FeedbackBannerProps {
  tone: 'positive' | 'coaching';
  title: string;
  body: string;
}

export function FeedbackBanner({ tone, title, body }: FeedbackBannerProps) {
  const isPositive = tone === 'positive';
  return (
    <Box
      role="status"
      aria-live="polite"
      sx={{
        bgcolor: isPositive ? 'primarySoft' : 'warningSoft',
        borderRadius: 2,
        p: 2,
        display: 'flex',
        alignItems: 'flex-start',
        gap: 1.5,
      }}
    >
      {isPositive ? (
        <CheckCircleOutlineIcon
          sx={{ color: 'primary.main', mt: 0.2, flexShrink: 0 }}
          fontSize="small"
        />
      ) : (
        <InfoOutlinedIcon
          sx={{ color: 'warning.main', mt: 0.2, flexShrink: 0 }}
          fontSize="small"
        />
      )}
      <Box>
        <Typography
          variant="subtitle2"
          sx={{
            fontWeight: 700,
            color: isPositive ? 'primary.main' : 'warning.main',
            mb: 0.25,
          }}
        >
          {title}
        </Typography>
        <Typography variant="body2" color="text.primary">
          {body}
        </Typography>
      </Box>
    </Box>
  );
}
