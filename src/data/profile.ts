interface Profile {
  github: string;
  cvPath: string;
  cvApproved: boolean;
  googleScholar: string | null;
  linkedIn: string | null;
}

export const profile: Profile = {
  github: 'https://github.com/yrohaniz',
  cvPath: '/cv/Yousef_Rohanizadegan_CV.pdf',
  cvApproved: true,
  googleScholar: 'https://scholar.google.com/citations?user=aBWh6scAAAAJ&hl=en',
  linkedIn: 'https://www.linkedin.com/in/yousefrohanizadegan/',
};
