// R521-523. Keep the receipts from the full producer decodes and check
// a subset of the exact stereo frames here. Never sign a recording.
const hold=['lane','beacon-1','beacon-3','dark-2','dark-4','beam-2','beam-4','panel'];
export const samples={hold,lift:[],shallow:['tick-24'],'new-hold':hold,
  'new-lift':['tick-12','tick-16','tick-17'],'new-shallow':['tick-12','tick-24','clear']};
export const receipts={
  hold:'a14bab70773e16391044fff332171e794ddd8cfa04bb3386a34d2cbbade49ff1',
  lift:'2bb02008a788da4821815dd302619fbf270d2d6ca8f400ca7d170157c1daf7b9',
  shallow:'7f018791dce7e5a8624e2a8fd6f1d33d46f2211b23bc9faf0899845e19e84dde',
  'new-hold':'85e99df754716e443d5eb8509cb16ae92da39703140296be5257fdfa90a5321f',
  'new-lift':'cbbd8d8c4799e7bfb5fd682136288705ee705b23abd1b431c8b2df8aa971118a',
  'new-shallow':'0f812afda8ad0ac80d8622a5f5f7b6e87002f859c7327cbb02f2c012024763fd'
};
// Observations on the original source; the 8 mm run is expected to
// diverge. Do not certify a post-fix replay as the old recording.
export const original={
  hold:'17eb853f2b119a06e6bf5c5e0795afca5d95c2b770fee70d8bc6ce8dfd91a1d5',
  lift:'42b447d7a061ae8f2c695fde9fb506209fb388bd9525a5d50e6adee3a5b36ae6',
  shallow:'91d82e7e8228ece4478e7d09b0d94cfa86d144904aa17c9d265599f949c222c0'
};
