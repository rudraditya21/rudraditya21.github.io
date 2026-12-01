import SectionHeading from '@/components/section-heading'

export type Project = {
  name: string
  description: string
  stack: string[]
  github?: string
  live?: string
}

function GithubIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.86c-2.78.6-3.37-1.18-3.37-1.18-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.35 1.09 2.92.83.09-.65.35-1.09.64-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02A9.6 9.6 0 0 1 12 6.84a9.6 9.6 0 0 1 2.5.34c1.91-1.3 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.86v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
    </svg>
  )
}

const data: Record<string, Project[]> = {
  Projects: [
    {
      name: 'DockUI',
      description: 'Terminal dashboard for everyday Docker management.',
      stack: ['Rust', 'Docker', 'TUI'],
      github: 'https://github.com/rudraditya21/dockui',
    },
    {
      name: 'Devops.Scripts',
      description: 'Production-grade DevOps automation organized by domain.',
      stack: ['DevOps', 'Automation'],
      github: 'https://github.com/rudraditya21/devops.scripts',
    },
  ],
  Products: [
    {
      name: 'Gymm',
      description: 'Workout tracker for sessions, routines, history, and backups.',
      stack: ['Flutter', 'Dart', 'Riverpod', 'Hive'],
      github: 'https://github.com/rudraditya21/gymm',
    },
    {
      name: 'Grind',
      description: 'Social accountability app for routines, streaks, and progress.',
      stack: ['Flutter', 'Dart', 'Hive', 'fl_chart'],
      github: 'https://github.com/rudraditya21/grind',
    },
    {
      name: 'Glyph',
      description: 'Open-source visual workflow and diagram editor.',
      stack: ['Next.js', 'Canvas'],
      github: 'https://github.com/rudraditya21/glyph',
    },
    {
      name: 'Texedo',
      description: 'Local open-source LaTeX editor inspired by Overleaf.',
      stack: ['Next.js', 'Postgres', 'MinIO'],
      github: 'https://github.com/rudraditya21/texedo',
    },
  ],
  Experiments: [
    {
      name: '16bit.cpu',
      description: 'Custom 16-bit CPU emulator with a tiny assembler.',
      stack: ['C'],
      github: 'https://github.com/rudraditya21/16bit.cpu',
    },
    {
      name: 'rustchain',
      description: 'Minimal Rust blockchain node with P2P sync, RPC, and CLI.',
      stack: ['Rust', 'Tokio', 'Axum', 'sled'],
      github: 'https://github.com/rudraditya21/rustchain',
    },
    {
      name: 'Aegis',
      description: 'High-performance Rust firewall and intrusion detection system.',
      stack: ['Rust'],
      github: 'https://github.com/rudraditya21/aegis',
    },
    {
      name: '8051',
      description: 'MCS-51 microcontroller implementation in SystemVerilog.',
      stack: ['SystemVerilog', 'Verilator'],
      github: 'https://github.com/rudraditya21/8051',
    },
    {
      name: 'Lattice',
      description: 'Scientific language for reproducible numerical workflows.',
      stack: ['C', 'OpenCL', 'CUDA', 'Metal'],
      github: 'https://github.com/rudraditya21/lattice',
    },
    {
      name: 'Moonlight',
      description: 'Modular Rust security framework with a deterministic control plane.',
      stack: ['Rust'],
      github: 'https://github.com/rudraditya21/moonlight',
    },
  ],
  'Machine Learning': [
    {
      name: 'ViT-PyTorch',
      description: 'Vision Transformer implemented from scratch in PyTorch.',
      stack: ['PyTorch', 'Python'],
      github: 'https://github.com/rudraditya21/vit-pytorch',
    },
    {
      name: 'AlexNet.CPP',
      description: 'C++17 AlexNet inference engine with custom tensor operations.',
      stack: ['C++', 'OpenMP'],
      github: 'https://github.com/rudraditya21/alexnet.cpp',
    },
    {
      name: 'minAlphaFold2',
      description: 'Compact educational AlphaFold2-style implementation.',
      stack: ['Python', 'PyTorch'],
      github: 'https://github.com/rudraditya21/minAlphaFold2',
    },
    {
      name: 'JAX-CNN-Examples',
      description: 'Minimal JAX CNN model zoo with broad dataset support.',
      stack: ['JAX', 'Python'],
      github: 'https://github.com/rudraditya21/jax-cnn-examples',
    },
  ],
  'For Fun': [
    {
      name: 'Sudoku',
      description: 'Interactive Sudoku solver.',
      stack: ['Next.js', 'TypeScript', 'TailwindCSS'],
      github: 'https://github.com/rudraditya21/sudoku',
      live: 'https://rudraditya21.github.io/sudoku/',
    },
    {
      name: 'Typy',
      description: 'Desktop mechanical keyboard with sound.',
      stack: ['Next.js', 'TypeScript', 'TailwindCSS'],
      github: 'https://github.com/rudraditya21/typy',
      live: 'https://rudraditya21.github.io/typy/',
    },
    {
      name: 'Tipsy Type',
      description: 'Desktop typing test with live stats and an animated keyboard.',
      stack: ['Next.js', 'TypeScript', 'TailwindCSS'],
      github: 'https://github.com/rudraditya21/tipsy-type',
      live: 'https://rudraditya21.github.io/tipsy-type/',
    },
  ],
}

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="grid grid-cols-[42px_minmax(0,1fr)] items-center gap-[15px] rounded-xl px-3.5 py-3 transition-colors hover:bg-surface max-sm:px-2">
      {project.github ? (
        <a
          className="grid size-[42px] place-items-center rounded-[10px] border border-line bg-surface-raised text-[#d4d1ca] transition-colors hover:border-line-bright hover:bg-[#1d1d19] hover:text-foreground"
          href={project.github}
          target="_blank"
          rel="noreferrer"
          aria-label={`${project.name} on GitHub`}
          title={`${project.name} on GitHub`}
        >
          <GithubIcon />
        </a>
      ) : (
        <span className="grid size-[42px] place-items-center rounded-[10px] border border-line bg-surface-raised text-[9px] font-semibold uppercase tracking-[.08em] text-faint" aria-label="Coming soon">Soon</span>
      )}
      <div className="min-w-0">
        <h3 className="m-0 text-sm font-medium leading-[1.3] tracking-[-.025em]">{project.name}</h3>
        <p className="mt-0.5 overflow-hidden text-ellipsis whitespace-nowrap text-xs leading-[1.4] text-muted">{project.description}</p>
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
          <div className="mb-4 flex items-baseline justify-between">
            <h3 className="m-0 text-xs font-medium uppercase tracking-[.12em] text-[#d4d1ca]">{category}</h3>
            <span className="text-[11px] text-faint">{String(projects.length).padStart(2, '0')}</span>
          </div>
          <div className="grid grid-cols-2 gap-x-[26px] gap-y-1.5 max-sm:grid-cols-1">
            {projects.map((project) => <ProjectCard key={project.name} project={project} />)}
          </div>
        </div>
      ))}
    </section>
  )
}
