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
    <div className="stack-row">
      <h3>{item.category}</h3>
      <p className="stack-list">{item.tools.join(' · ')}</p>
    </div>
  )
}

export default function Tools() {
  return (
    <section id="stack" className="content-section" aria-labelledby="stack-title">
      <div className="section-heading">
        <h2 id="stack-title">Stack</h2>
      </div>
      <div className="stack-table">
        {stack.map((item) => (
          <StackRow key={item.category} item={item} />
        ))}
      </div>
    </section>
  )
}
