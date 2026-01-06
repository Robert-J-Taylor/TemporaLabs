'use client';

export default function DesignSystemPage() {
  const colors = [
    { name: 'tem-dark-1', value: '#0B1524', usage: 'Primary dark background' },
    { name: 'tem-dark-2', value: '#142536', usage: 'Secondary dark background' },
    { name: 'tem-dark-3', value: '#1C3244', usage: 'Tertiary dark background' },
    { name: 'tem-accent', value: '#13C7C4', usage: 'Primary accent color' },
    { name: 'tem-accent-soft', value: '#55D5D1', usage: 'Soft accent variant' },
    { name: 'tem-accent-deep', value: '#267B87', usage: 'Deep accent variant' },
    { name: 'tem-neutral-light', value: '#E1E7EA', usage: 'Light neutral background' },
    { name: 'tem-neutral-muted', value: '#8DA7B3', usage: 'Muted text/UI elements' },
  ];

  return (
    <div className="min-h-screen bg-tem-dark-1 text-white p-8 md:p-12">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Header */}
        <div>
          <h1 className="text-5xl font-bold mb-4">Tempora Labs Design System</h1>
          <p className="text-tem-neutral-muted text-lg">
            Complete reference for colors, typography, and component standards
          </p>
        </div>

        {/* Color Swatches */}
        <section>
          <h2 className="text-3xl font-semibold mb-8">Color Palette</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {colors.map((color) => (
              <div
                key={color.name}
                className="bg-tem-dark-2 rounded-xl2 p-6 border border-tem-dark-3"
              >
                <div
                  className="w-full h-24 rounded-lg mb-4"
                  style={{ backgroundColor: color.value }}
                />
                <div className="font-mono text-sm text-tem-accent mb-1">{color.name}</div>
                <div className="font-mono text-xs text-tem-neutral-muted mb-2">{color.value}</div>
                <div className="text-sm text-tem-neutral-muted">{color.usage}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Gradients */}
        <section>
          <h2 className="text-3xl font-semibold mb-8">Gradients</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-tem-dark-2 rounded-xl2 p-6 border border-tem-dark-3">
              <div className="bg-tem-hero w-full h-32 rounded-lg mb-4" />
              <div className="font-mono text-sm text-tem-accent">bg-tem-hero</div>
              <div className="text-sm text-tem-neutral-muted mt-2">Hero section background</div>
            </div>
            <div className="bg-tem-dark-2 rounded-xl2 p-6 border border-tem-dark-3">
              <div className="bg-tem-light w-full h-32 rounded-lg mb-4" />
              <div className="font-mono text-sm text-tem-accent">bg-tem-light</div>
              <div className="text-sm text-tem-neutral-muted mt-2">Light section background</div>
            </div>
            <div className="bg-tem-dark-2 rounded-xl2 p-6 border border-tem-dark-3">
              <div className="bg-tem-accent-gradient w-full h-32 rounded-lg mb-4" />
              <div className="font-mono text-sm text-tem-accent">bg-tem-accent-gradient</div>
              <div className="text-sm text-tem-neutral-muted mt-2">Accent gradient</div>
            </div>
          </div>
        </section>

        {/* Typography */}
        <section>
          <h2 className="text-3xl font-semibold mb-8">Typography</h2>
          <div className="bg-tem-dark-2 rounded-xl2 p-8 border border-tem-dark-3 space-y-6">
            <div>
              <div className="font-mono text-sm text-tem-accent mb-2">Plus Jakarta Sans (Primary)</div>
              <h1 className="text-5xl font-bold">Heading 1</h1>
              <h2 className="text-4xl font-semibold mt-4">Heading 2</h2>
              <h3 className="text-3xl font-semibold mt-4">Heading 3</h3>
              <h4 className="text-2xl font-semibold mt-4">Heading 4</h4>
              <p className="text-lg mt-4 text-tem-neutral-muted">
                Body text using Plus Jakarta Sans for all UI, headings, and body content.
              </p>
            </div>
            <div className="pt-6 border-t border-tem-dark-3">
              <div className="font-mono text-sm text-tem-accent mb-2">IBM Plex Mono (Technical)</div>
              <div className="font-mono text-base">
                <div className="text-tem-accent">0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb</div>
                <div className="text-tem-neutral-muted mt-2">Agent Log: [2024-01-15 10:23:45] Execution successful</div>
                <div className="text-white mt-2">const vault = new VaultContract(address);</div>
              </div>
            </div>
          </div>
        </section>

        {/* Component Previews */}
        <section>
          <h2 className="text-3xl font-semibold mb-8">Component Previews</h2>
          
          {/* Button Examples */}
          <div className="bg-tem-dark-2 rounded-xl2 p-8 border border-tem-dark-3 mb-6">
            <h3 className="text-xl font-semibold mb-4">Buttons</h3>
            <div className="flex flex-wrap gap-4">
              <button className="px-6 py-3 bg-tem-accent text-tem-dark-1 font-semibold rounded-lg shadow-tem-glow hover:bg-tem-accent-soft transition-colors">
                Primary Accent
              </button>
              <button className="px-6 py-3 bg-tem-accent-gradient text-tem-dark-1 font-semibold rounded-lg shadow-tem-glow hover:opacity-90 transition-opacity">
                Gradient Button
              </button>
              <button className="px-6 py-3 border-2 border-tem-accent text-tem-accent font-semibold rounded-lg hover:bg-tem-accent/10 transition-colors">
                Outline Button
              </button>
            </div>
          </div>

          {/* Card Examples */}
          <div className="bg-tem-dark-2 rounded-xl2 p-8 border border-tem-dark-3 mb-6">
            <h3 className="text-xl font-semibold mb-4">Cards (Light Section)</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white rounded-xl2 p-6">
                <div className="text-tem-dark-1 font-semibold mb-2">White Card</div>
                <div className="text-tem-neutral-muted text-sm">Light section card</div>
              </div>
              <div className="bg-tem-accent-deep rounded-xl2 p-6">
                <div className="text-white font-semibold mb-2">Accent Deep Card</div>
                <div className="text-tem-neutral-light text-sm">Accent variant</div>
              </div>
              <div className="bg-tem-accent-soft rounded-xl2 p-6">
                <div className="text-tem-dark-1 font-semibold mb-2">Accent Soft Card</div>
                <div className="text-tem-dark-3 text-sm">Soft variant</div>
              </div>
            </div>
          </div>

          {/* Stat Card Example */}
          <div className="bg-tem-dark-2 rounded-xl2 p-8 border border-tem-dark-3">
            <h3 className="text-xl font-semibold mb-4">Stat Card</h3>
            <div className="bg-tem-dark-3 rounded-xl2 p-6 border border-tem-accent/20">
              <div className="text-tem-accent font-mono text-sm mb-2">Total Assets</div>
              <div className="text-4xl font-bold mb-1">$2.4B</div>
              <div className="text-tem-neutral-muted text-sm">+12.5% from last month</div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}




