import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { FaGithub, FaEnvelope, FaGlobe, FaChevronRight, FaDownload } from "react-icons/fa";
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip } from "recharts";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
// Optional: EmailJS client (uncomment if you wire EmailJS)
// import emailjs from "@emailjs/browser";

/**
 * RPG-STYLE LANDING PAGE (hash routing + theme toggle + contact form)
 * Sections: #home | #projects | #contact | #experience
 */

const profile = {
  name: "Kou Yokuken",
  title: "Backend Engineer / Researcher",
  subtitle:
    "PPG/ECG・Federated Learning・Laravel・TypeScript。ハード×ソフト×AIの三刀流。",
  location: "Tokyo, Japan",
  avatar: undefined,
  links: [
    { label: "GitHub", href: "https://github.com/", icon: FaGithub },
    { label: "Website", href: "https://example.com", icon: FaGlobe },
    { label: "Email", href: "mailto:hello@example.com", icon: FaEnvelope },
  ],
};

const baseSkills: Record<string, number> = {
  "C++": 5,
  "C#": 4,
  "Rust": 5,
  "Go": 4,
  "PHP": 4,
  "Java": 4,
  "Javascript": 3,
  "Typescript": 3,
};

const highlights: string[] = [
  "3点脈診マルチセンサ・データ処理パイプラインを設計",
  "Laravel + React で研究用ダッシュボードを構築",
  "Federated Learning を医療系デバイスに適用する調査を進行",
];

const projects = [
  {
    title: "TCM Pulse Sensing Platform",
    tags: ["PPG", "ECG", "BLE", "Python"],
    desc: "寸・関・尺の3点同時取得、品質指標(SNR/PI/TMCC)評価を実装。",
    link: "#",
  },
  {
    title: "GC-Fed Simulation",
    tags: ["Federated Learning", "PyTorch"],
    desc: "Gradient Centralization によるクライアントドリフト低減の検証。",
    link: "#",
  },
  {
    title: "Portfolio CMS",
    tags: ["Laravel", "Inertia", "MySQL"],
    desc: "研究記録・スライド・論文メモを一元管理するCMS。",
    link: "#",
  },
];

const experience = [
  {
    role: "Graduate Research (Hosei Univ.)",
    period: "2023 — Present",
    points: ["PPG/ECG/FSR センサ統合と信号処理", "データ品質管理と特徴量抽出", "ML・FL による分類と時系列解析"],
  },
  {
    role: "Freelance Dev",
    period: "2021 — Present",
    points: ["Laravel/React による業務アプリの開発", "要件定義〜運用まで一気通貫"],
  },
];

const allowPointAllocation = true;
const totalPoints = 40;


