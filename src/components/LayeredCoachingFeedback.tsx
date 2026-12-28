import { useState } from 'react';
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Button,
  Chip,
  Paper,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import RefreshIcon from '@mui/icons-material/Refresh';
import ForumOutlinedIcon from '@mui/icons-material/ForumOutlined';
import type { ConversationalOpportunity, StyledAlternative } from '../types/content';
import { OpportunityDiscovery } from './OpportunityDiscovery';

interface LayeredCoachingFeedbackProps {
  speakerName: string;
  statement: string;
  initialResponse: string;
  opportunities: ConversationalOpportunity[];
  styledAlternatives: StyledAlternative[];
  plausibleReply: {
    text: string;
    note: string;
  };
  coachingNote: string;
  onSaveImprovedResponse?: (improvedText: string) => void;
}

export function LayeredCoachingFeedback({
  speakerName,
  statement,
  initialResponse,
  opportunities,
  styledAlternatives,
  plausibleReply,
  coachingNote,
  onSaveImprovedResponse,
}: LayeredCoachingFeedbackProps) {
  const [showRewrite, setShowRewrite] = useState(false);
  const [rewriteDraft, setRewriteDraft] = useState('');
  const [improvedResponse, setImprovedResponse] = useState<string | null>(null);
  const [showPlausibleReply, setShowPlausibleReply] = useState(false);

  const hasWritten = initialResponse.trim().length > 0;

  return (
    <Stack spacing={2}>
      {/* Layer 1 & 2: Immediate Reaction & What You Tried */}
      <Paper sx={{ p: 2.25, bgcolor: 'primarySoft', borderRadius: 2.5 }}>
        <Typography variant="subtitle2" color="primary.main" sx={{ fontWeight: 700, mb: 0.5 }}>
          {hasWritten
            ? 'Let’s see what you picked up'
            : 'Nice — you practised formulating a response'}
        </Typography>
        <Typography variant="body2" color="text.primary">
          {coachingNote}
        </Typography>

        {hasWritten && (
          <Box sx={{ mt: 1.5, p: 1.5, borderRadius: 2, bgcolor: 'background.paper' }}>
            <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 700 }}>
              {improvedResponse ? 'YOUR FIRST VERSION' : 'YOUR RESPONSE'}
            </Typography>
            <Typography variant="body2" sx={{ mt: 0.25 }}>
              “{initialResponse}”
            </Typography>
          </Box>
        )}

        {improvedResponse && (
          <Box
            sx={{
              mt: 1,
              p: 1.5,
              borderRadius: 2,
              bgcolor: 'background.paper',
              borderLeft: '3px solid',
              borderColor: 'primary.main',
            }}
          >
            <Typography variant="caption" color="primary.main" sx={{ fontWeight: 700 }}>
              YOUR REFINED VERSION
            </Typography>
            <Typography variant="body2" sx={{ mt: 0.25, fontWeight: 600 }}>
              “{improvedResponse}”
            </Typography>
          </Box>
        )}
      </Paper>

      {/* Layer 3: Signature Conversational Opportunity Discovery */}
      <OpportunityDiscovery statement={statement} opportunities={opportunities} />

      {/* Layer 4: Alternative Styles (Progressive Disclosure) */}
      <Accordion
        defaultExpanded
        disableGutters
        elevation={0}
        sx={{
          bgcolor: 'surfaceRecessed',
          borderRadius: '14px !important',
          '&:before': { display: 'none' },
        }}
      >
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
          <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
            Different ways to take this ({styledAlternatives.length} styles)
          </Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Stack spacing={1.25}>
            {styledAlternatives.map((alt, idx) => (
              <Box
                key={idx}
                sx={{ p: 1.5, borderRadius: 2, bgcolor: 'background.paper' }}
              >
                <Chip
                  size="small"
                  label={alt.style}
                  sx={{
                    mb: 0.75,
                    bgcolor: alt.style === 'Warm' || alt.style === 'Emotionally attentive'
                      ? 'accentWarmSoft'
                      : 'primarySoft',
                    color: alt.style === 'Warm' || alt.style === 'Emotionally attentive'
                      ? 'accentWarm'
                      : 'primary.main',
                    fontWeight: 700,
                  }}
                />
                <Typography variant="body2" sx={{ fontWeight: 600, mb: 0.5 }}>
                  “{alt.text}”
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {alt.whenToUse}
                </Typography>
              </Box>
            ))}
          </Stack>
        </AccordionDetails>
      </Accordion>

      {/* Layer 5: Try Again & Compare */}
      {!showRewrite ? (
        <Button
          variant="outlined"
          startIcon={<RefreshIcon />}
          onClick={() => {
            setRewriteDraft(improvedResponse ?? initialResponse);
            setShowRewrite(true);
          }}
        >
          {improvedResponse ? 'Refine response again' : 'Give it another shot & compare'}
        </Button>
      ) : (
        <Paper sx={{ p: 2, bgcolor: 'surfaceRecessed', borderRadius: 2.5 }}>
          <Stack spacing={1.5}>
            <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
              Try a sharper or warmer version
            </Typography>
            <TextField
              size="small"
              multiline
              minRows={2}
              value={rewriteDraft}
              onChange={(e) => setRewriteDraft(e.target.value)}
              placeholder="How would you ask or respond now?"
              fullWidth
            />
            <Stack direction="row" spacing={1}>
              <Button
                size="small"
                color="inherit"
                onClick={() => setShowRewrite(false)}
              >
                Cancel
              </Button>
              <Button
                size="small"
                variant="contained"
                disabled={!rewriteDraft.trim()}
                onClick={() => {
                  const trimmed = rewriteDraft.trim();
                  setImprovedResponse(trimmed);
                  setShowRewrite(false);
                  onSaveImprovedResponse?.(trimmed);
                }}
              >
                Save refined version
              </Button>
            </Stack>
          </Stack>
        </Paper>
      )}

      {/* Layer 6: See how they might reply */}
      {!showPlausibleReply ? (
        <Button
          variant="text"
          startIcon={<ForumOutlinedIcon />}
          onClick={() => setShowPlausibleReply(true)}
          sx={{ alignSelf: 'flex-start' }}
        >
          See how {speakerName} might reply
        </Button>
      ) : (
        <Paper
          sx={{
            p: 2,
            borderRadius: 2.5,
            bgcolor: 'background.paper',
            borderLeft: '3px solid',
            borderColor: 'accentWarm',
          }}
        >
          <Typography variant="caption" sx={{ color: 'accentWarm', fontWeight: 700 }}>
            PLAUSIBLE NEXT TURN · {speakerName.toUpperCase()}
          </Typography>
          <Typography
            variant="body1"
            sx={{
              fontFamily: '"Newsreader", Georgia, serif',
              fontSize: '1.05rem',
              my: 0.75,
            }}
          >
            {plausibleReply.text}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {plausibleReply.note}
          </Typography>
        </Paper>
      )}
    </Stack>
  );
}
