import {
  AlertCircle,
  Check,
  ChevronDown,
  Film,
  ImagePlus,
  Loader2,
  Plus,
  Radio,
  Send,
  Sparkles,
  UploadCloud,
  X,
} from "lucide-react";
import React, { useMemo, useState } from "react";

const defaultBrands = [
  "theinsuranceboss",
  "thelifeinsuranceboss",
  "quickcoverageinsurance",
  "raemarketingservices",
];

const networks = [
  { id: "x", name: "X (Twitter)", limit: 280 },
  { id: "facebook", name: "Facebook", limit: 63206 },
  { id: "instagram", name: "Instagram", limit: 2200 },
  { id: "tiktok", name: "TikTok", limit: 2200 },
  { id: "linkedin", name: "LinkedIn", limit: 3000 },
  { id: "youtube", name: "YouTube", limit: 5000 },
];

const webhookUrl = "https://TU-VPS.com/webhook/social-publish";

function App() {
  const [brands, setBrands] = useState(defaultBrands);
  const [selectedBrands, setSelectedBrands] = useState(defaultBrands.slice(0, 2));
  const [selectedNetwork, setSelectedNetwork] = useState("instagram");
  const [enabledNetworks, setEnabledNetworks] = useState(["instagram", "facebook", "linkedin"]);
  const [message, setMessage] = useState(
    "Nueva campana lista para salir: cobertura clara, contenido consistente y seguimiento inteligente para cada perfil de marca.",
  );
  const [files, setFiles] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newAccountName, setNewAccountName] = useState("");
  const [status, setStatus] = useState({ type: "idle", text: "Payload listo para n8n" });
  const [isPublishing, setIsPublishing] = useState(false);

  const activeNetwork = networks.find((network) => network.id === selectedNetwork) ?? networks[0];
  const remaining = activeNetwork.limit - message.length;

  const payload = useMemo(
    () => ({
      source: "noir-social-command",
      brands: selectedBrands,
      networks: enabledNetworks,
      selectedNetwork,
      content: {
        text: message,
        characterCount: message.length,
        activeLimit: activeNetwork.limit,
      },
      media: files.map((file) => ({
        name: file.name,
        type: file.type,
        size: file.size,
      })),
      publishMode: "now",
      createdAt: new Date().toISOString(),
    }),
    [activeNetwork.limit, enabledNetworks, files, message, selectedBrands, selectedNetwork],
  );

  function toggleBrand(brand) {
    setSelectedBrands((current) =>
      current.includes(brand) ? current.filter((item) => item !== brand) : [...current, brand],
    );
  }

  function toggleNetwork(id) {
    setEnabledNetworks((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
    setSelectedNetwork(id);
  }

  function addAccount(event) {
    event.preventDefault();
    const cleanName = newAccountName.trim().replace(/^@/, "");
    if (!cleanName || brands.includes(cleanName)) return;
    setBrands((current) => [...current, cleanName]);
    setSelectedBrands((current) => [...current, cleanName]);
    setNewAccountName("");
    setIsModalOpen(false);
  }

  async function publishNow() {
    if (!selectedBrands.length || !enabledNetworks.length || !message.trim()) {
      setStatus({ type: "error", text: "Selecciona marca, red y contenido antes de publicar." });
      return;
    }

    setIsPublishing(true);
    setStatus({ type: "pending", text: "Enviando JSON al webhook..." });

    try {
      const response = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) throw new Error(`Webhook respondio ${response.status}`);
      setStatus({ type: "success", text: "Publicado: n8n recibio el payload." });
    } catch (error) {
      setStatus({
        type: "error",
        text: `No se pudo contactar el webhook. Revisa la URL en App.jsx. ${error.message}`,
      });
    } finally {
      setIsPublishing(false);
    }
  }

  return (
    <main className="min-h-screen overflow-hidden bg-noir text-stone-100">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_22%_12%,rgba(214,168,79,0.16),transparent_32%),linear-gradient(135deg,rgba(255,255,255,0.08),transparent_34%)]" />
      <div className="relative mx-auto grid min-h-screen max-w-7xl gap-5 px-4 py-5 lg:grid-cols-[320px_minmax(0,1fr)] lg:px-6">
        <aside className="glass-panel gold-ring rounded-lg p-5">
          <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.34em] text-ember">Command</p>
              <h1 className="mt-2 text-2xl font-semibold tracking-tight">Noir Social</h1>
            </div>
            <div className="grid h-12 w-12 place-items-center rounded-lg border border-amberline bg-ember/10 text-ember">
              <Radio size={22} />
            </div>
          </div>

          <section className="mt-6">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-stone-400">Marcas</h2>
              <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                className="inline-flex items-center gap-2 rounded-md border border-amberline px-3 py-2 text-sm text-ember transition hover:bg-ember hover:text-black"
              >
                <Plus size={16} />
                Añadir
              </button>
            </div>

            <div className="mt-4 rounded-lg border border-white/10 bg-black/35 p-3">
              <button className="flex w-full items-center justify-between text-left text-sm text-stone-300" type="button">
                Selector de Marca
                <ChevronDown size={16} className="text-ember" />
              </button>
              <div className="mt-3 grid gap-2">
                {brands.map((brand) => (
                  <button
                    key={brand}
                    type="button"
                    onClick={() => toggleBrand(brand)}
                    className={`flex items-center justify-between rounded-md border px-3 py-2 text-left text-sm transition ${
                      selectedBrands.includes(brand)
                        ? "border-amberline bg-ember/12 text-ember"
                        : "border-white/10 bg-white/[0.03] text-stone-300 hover:border-white/25"
                    }`}
                  >
                    <span>@{brand}</span>
                    {selectedBrands.includes(brand) && <Check size={16} />}
                  </button>
                ))}
              </div>
            </div>
          </section>

          <section className="mt-6">
            <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-stone-400">Redes</h2>
            <div className="mt-4 grid gap-2">
              {networks.map((network) => {
                const enabled = enabledNetworks.includes(network.id);
                return (
                  <button
                    key={network.id}
                    type="button"
                    onClick={() => toggleNetwork(network.id)}
                    className="flex items-center justify-between rounded-lg border border-white/10 bg-black/35 px-3 py-3 text-left transition hover:border-amberline"
                  >
                    <span>
                      <span className="block text-sm font-semibold">{network.name}</span>
                      <span className="text-xs text-stone-500">{network.limit.toLocaleString()} chars</span>
                    </span>
                    <span
                      className={`flex h-7 w-12 items-center rounded-full border p-1 transition ${
                        enabled ? "border-ember bg-ember/25" : "border-white/15 bg-white/5"
                      }`}
                    >
                      <span
                        className={`h-5 w-5 rounded-full transition ${
                          enabled ? "translate-x-5 bg-ember" : "bg-stone-500"
                        }`}
                      />
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        </aside>

        <section className="grid gap-5">
          <header className="glass-panel rounded-lg p-5 lg:p-6">
            <div className="flex flex-col gap-5 xl:flex-row xl:items-end xl:justify-between">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.38em] text-ember">Marketing ops</p>
                <h2 className="mt-3 text-4xl font-semibold tracking-tight text-white md:text-5xl">
                  Centro de mando para publicar en todas tus marcas.
                </h2>
                <p className="mt-4 text-sm leading-6 text-stone-400">
                  Compón, valida límites, adjunta creativos y dispara un JSON directo a tu webhook de n8n.
                </p>
              </div>
              <button
                type="button"
                onClick={publishNow}
                disabled={isPublishing}
                className="inline-flex min-h-12 items-center justify-center gap-3 rounded-lg bg-ember px-6 font-semibold text-black shadow-ember transition hover:bg-amber-300 disabled:cursor-wait disabled:opacity-70"
              >
                {isPublishing ? <Loader2 className="animate-spin" size={18} /> : <Send size={18} />}
                Publicar Ahora
              </button>
            </div>
          </header>

          <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_360px]">
            <section className="glass-panel rounded-lg p-5 lg:p-6">
              <div className="flex flex-col gap-3 border-b border-white/10 pb-5 md:flex-row md:items-center md:justify-between">
                <div>
                  <h3 className="text-xl font-semibold">Compositor de Post</h3>
                  <p className="mt-1 text-sm text-stone-500">Límite activo: {activeNetwork.name}</p>
                </div>
                <div className={`rounded-full px-3 py-1 text-sm ${remaining < 0 ? "bg-red-500/15 text-red-300" : "bg-emerald-400/10 text-emerald-300"}`}>
                  {remaining.toLocaleString()} caracteres restantes
                </div>
              </div>

              <textarea
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                className="mt-5 min-h-48 w-full resize-y rounded-lg border border-white/10 bg-black/45 p-4 text-base leading-7 text-stone-100 outline-none transition placeholder:text-stone-600 focus:border-ember focus:ring-2 focus:ring-ember/20"
                placeholder="Escribe el contenido principal de tu campaña..."
              />

              <div className="mt-5 grid gap-3 md:grid-cols-3">
                {networks.map((network) => (
                  <button
                    key={network.id}
                    type="button"
                    onClick={() => setSelectedNetwork(network.id)}
                    className={`rounded-lg border px-4 py-3 text-left text-sm transition ${
                      selectedNetwork === network.id
                        ? "border-ember bg-ember/12 text-ember"
                        : "border-white/10 bg-white/[0.03] text-stone-300 hover:border-white/25"
                    }`}
                  >
                    <span className="block font-semibold">{network.name}</span>
                    <span className="text-xs text-stone-500">{network.limit.toLocaleString()} max</span>
                  </button>
                ))}
              </div>

              <label className="mt-5 flex min-h-36 cursor-pointer flex-col items-center justify-center rounded-lg border border-dashed border-amberline bg-ember/[0.04] px-5 text-center transition hover:bg-ember/[0.08]">
                <UploadCloud className="text-ember" size={28} />
                <span className="mt-3 font-semibold">Dropzone para imágenes y videos</span>
                <span className="mt-1 text-sm text-stone-500">Arrastra archivos o haz clic para seleccionarlos.</span>
                <input
                  type="file"
                  className="sr-only"
                  accept="image/*,video/*"
                  multiple
                  onChange={(event) => setFiles(Array.from(event.target.files ?? []))}
                />
              </label>

              {files.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {files.map((file) => (
                    <span key={`${file.name}-${file.size}`} className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-stone-300">
                      {file.type.startsWith("video") ? <Film size={15} /> : <ImagePlus size={15} />}
                      {file.name}
                    </span>
                  ))}
                </div>
              )}
            </section>

            <aside className="grid gap-5">
              <section className="glass-panel rounded-lg p-5">
                <div className="flex items-center gap-2 text-ember">
                  <Sparkles size={18} />
                  <h3 className="font-semibold">Preview del Payload</h3>
                </div>
                <pre className="mt-4 max-h-80 overflow-auto rounded-lg border border-white/10 bg-black/55 p-4 text-xs leading-5 text-stone-300">
                  {JSON.stringify(payload, null, 2)}
                </pre>
              </section>

              <section className="glass-panel rounded-lg p-5">
                <div className="flex items-start gap-3">
                  {status.type === "error" ? (
                    <AlertCircle className="mt-0.5 text-red-300" size={20} />
                  ) : (
                    <Check className="mt-0.5 text-emerald-300" size={20} />
                  )}
                  <div>
                    <h3 className="font-semibold">Conexion Tecnica</h3>
                    <p className="mt-1 text-sm leading-6 text-stone-400">{status.text}</p>
                    <code className="mt-3 block break-all rounded-md border border-white/10 bg-black/45 p-3 text-xs text-ember">
                      {webhookUrl}
                    </code>
                  </div>
                </div>
              </section>
            </aside>
          </div>
        </section>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-20 grid place-items-center bg-black/75 px-4 backdrop-blur-sm">
          <form onSubmit={addAccount} className="glass-panel gold-ring w-full max-w-md rounded-lg p-5">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-semibold">Añadir Nueva Cuenta</h3>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="grid h-9 w-9 place-items-center rounded-md border border-white/10 text-stone-300 hover:border-amberline hover:text-ember"
                aria-label="Cerrar modal"
              >
                <X size={18} />
              </button>
            </div>
            <label className="mt-5 block text-sm font-semibold text-stone-300" htmlFor="accountName">
              Nombre de marca o perfil
            </label>
            <input
              id="accountName"
              value={newAccountName}
              onChange={(event) => setNewAccountName(event.target.value)}
              className="mt-2 w-full rounded-lg border border-white/10 bg-black/50 px-4 py-3 text-stone-100 outline-none focus:border-ember focus:ring-2 focus:ring-ember/20"
              placeholder="mi_nueva_marca"
              autoFocus
            />
            <button type="submit" className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-ember px-5 py-3 font-semibold text-black hover:bg-amber-300">
              <Plus size={18} />
              Guardar cuenta
            </button>
          </form>
        </div>
      )}
    </main>
  );
}

export default App;