export default function RPGPortfolio() {
  // THEME (Dark/Light)
  const [theme, setTheme] = useState<string>(() => {
    if (typeof window === "undefined") return "dark";
    return (
      localStorage.getItem("theme") ||
      (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light")
    );
  });
  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") root.classList.add("dark");
    else root.classList.remove("dark");
    localStorage.setItem("theme", theme);
  }, [theme]);
  const toggleTheme = () => setTheme((t) => (t === "dark" ? "light" : "dark"));

  // HASH ROUTING (#home | #projects | #contact | #experience)
  const [route, setRoute] = useState<string>(() => {
    if (typeof window === "undefined") return "home";
    const h = window.location.hash.replace("#", "");
    return h || "home";
  });
  useEffect(() => {
    const onHashChange = () => {
      const h = window.location.hash.replace("#", "");
      setRoute(h || "home");
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  // SKILLS
  const [skills, setSkills] = useState<Record<string, number>>(baseSkills);
  const totalUsed = useMemo(() => Object.values(skills).reduce((a, b) => a + b, 0), [skills]);
  // const remaining = Math.max(0, totalPoints - totalUsed);
  const radarData = useMemo(() => Object.entries(skills).map(([name, value]) => ({ subject: name, A: value })), [skills]);
  function onChangeSkill(name: string, val: number) { setSkills((prev) => ({ ...prev, [name]: val })); }

  // CONTACT FORM
  const [sending, setSending] = useState(false);
  const formRef = useRef<HTMLFormElement | null>(null);
  const emailProvider: "emailjs" | "resend" = "emailjs"; // change to "resend" if you wire a backend

  async function sendEmailJS(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!formRef.current) return;
    setSending(true);
    try {
      // const SERVICE_ID = "YOUR_SERVICE_ID";
      // const TEMPLATE_ID = "YOUR_TEMPLATE_ID";
      // const PUBLIC_KEY = "YOUR_PUBLIC_KEY";
      // await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, PUBLIC_KEY);
      await new Promise((r) => setTimeout(r, 400)); // demo only
      alert("EmailJS: 送信デモ（実運用はIDを設定してください）");
      formRef.current.reset();
    } catch (err) {
      console.error(err);
      alert("送信に失敗しました。設定を確認してください。");
    } finally {
      setSending(false);
    }
  }

  async function sendResend(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!formRef.current) return;
    setSending(true);
    try {
      const formData = new FormData(formRef.current);
      const payload = Object.fromEntries(formData.entries());
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      if (!res.ok) throw new Error("Resend failed");
      alert("Resend: 送信完了（バックエンド/APIルート必要）");
      formRef.current.reset();
    } catch (err) {
      console.error(err);
      alert("送信に失敗しました。サーバー実装を確認してください。");
    } finally {
      setSending(false);
    }
  }

  const onSubmit = emailProvider === "emailjs" ? sendEmailJS : sendResend;

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-100">
      {/* HEADER */}
      <header className="sticky top-0 z-40 bg-slate-950/70 backdrop-blur border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="font-bold">{profile.name}</div>
          <nav className="flex items-center gap-4 text-sm">
            <a href="#home" className={`hover:underline ${route === "home" ? "text-emerald-300" : "text-slate-300"}`}>Home</a>
            <a href="#projects" className={`hover:underline ${route === "projects" ? "text-emerald-300" : "text-slate-300"}`}>Featured Projects</a>
            <a href="#contact" className={`hover:underline ${route === "contact" ? "text-emerald-300" : "text-slate-300"}`}>Contact</a>
            <a href="#experience" className={`hover:underline ${route === "experience" ? "text-emerald-300" : "text-slate-300"}`}>Experience</a>
            <Button variant="secondary" className="rounded-2xl" onClick={toggleTheme}>
              {theme === "dark" ? "🌙" : "☀️"}
            </Button>
          </nav>
        </div>
      </header>

      {/* HOME */}
      {route === "home" && (
        <section className="max-w-6xl mx-auto px-4 pt-12 pb-8">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <div className="inline-flex items-center gap-2 text-xs bg-slate-800/60 px-3 py-1 rounded-full mb-4">
                <Badge variant="secondary" className="bg-emerald-500/20 text-emerald-200">OPEN TO WORK</Badge>
                <span className="text-slate-300">Backend / ML / IoT</span>
              </div>
              <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">{profile.name}</h1>
              <p className="mt-2 text-xl text-slate-300">{profile.title}</p>
              <p className="mt-4 text-slate-400 leading-relaxed">{profile.subtitle}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                {profile.links.map(({ label, href, icon: Icon }) => (
                  <Button key={label} asChild variant="secondary" className="rounded-2xl">
                    <a href={href} target="_blank" rel="noreferrer" className="flex items-center gap-2">
                      <Icon className="w-4 h-4" />
                      {label}
                    </a>
                  </Button>
                ))}
                {/* <Button variant="default" className="rounded-2xl">
                  <FaDownload className="size-4 mr-2" /> Download CV
                </Button> */}
              </div>
              <ul className="mt-6 space-y-2 text-slate-300">
                {highlights.map((h, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <FaChevronRight className="w-4 h-4 mt-1 text-emerald-400" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
            
     

            <Card className="bg-slate-900/60 border-slate-800 rounded-2xl">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold">Skill Stats</h3>
                  <Badge className="bg-indigo-600/30 text-indigo-200">Programing Skills</Badge>
                </div>
                <div className="h-72">
                   
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart data={radarData} outerRadius="80%">
                      <PolarGrid stroke="currentColor" opacity={0.15} />
                      <PolarAngleAxis dataKey="subject" tick={{ fill: "#cbd5e1", fontSize: 12 }} />
                      <PolarRadiusAxis  tickCount={6}    tick={{ fill: "#94a3b8", fontSize: 12 }}    angle={30} domain={[0, 5]} />
                      <Radar name="Skill" dataKey="A" stroke="#22d3ee" fill="#22d3ee" fillOpacity={0.35} />
                      <Tooltip contentStyle={{ background: "#0f172a", border: "1px solid #1e293b", borderRadius: 12 }} labelStyle={{ color: "#e2e8f0" }} />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
                {allowPointAllocation && (
                  <div className="mt-4">
                    <div className="flex items-center justify-between text-sm mb-2">
                      <span className="text-slate-300">Total levels</span>
                      <span className="text-slate-300">{totalUsed} / {totalPoints}</span>
                    </div>
                    <Progress value={(totalUsed / totalPoints) * 100} />
                    {/* <p className="text-right text-emerald-300 text-xs mt-1">Remaining: {remaining}</p> */}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </section>
      )}

      {/* PROJECTS */}
      {route === "projects" && (
        <section className="max-w-6xl mx-auto px-4 pt-12 pb-12">
          <h2 className="text-2xl font-bold mb-4">Featured Projects</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {projects.map((p) => (
              <motion.a key={p.title} href={p.link} target="_blank" rel="noreferrer" className="block" initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4 }}>
                <Card className="h-full bg-slate-900/60 border-slate-800 rounded-2xl hover:border-slate-700 transition">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold text-lg">{p.title}</h3>
                      <Badge className="bg-indigo-600/30 text-indigo-200">OPEN</Badge>
                    </div>
                    <p className="mt-2 text-slate-300 text-sm leading-relaxed">{p.desc}</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {p.tags.map((t) => (
                        <Badge key={t} variant="secondary" className="bg-slate-700/60">{t}</Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.a>
            ))}
          </div>
        </section>
      )}

      {/* CONTACT */}
      {route === "contact" && (
        <section className="max-w-6xl mx-auto px-4 pt-12 pb-12">
          <h2 className="text-2xl font-bold mb-4">Contact</h2>
          <Card className="bg-slate-900/60 border-slate-800 rounded-2xl">
            <CardContent className="p-6">
              <form ref={formRef} onSubmit={onSubmit} className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name">お名前</Label>
                  <Input id="name" name="name" placeholder="山田 太郎" required className="mt-1" />
                </div>
                <div>
                  <Label htmlFor="email">メール</Label>
                  <Input id="email" name="email" type="email" placeholder="you@example.com" required className="mt-1" />
                </div>
                <div className="md:col-span-2">
                  <Label htmlFor="message">メッセージ</Label>
                  <Textarea id="message" name="message" rows={5} placeholder="お問い合わせ内容をご記入ください" required className="mt-1" />
                </div>
                <div className="md:col-span-2 flex items-center gap-3">
                  <Button type="submit" disabled={sending} className="rounded-2xl">
                    {sending ? "Sending..." : "Send"}
                  </Button>
                  <Badge variant="secondary" className="bg-slate-700/60">Provider: {emailProvider.toUpperCase()}</Badge>
                </div>
              </form>
              <div className="mt-4 text-sm text-slate-400 space-y-1">
                <p>・EmailJS: `SERVICE_ID / TEMPLATE_ID / PUBLIC_KEY` を設定してください（先頭の import をアンコメント）。</p>
                <p>・Resend: バックエンドの <code>/api/contact</code> で送信処理を実装してください（Next.js/Node）。</p>
              </div>
            </CardContent>
          </Card>
        </section>
      )}

      {/* EXPERIENCE */}
      {route === "experience" && (
        <section className="max-w-6xl mx-auto px-4 pt-12 pb-16">
          <h2 className="text-2xl font-bold mb-6">Experience</h2>
          <div className="space-y-4">
            {experience.map((e) => (
              <Card key={e.role} className="bg-slate-900/60 border-slate-800 rounded-2xl">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-lg">{e.role}</h3>
                    <span className="text-slate-400 text-sm">{e.period}</span>
                  </div>
                  <ul className="mt-3 list-disc list-inside text-slate-300 space-y-1">
                    {e.points.map((pt, i) => (
                      <li key={i}>{pt}</li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      )}

      {/* FOOTER */}
      <footer className="py-8 text-center text-slate-500 text-sm">
        © {new Date().getFullYear()} {profile.name}
      </footer>
    </div>
  );
}
