import type { BranchingConversationExercise } from '../../../types/content';

export const BRANCHING_CONVERSATIONS: BranchingConversationExercise[] = [
  {
    id: 'conv-01-lunch',
    lessonId: 'follow-up-questions',
    type: 'branching-conversation',
    contextTag: 'Office lunch',
    difficulty: 'standard',
    title: 'Lunch with a Colleague',
    setting: 'You sit across from Ankit, a teammate from another squad, during a casual lunch break.',
    startNodeId: 'n1',
    nodes: {
      n1: {
        id: 'n1',
        speaker: 'Ankit',
        text: 'Finally escaped that two-hour planning call. Anyway, how is your week going?',
        choices: [
          {
            id: 'c1-mirror',
            text: 'Pretty full, honestly. How is your week going?',
            styleLabel: 'Mirror question',
            feedback:
              'Polite and natural, though it skips the two-hour planning call he just vented about.',
            isReasonable: true,
            nextNodeId: 'n2-mirror',
          },
          {
            id: 'c1-followup',
            text: 'Mine’s been steady—two hours on a planning call sounds intense though. Did you at least get things sorted?',
            styleLabel: 'React + Follow-up',
            feedback:
              'Strong choice: you answered his question briefly and picked up the detail he just offered.',
            isReasonable: true,
            nextNodeId: 'n2-followup',
          },
        ],
      },
      'n2-mirror': {
        id: 'n2-mirror',
        speaker: 'Ankit',
        text: 'Busy! I’m actually trying to wrap up work early on Friday because my sister is visiting from Jaipur.',
        choices: [
          {
            id: 'c2m-followup',
            text: 'Oh nice! Has she visited Mumbai before, or are you playing tour guide?',
            styleLabel: 'Follow-up',
            feedback: 'Great—you caught the detail about his sister visiting from Jaipur.',
            isReasonable: true,
            nextNodeId: 'n3-sister',
          },
          {
            id: 'c2m-switch',
            text: 'Nice. By the way, did you see the canteen changed the menu today?',
            styleLabel: 'Topic switch',
            feedback:
              'Changing topics works, though skipping his sister’s visit misses an easy warm thread.',
            isReasonable: false,
            nextNodeId: 'n3-canteen',
          },
        ],
      },
      'n2-followup': {
        id: 'n2-followup',
        speaker: 'Ankit',
        text: 'Mostly! Just glad it’s done. I’m hoping to wrap up early on Friday too—my sister is visiting from Jaipur.',
        choices: [
          {
            id: 'c2f-share-explore',
            text: 'Oh, nice! When my cousin visited last month we spent half the time just hunting for good street food. Do you have any plans lined up for her?',
            styleLabel: 'React + Share + Explore',
            feedback:
              'Warm and balanced: brief personal connection plus an open follow-up.',
            isReasonable: true,
            nextNodeId: 'n3-sister',
          },
          {
            id: 'c2f-interview',
            text: 'What does your sister do? How long is she staying? Where is she staying?',
            styleLabel: 'Rapid questions',
            feedback:
              'Three questions in a row can feel like an interrogation. One focused question works better.',
            isReasonable: false,
            nextNodeId: 'n3-short',
          },
        ],
      },
      'n3-sister': {
        id: 'n3-sister',
        speaker: 'Ankit',
        text: 'Definitely playing tour guide! She wants to see Marine Drive at sunset and try a proper Irani cafe.',
        choices: [
          {
            id: 'c3s-explore',
            text: 'Classic combo. Which Irani cafe are you thinking of taking her to?',
            styleLabel: 'Follow-up',
            feedback: 'Specific and fun—easy for him to answer and share preferences.',
            isReasonable: true,
            nextNodeId: 'n4-end-warm',
          },
          {
            id: 'c3s-share',
            text: 'Marine Drive at sunset never misses. Hope you both have a great weekend!',
            styleLabel: 'Warm close',
            feedback: 'Also a good option if lunch is wrapping up.',
            isReasonable: true,
            nextNodeId: 'n4-end-graceful',
          },
        ],
      },
      'n3-canteen': {
        id: 'n3-canteen',
        speaker: 'Ankit',
        text: 'Yeah, noticed the new pasta counter. Might try it tomorrow.',
        choices: [
          {
            id: 'c3c-recover',
            text: 'Let me know if it’s good. Also, going back to what you said—have fun with your sister visiting on Friday!',
            styleLabel: 'Graceful recovery',
            feedback: 'Nice recovery—circling back shows you were actually listening.',
            isReasonable: true,
            nextNodeId: 'n4-end-graceful',
          },
        ],
      },
      'n3-short': {
        id: 'n3-short',
        speaker: 'Ankit',
        text: 'She’s in architecture, staying till Sunday, just at my place.',
        stageNote: 'Notice how three rapid questions produced a brief, factual list.',
        choices: [
          {
            id: 'c3sh-slowdown',
            text: 'Got it—must be nice having her in town for the weekend. Hope you both get to unwind.',
            styleLabel: 'Ease off',
            feedback:
              'Good awareness: slowing down the pace keeps lunch relaxed.',
            isReasonable: true,
            nextNodeId: 'n4-end-graceful',
          },
        ],
      },
      'n4-end-warm': {
        id: 'n4-end-warm',
        speaker: 'Ankit',
        text: 'Probably Britannia or Kyani & Co—she’s obsessed with bun maska and chai. Thanks for asking, catch you after the afternoon sync!',
        isEnd: true,
        endSummary:
          'You built a natural, unhurried exchange by picking up Ankit’s details and mixing brief personal context with single, open follow-ups.',
      },
      'n4-end-graceful': {
        id: 'n4-end-graceful',
        speaker: 'Ankit',
        text: 'Thanks! Have a good rest of the afternoon—see you around.',
        isEnd: true,
        endSummary:
          'You kept the interaction warm and respected the natural pace of a lunch break.',
      },
    },
  },
  {
    id: 'conv-02-gym',
    lessonId: 'follow-up-questions',
    type: 'branching-conversation',
    contextTag: 'Gym',
    difficulty: 'standard',
    title: 'Talking to Someone at the Gym',
    setting: 'You are both refilling water bottles near the stretching area after a workout.',
    startNodeId: 'g1',
    nodes: {
      g1: {
        id: 'g1',
        speaker: 'Devika',
        text: 'Phew, those last sets of squats were rough today.',
        choices: [
          {
            id: 'g1-followup',
            text: 'Rough in a good way, or just one of those low-energy days?',
            styleLabel: 'Follow-up',
            feedback: 'Friendly and gives her room to say if she’s tired or in the zone.',
            isReasonable: true,
            nextNodeId: 'g2-energy',
          },
          {
            id: 'g1-share',
            text: 'Leg day always humbles me too. Are you training for anything specific or just staying consistent?',
            styleLabel: 'Share + Explore',
            feedback: 'Relatable and light—works well in a gym setting.',
            isReasonable: true,
            nextNodeId: 'g2-training',
          },
        ],
      },
      'g2-energy': {
        id: 'g2-energy',
        speaker: 'Devika',
        text: 'Honestly, just a low-energy day. Slept late after a late-night deploy at work.',
        stageNote: 'She mentioned feeling low-energy and tired.',
        choices: [
          {
            id: 'g2e-empathy',
            text: 'Respect for still showing up after a late deploy. Hope you get an early night tonight.',
            styleLabel: 'Warm acknowledgement',
            feedback:
              'Excellent reading of the room: she’s tired, so validating her effort without dragging her into a long chat is considerate.',
            isReasonable: true,
            nextNodeId: 'g3-tired-end',
          },
          {
            id: 'g2e-probe',
            text: 'What kind of tech stack do you work on? What went wrong in the deploy?',
            styleLabel: 'Deep work probe',
            feedback:
              'When someone just finished a workout and says they’re tired from work, interrogating them about a late deploy can feel draining.',
            isReasonable: false,
            nextNodeId: 'g3-brief',
          },
        ],
      },
      'g2-training': {
        id: 'g2-training',
        speaker: 'Devika',
        text: 'Mostly staying consistent, though I signed up for a 5K charity run next month with some friends.',
        choices: [
          {
            id: 'g2t-explore',
            text: 'Oh nice—is the 5K in the city? Have you guys started running together yet?',
            styleLabel: 'Follow-up',
            feedback: 'Stays nicely on the 5K with friends.',
            isReasonable: true,
            nextNodeId: 'g3-run',
          },
          {
            id: 'g2t-self',
            text: '5Ks are fun. I ran a 10K last year in 48 minutes.',
            styleLabel: 'Self-focus',
            feedback: 'Turns the moment into a comparison rather than exploring her plans.',
            isReasonable: false,
            nextNodeId: 'g3-brief',
          },
        ],
      },
      'g3-run': {
        id: 'g3-run',
        speaker: 'Devika',
        text: 'Yeah, along Worli Sea Face! We did our first practice jog on Sunday and spent more time talking than running.',
        choices: [
          {
            id: 'g3r-close',
            text: 'Honestly, that sounds like the best kind of Sunday run. Good luck with the prep—see you around!',
            styleLabel: 'Warm close',
            feedback: 'Leaves the conversation on a high, natural note without overstaying.',
            isReasonable: true,
            nextNodeId: 'g4-end',
          },
        ],
      },
      'g3-tired-end': {
        id: 'g3-tired-end',
        speaker: 'Devika',
        text: 'Thanks, definitely heading straight home to crash. Have a good workout!',
        isEnd: true,
        endSummary:
          'You noticed her low energy and wrapped up warmly instead of forcing a long conversation.',
      },
      'g3-brief': {
        id: 'g3-brief',
        speaker: 'Devika',
        text: 'Haha, yeah—anyway, gonna grab my bag and head out. See you!',
        choices: [
          {
            id: 'g3b-end',
            text: 'See you, have a good evening!',
            styleLabel: 'Graceful exit',
            feedback: 'Always let someone exit smoothly when they signal they are leaving.',
            isReasonable: true,
            nextNodeId: 'g4-end',
          },
        ],
      },
      'g4-end': {
        id: 'g4-end',
        speaker: 'Devika',
        text: 'You too—see you next session!',
        isEnd: true,
        endSummary:
          'Gym chats work best when they are light, attentive to energy levels, and easy to exit.',
      },
    },
  },
  {
    id: 'conv-03-gathering',
    lessonId: 'follow-up-questions',
    type: 'branching-conversation',
    contextTag: 'Social gathering',
    difficulty: 'challenging',
    title: 'Friend of a Friend at a Gathering',
    setting: 'You are at a friend’s birthday gathering and start talking with Siddharth near the snacks table.',
    startNodeId: 's1',
    nodes: {
      s1: {
        id: 's1',
        speaker: 'Siddharth',
        text: 'Hey! I’m Siddharth—I know Rhea from our college theatre club. How do you know her?',
        choices: [
          {
            id: 's1-answer-explore',
            text: 'I’m Sam—I work with Rhea! Wait, college theatre club? Did you act or work backstage?',
            styleLabel: 'Answer + Follow-up',
            feedback:
              'Great move: you answered his introductory question and immediately followed up on "college theatre club".',
            isReasonable: true,
            nextNodeId: 's2-theatre',
          },
          {
            id: 's1-answer-only',
            text: 'I’m Sam, I work with her.',
            styleLabel: 'Brief answer only',
            feedback:
              'Accurate, though without a follow-up or share, the ball drops awkwardly.',
            isReasonable: false,
            nextNodeId: 's2-awkward',
          },
        ],
      },
      's2-theatre': {
        id: 's2-theatre',
        speaker: 'Siddharth',
        text: 'Mostly backstage and lighting—though I got roped into playing a grumpy shopkeeper once when someone fell sick.',
        choices: [
          {
            id: 's2t-explore',
            text: 'Haha, how did the last-minute grumpy shopkeeper debut go?',
            styleLabel: 'Follow-up',
            feedback: 'Invites a fun story without putting pressure on him.',
            isReasonable: true,
            nextNodeId: 's3-story',
          },
          {
            id: 's2t-switch',
            text: 'Nice. So what do you do for work now?',
            styleLabel: 'Topic switch',
            feedback:
              'Switching to "what do you do?" right after a fun theatre anecdote loses momentum.',
            isReasonable: false,
            nextNodeId: 's3-work',
          },
        ],
      },
      's2-awkward': {
        id: 's2-awkward',
        speaker: 'Siddharth',
        text: 'Ah, cool! Nice meeting you.',
        choices: [
          {
            id: 's2a-recover',
            text: 'Likewise! You mentioned theatre club earlier—do you still do any theatre or was that just college?',
            styleLabel: 'Pick up earlier thread',
            feedback: 'Good save! Circling back to a detail he offered restarts the flow.',
            isReasonable: true,
            nextNodeId: 's3-story',
          },
        ],
      },
      's3-story': {
        id: 's3-story',
        speaker: 'Siddharth',
        text: 'Honestly, I forgot half my lines and just improvised yelling about onion prices—and the crowd loved it.',
        choices: [
          {
            id: 's3s-react-share',
            text: 'Improvising about onion prices is peak theatre! I once blanked during a school play and just started sweeping the stage for thirty seconds. Do you still catch plays around town?',
            styleLabel: 'React + Share + Explore',
            feedback:
              'Natural, warm, and reciprocal—you shared a relatable moment and asked a gentle follow-up.',
            isReasonable: true,
            nextNodeId: 's4-end-great',
          },
        ],
      },
      's3-work': {
        id: 's3-work',
        speaker: 'Siddharth',
        text: 'I’m a product manager at a logistics startup. What about you?',
        choices: [
          {
            id: 's3w-bridge',
            text: 'I’m in UX research. Funny enough, stage lighting and product work both sound like behind-the-scenes problem solving!',
            styleLabel: 'Warm bridge',
            feedback: 'Good recovery—connecting the two threads makes the chat feel cohesive.',
            isReasonable: true,
            nextNodeId: 's4-end-good',
          },
        ],
      },
      's4-end-great': {
        id: 's4-end-great',
        speaker: 'Siddharth',
        text: 'Sweeping the stage for thirty seconds is brilliant! Yeah, I still go to Prithvi Theatre whenever I can. Hey, let’s grab a drink and join the others.',
        isEnd: true,
        endSummary:
          'You turned a standard "how do you know the host?" opener into a memorable, two-way conversation.',
      },
      's4-end-good': {
        id: 's4-end-good',
        speaker: 'Siddharth',
        text: 'Haha, that’s actually a great way to put it! Good chatting with you, Sam.',
        isEnd: true,
        endSummary:
          'Even after a slight topic jump, bridging back to an earlier detail restored warmth.',
      },
    },
  },
];
