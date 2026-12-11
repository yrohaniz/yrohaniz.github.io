import { profile } from './profile';
import { vesicleProject } from './vesicle';

interface Publication {
  title: string;
  authors: readonly string[];
  journal: string;
  volume: number;
  issue: number;
  pages: string;
  year: number;
  url: string;
  projectPath?: string;
  source?: { url: string; label: string };
  distinction?: string;
}

export const portfolioAuthor = 'Y. Rohanizadegan';
export const bestPaperAward = 'Canadian Journal of Physics Best Paper Award';
export const biofilmRepo = `${profile.github}/Cellulolytic_Biofilms_Simulation_2d`;
export const conductanceRepo = `${profile.github}/Conductance-Code`;

export const vesiclePublication = {
  title: 'Neural-network-based solver for vesicle shapes predicted by the Helfrich model',
  authors: [portfolioAuthor, 'H. Li', 'J. Z. Y. Chen'],
  journal: 'Soft Matter',
  volume: 20,
  issue: 27,
  pages: '5359–5366',
  year: 2024,
  url: 'https://doi.org/10.1039/D4SM00482E',
  projectPath: vesicleProject.path,
  source: { url: vesicleProject.repo, label: 'Solver code on GitHub' },
} satisfies Publication;

export const publications: readonly Publication[] = [
  vesiclePublication,
  {
    title: 'Discrete attachment to a cellulolytic biofilm modeled by an Itô stochastic differential equation',
    authors: [portfolioAuthor, 'S. Sonner', 'H. J. Eberl'],
    journal: 'Mathematical Biosciences and Engineering',
    volume: 17,
    issue: 3,
    pages: '2236–2271',
    year: 2020,
    url: 'https://doi.org/10.3934/mbe.2020119',
    source: { url: biofilmRepo, label: 'Related biofilm code on GitHub' },
  },
  {
    title: 'Three-Dimensional Wiring for Extensible Quantum Computing: The Quantum Socket',
    authors: [
      'J. H. Béjanin', 'T. G. McConkey', 'J. R. Rinehart', 'C. T. Earnest',
      'C. R. H. McRae', 'D. Shiri', 'J. D. Bateman', portfolioAuthor, 'B. Penava',
      'P. Breul', 'S. Royak', 'M. Zapatka', 'A. G. Fowler', 'M. Mariantoni',
    ],
    journal: 'Physical Review Applied',
    volume: 6,
    issue: 4,
    pages: '044010',
    year: 2016,
    url: 'https://doi.org/10.1103/PhysRevApplied.6.044010',
  },
  {
    title: 'The effect of quasiparticle-self-energy on Cd₂Re₂O₇ superconductor',
    authors: ['F. S. Razavi', portfolioAuthor, 'M. Hajialamdari', 'M. Reedyk', 'R. K. Kremer', 'B. Mitrović'],
    journal: 'Canadian Journal of Physics',
    volume: 93,
    issue: 12,
    pages: '1646–1650',
    year: 2015,
    url: 'https://doi.org/10.1139/cjp-2015-0173',
    source: { url: conductanceRepo, label: 'Related conductance code on GitHub' },
    distinction: `${bestPaperAward}, 2015`,
  },
];

// Confirm the current editorial status with the author before deployment.
export const manuscript = {
  title: 'Morphologies and Helfrich Energies of Vesicles Confined by Hard Walls',
  authors: [portfolioAuthor, 'J. Z. Y. Chen'],
  status: 'Manuscript under peer review.',
};
