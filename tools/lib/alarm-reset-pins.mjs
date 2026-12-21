// R517. Hash of each complete decoder's EVIDENCE line, including
// its final newline. Each line includes every raw and encoded file.
// These are the extra pairs decoded independently in --samples mode.
export const samples={
  hold:['silence-last','silence-10','wrong-silence','reset-last','reset-10','reset-off'],
  retake:['silence-10','reset-4','reset-banked','reset-return','reset-last','reset-off'],
  mirror:['silence-last','silence-10','reset-banked','reset-return','reset-last','reset-off']
};
export const receipts={
  'old-hold':'39ef247e55707f4ac53f4fa67d1f717a7b4609766ee1245756cc604e0b2aa50f',
  'old-retake':'ef8b35b78c6a7a9278535cbeab68af044fc08e9cab5bb07267136f7fe6b03690',
  hold:'3ff4d7671cbd0eee4bc1d32fce0a4a374c0494c38eef51a509e07a3772c99394',
  retake:'9cf368a4f5f3311092f3be42d3a52a83d33284e817976c0721ed3d1fb43bc5ba',
  mirror:'f0542079aa507c5b8a128f38c7bfa27d8e491dcc47dc991b251015a2d36f95fd'
};
