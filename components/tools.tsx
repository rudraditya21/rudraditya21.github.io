import SectionHeading from '@/components/section-heading'

const stack = [
  {
    category: 'Languages',
    tools: [
      'Python', 'Rust', 'C', 'C++', 'Go', 'Java', 'JavaScript', 'TypeScript',
      'Perl', 'SQL', 'Bash', 'Dart', 'Erlang', 'Assembly',
    ],
  },
  {
    category: 'Applications & Runtime',
    tools: ['Next.js', 'React', 'Flutter', 'Bun', 'Tokio', 'LLVM', 'WASM', 'HTML', 'CSS'],
  },
  {
    category: 'Systems & Networking',
    tools: ['QUIC', 'HTTP/3', 'GraphQL', 'Linux', 'eBPF', 'nftables', 'XDP', 'netfilter', 'tc', 'perf', 'ftrace', 'bpftrace', 'kprobes'],
  },
  {
    category: 'Data, Infra & Observability',
    tools: ['NATS', 'Kafka', 'Redis', 'ZeroMQ', 'PostgreSQL', 'ClickHouse', 'MongoDB', 'MinIO', 'Docker', 'Podman', 'Kubernetes', 'Cilium', 'AWS', 'SearxNG', 'Prometheus', 'Grafana', 'OpenTelemetry'],
  },
  {
    category: 'AI & Research',
    tools: ['PyTorch', 'TensorFlow', 'JAX', 'LangChain', 'LangGraph', 'Claude', 'Codex'],
  },
]

function StackRow({ item }: { item: typeof stack[0] }) {
  return (
    <div className="grid grid-cols-[210px_minmax(0,1fr)] gap-9 border-b border-line py-5 max-[860px]:grid-cols-[165px_minmax(0,1fr)] max-[860px]:gap-6 max-sm:grid-cols-1 max-sm:gap-[7px] max-sm:py-[17px]">
      <h3 className="mt-0.5 text-[13px] font-medium text-[#d5d1ca]">{item.category}</h3>
      <p className="m-0 text-xs leading-[1.75] text-muted">{item.tools.join(' · ')}</p>
    </div>
  )
}

export default function Tools() {
  return (
    <section id="stack" className="py-24 max-sm:py-[78px]" aria-labelledby="stack-title">
      <SectionHeading id="stack-title">Stack</SectionHeading>
      <div className="border-t border-line">
        {stack.map((item) => (
          <StackRow key={item.category} item={item} />
        ))}
      </div>
    </section>
  )
}
