import SectionHeading from '@/components/section-heading'

export type Project = {
  name: string
  description: string
  github?: string
}

function GithubIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.86c-2.78.6-3.37-1.18-3.37-1.18-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.35 1.09 2.92.83.09-.65.35-1.09.64-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02A9.6 9.6 0 0 1 12 6.84a9.6 9.6 0 0 1 2.5.34c1.91-1.3 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.86v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
    </svg>
  )
}

const data: Record<string, Project[]> = {
  Featured: [
    {
      name: 'DockUI',
      description: 'Terminal dashboard for everyday Docker management.',
      github: 'https://github.com/rudraditya21/dockui',
    },
    {
      name: 'Devops.Scripts',
      description: 'Production-grade DevOps automation organized by domain.',
      github: 'https://github.com/rudraditya21/devops.scripts',
    },
    {
      name: 'rustchain',
      description: 'Minimal Rust blockchain node with P2P sync, RPC, and CLI.',
      github: 'https://github.com/rudraditya21/rustchain',
    },
    {
      name: 'Aegis',
      description: 'High-performance Rust firewall and intrusion detection system.',
      github: 'https://github.com/rudraditya21/aegis',
    },
  ],
  Products: [
    {
      name: 'Gymm',
      description: 'Workout tracker for sessions, routines, history, and backups.',
      github: 'https://github.com/rudraditya21/gymm',
    },
    {
      name: 'Grind',
      description: 'Social accountability app for routines, streaks, and progress.',
      github: 'https://github.com/rudraditya21/grind',
    },
    {
      name: 'Glyph',
      description: 'Open-source visual workflow and diagram editor.',
      github: 'https://github.com/rudraditya21/glyph',
    },
    {
      name: 'Texedo',
      description: 'Local open-source LaTeX editor inspired by Overleaf.',
      github: 'https://github.com/rudraditya21/texedo',
    },
  ],
  Experiments: [
    {
      name: '16bit.cpu',
      description: 'Custom 16-bit CPU emulator with a tiny assembler.',
      github: 'https://github.com/rudraditya21/16bit.cpu',
    },
    {
      name: '8051',
      description: 'MCS-51 microcontroller implementation in SystemVerilog.',
      github: 'https://github.com/rudraditya21/8051',
    },
    {
      name: 'Lattice',
      description: 'Scientific language for reproducible numerical workflows.',
      github: 'https://github.com/rudraditya21/lattice',
    },
    {
      name: 'Moonlight',
      description: 'Modular Rust security framework with a deterministic control plane.',
      github: 'https://github.com/rudraditya21/moonlight',
    },
  ],
  'Machine Learning': [
    {
      name: 'ViT-PyTorch',
      description: 'Vision Transformer implemented from scratch in PyTorch.',
      github: 'https://github.com/rudraditya21/vit-pytorch',
    },
    {
      name: 'AlexNet.CPP',
      description: 'C++17 AlexNet inference engine with custom tensor operations.',
      github: 'https://github.com/rudraditya21/alexnet.cpp',
    },
    {
      name: 'minAlphaFold2',
      description: 'Compact educational AlphaFold2-style implementation.',
      github: 'https://github.com/rudraditya21/minAlphaFold2',
    },
    {
      name: 'JAX-CNN-Examples',
      description: 'Minimal JAX CNN model zoo with broad dataset support.',
      github: 'https://github.com/rudraditya21/jax-cnn-examples',
    },
  ],
  'For Fun': [
    {
      name: 'Sudoku',
      description: 'Interactive Sudoku solver.',
      github: 'https://github.com/rudraditya21/sudoku',
    },
    {
      name: 'Typy',
      description: 'Desktop mechanical keyboard with sound.',
      github: 'https://github.com/rudraditya21/typy',
    },
    {
      name: 'Tipsy Type',
      description: 'Desktop typing test with live stats and an animated keyboard.',
      github: 'https://github.com/rudraditya21/tipsy-type',
    },
  ],
}

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="grid grid-cols-[42px_minmax(0,1fr)] items-center gap-[15px] rounded-xl border border-transparent px-3.5 py-3 transition-[transform,background-color,border-color] duration-150 hover:border-line hover:bg-surface active:scale-[.99] max-sm:px-2">
      {project.github ? (
        <a
          className="grid size-[42px] place-items-center rounded-[10px] border border-line bg-surface-raised text-[#d4d1ca] transition-[transform,background-color,border-color,color] duration-150 hover:border-line-bright hover:bg-[#1d1d19] hover:text-foreground active:scale-[.96]"
          href={project.github}
          target="_blank"
          rel="noreferrer"
          aria-label={`${project.name} on GitHub`}
          title={`${project.name} on GitHub`}
        >
          <GithubIcon />
        </a>
      ) : (
        <span className="grid size-[42px] place-items-center rounded-[10px] border border-line bg-surface-raised text-xs font-semibold uppercase tracking-[.08em] text-faint" aria-label="Coming soon">Soon</span>
      )}
      <div className="min-w-0">
        <h3 className="m-0 text-sm font-medium leading-[1.3] tracking-[-.025em]">{project.name}</h3>
        <p className="mt-0.5 line-clamp-2 text-sm leading-[1.4] text-muted sm:line-clamp-1">{project.description}</p>
      </div>
    </article>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="py-24 max-sm:py-[78px]" aria-labelledby="projects-title">
      <SectionHeading id="projects-title">Projects</SectionHeading>
      {Object.entries(data).map(([category, projects]) => (
        <div className="mt-12 first:mt-0" key={category}>
          <div className="mb-4 flex items-baseline">
            <h3 className="m-0 text-xs font-medium uppercase tracking-[.12em] text-[#d4d1ca]">{category}</h3>
          </div>
          <div className="grid grid-cols-2 gap-x-[26px] gap-y-1.5 max-sm:grid-cols-1">
            {projects.map((project) => <ProjectCard key={project.name} project={project} />)}
          </div>
        </div>
      ))}
    </section>
  )
}
