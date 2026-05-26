import React, { useState } from "react";
import {
  Scale,
  Gavel,
  FileText,
  User,
  UserCheck,
  Users,
  Coins,
  MapPin,
  Shield,
  ShieldCheck,
  ShieldAlert,
  Info,
  CheckCircle,
  AlertTriangle,
  ArrowRight,
  RotateCcw,
  BookOpen,
  Sliders,
  Award,
  Lock,
  ChevronRight,
  HelpCircle,
  Edit3,
  Send,
  Check,
  Copy,
  Heart,
  Zap,
  Volume2,
  Activity,
  ArrowUpDown
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { CASE_OVERVIEW, DEFENDANTS_DATA, JUDICIAL_DECISION_RULES } from "./data";
import { Defendant, JudgeQuestion, KeyPhrase, LegalStrength } from "./types";

// Firebase imports
import { signInWithPopup, signOut, onAuthStateChanged, type User as FirebaseUser } from "firebase/auth";
import { doc, getDoc, setDoc, collection, query, onSnapshot, serverTimestamp } from "firebase/firestore";
import { db, auth, googleProvider, handleFirestoreError, OperationType } from "./firebase";

// Dynamic Gavel synthesized tapping sound using Web Audio API
export function playGavelTap() {
  try {
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContextClass) return;
    const ctx = new AudioContextClass();
    
    const playTap = (time: number, freq: number, duration: number) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(freq, time);
      osc.frequency.exponentialRampToValueAtTime(20, time + duration);
      
      gain.gain.setValueAtTime(0.8, time);
      gain.gain.exponentialRampToValueAtTime(0.001, time + duration);
      
      osc.start(time);
      osc.stop(time + duration + 0.05);
    };

    const start = ctx.currentTime;
    // Three rapid gavel strikes TOK! TOK! TOK!
    playTap(start, 135, 0.11);
    playTap(start + 0.18, 125, 0.11);
    playTap(start + 0.36, 115, 0.15);
  } catch (e) {
    console.error("Audio error on playing gavel tap:", e);
  }
}

// Helper for live evaluation or official evaluation of an answer card
export function evaluateAnswer(input: string | undefined, question: JudgeQuestion) {
  if (!input || input.trim() === "") {
    return {
      strength: LegalStrength.WEAK,
      score: 0,
      gradeLabel: "Belum Ditulis",
      rebuttalText: "Majelis Hakim masih menanti pembelaan tertulis dari Tergugat.",
      matchedIds: [] as string[]
    };
  }

  const cleanInput = input.toLowerCase();
  const matchedPhrases = question.keyPhrases.filter((kp) => {
    const primaryMatch = cleanInput.includes(kp.text.toLowerCase());
    if (primaryMatch) return true;
    return kp.alternatives.some((alt) => cleanInput.includes(alt.toLowerCase()));
  });

  const matchedCount = matchedPhrases.length;
  const totalCount = question.keyPhrases.length;
  const ratio = totalCount > 0 ? matchedCount / totalCount : 0;

  let rule = question.grading.weak;
  if (ratio >= 0.7) {
    rule = question.grading.strong;
  } else if (ratio >= 0.3) {
    rule = question.grading.medium;
  }

  return {
    strength: rule.strength,
    score: rule.score,
    gradeLabel: rule.gradeLabel,
    rebuttalText: rule.rebuttalText,
    counterArgText: rule.counterArgText,
    matchedIds: matchedPhrases.map((kp) => kp.id)
  };
}

export default function App() {
  // State variables
  const [activeTab, setActiveTab] = useState<"overview" | "simulation" | "sandbox" | "doctrine">("simulation");
  const [selectedDefendantId, setSelectedDefendantId] = useState<string>("jumiati");
  
  // Track continuous input for essay/pleidoi
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  
  // Track which questions are officially submitted to the judge
  const [submittedAnswers, setSubmittedAnswers] = useState<Record<string, boolean>>({});
  
  // Sandbox modifier variables (True/False to add virtual legal strength)
  const [hasWitnesses1974, setHasWitnesses1974] = useState<boolean>(false);
  const [hasLurahCertificate, setHasLurahCertificate] = useState<boolean>(false);
  const [hasTaxRemediation, setHasTaxRemediation] = useState<boolean>(false);
  const [hasKeyWitnessEka, setHasKeyWitnessEka] = useState<boolean>(false);
  const [hasExpertWitnessYuan, setHasExpertWitnessYuan] = useState<boolean>(false);
  const [sandboxSort, setSandboxSort] = useState<"default" | "points-desc" | "points-asc" | "status">("default");

  // Modal level for verdict report
  const [showVerdictModal, setShowVerdictModal] = useState<boolean>(false);

  // --- FIREBASE AUTHENTICATION & TRIAL RECORD SYNC ---
  const [currentUser, setCurrentUser] = useState<FirebaseUser | null>(null);
  const [isInitialLoad, setIsInitialLoad] = useState<boolean>(true);
  const [communityVerdicts, setCommunityVerdicts] = useState<any[]>([]);
  const [isSavingVerdict, setIsSavingVerdict] = useState<boolean>(false);
  const [hasSavedCurrentVerdict, setHasSavedCurrentVerdict] = useState<boolean>(false);

  // Google Log-In Trigger
  const handleGoogleSignIn = async () => {
    try {
      playGavelTap();
      await signInWithPopup(auth, googleProvider);
    } catch (e) {
      console.error("Gagal melakukan otentikasi Google:", e);
    }
  };

  // Sign Out Trigger
  const handleSignOut = async () => {
    try {
      playGavelTap();
      await signOut(auth);
      // Flush client memory to default values
      setUserAnswers({});
      setSubmittedAnswers({});
      setHasWitnesses1974(false);
      setHasLurahCertificate(false);
      setHasTaxRemediation(false);
      setHasKeyWitnessEka(false);
      setHasExpertWitnessYuan(false);
    } catch (e) {
      console.error("Gagal mematikan sesi autentikasi:", e);
    }
  };

  // Setup Auth Listener and Cloud State Fetcher on mount
  React.useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user);
      if (user) {
        setIsInitialLoad(true);
        try {
          const docRef = doc(db, "user_states", user.uid);
          const docSnap = await getDoc(docRef);
          if (docSnap.exists()) {
            const data = docSnap.data();
            if (data.userAnswers) setUserAnswers(data.userAnswers);
            if (data.submittedAnswers) setSubmittedAnswers(data.submittedAnswers);
            if (data.sandboxOptions) {
              const opts = data.sandboxOptions;
              if (opts.hasWitnesses1974 !== undefined) setHasWitnesses1974(opts.hasWitnesses1974);
              if (opts.hasLurahCertificate !== undefined) setHasLurahCertificate(opts.hasLurahCertificate);
              if (opts.hasTaxRemediation !== undefined) setHasTaxRemediation(opts.hasTaxRemediation);
              if (opts.hasKeyWitnessEka !== undefined) setHasKeyWitnessEka(opts.hasKeyWitnessEka);
              if (opts.hasExpertWitnessYuan !== undefined) setHasExpertWitnessYuan(opts.hasExpertWitnessYuan);
            }
          }
        } catch (e) {
          console.error("Gagal mengunduh state simulasi dari cloud:", e);
        } finally {
          setIsInitialLoad(false);
        }
      } else {
        setIsInitialLoad(false);
      }
    });
    return () => unsubscribe();
  }, []);

  // Synchronize client updates to the user's permanent document in the database
  React.useEffect(() => {
    if (currentUser && !isInitialLoad) {
      const saveState = async () => {
        try {
          const stateDocRef = doc(db, "user_states", currentUser.uid);
          await setDoc(stateDocRef, {
            userId: currentUser.uid,
            userAnswers,
            submittedAnswers,
            sandboxOptions: {
              hasWitnesses1974,
              hasLurahCertificate,
              hasTaxRemediation,
              hasKeyWitnessEka,
              hasExpertWitnessYuan,
            },
            updatedAt: serverTimestamp(),
          });
        } catch (error) {
          console.error("Gagal sinkronisasi data simulasi ke cloud:", error);
        }
      };

      const timer = setTimeout(() => {
        saveState();
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [
    currentUser,
    isInitialLoad,
    userAnswers,
    submittedAnswers,
    hasWitnesses1974,
    hasLurahCertificate,
    hasTaxRemediation,
    hasKeyWitnessEka,
    hasExpertWitnessYuan,
  ]);

  // Public stats listener for community consensus data
  React.useEffect(() => {
    if (currentUser) {
      const q = query(collection(db, "verdicts"));
      const unsubscribe = onSnapshot(
        q,
        (snapshot) => {
          const list: any[] = [];
          snapshot.forEach((dt) => {
            list.push({ id: dt.id, ...dt.data() });
          });
          setCommunityVerdicts(list);
        },
        (error) => {
          handleFirestoreError(error, OperationType.LIST, "verdicts");
        }
      );
      return () => unsubscribe();
    } else {
      setCommunityVerdicts([]);
    }
  }, [currentUser]);

  // Check if current user already submitted their verdict to prevent double saving
  React.useEffect(() => {
    if (currentUser && communityVerdicts.length > 0) {
      const alreadySaved = communityVerdicts.some((v) => v.id === currentUser.uid);
      setHasSavedCurrentVerdict(alreadySaved);
    } else {
      setHasSavedCurrentVerdict(false);
    }
  }, [currentUser, communityVerdicts]);

  // Active defendant lookup
  const activeDefendant = DEFENDANTS_DATA.find((d) => d.id === selectedDefendantId) || DEFENDANTS_DATA[0];

  // Helper to resolve score
  let answeredCount = 0;
  let totalBaseScore = 0;
  const totalQuestionsCount = DEFENDANTS_DATA.reduce((acc, def) => acc + def.questions.length, 0);

  DEFENDANTS_DATA.forEach((defendant) => {
    defendant.questions.forEach((q) => {
      const answerKey = `${defendant.id}_${q.id}`;
      const isSubmitted = submittedAnswers[answerKey];
      if (isSubmitted) {
        answeredCount++;
        const evaluation = evaluateAnswer(userAnswers[answerKey], q);
        totalBaseScore += evaluation.score;
      }
    });
  });

  // Calculate dynamic anxiety rate, heart rate BPM, and panic profiles to show who is "terpojok"
  const avgScore = answeredCount > 0 ? totalBaseScore / answeredCount : 0;
  let stressBpm = 75; // baseline heart rate
  let stressLabel = "Tegang (Waspada)";
  let stressDesc = "Tergugat berjuang mati-matian mempertahankan draf alas haknya.";
  let stressColorClass = "text-amber-600 bg-amber-500/10 border-amber-500/30";

  if (answeredCount > 0) {
    if (avgScore <= 4.5) {
      stressBpm = 138;
      stressLabel = "Kritis & Terpojok Habis! (Stressing!)";
      stressDesc = "Majelis Hakim mencabik-cabik rekayasa AJB 2026. Tergugat gemetaran, mandi keringat dingin, dan sulit berdalih!";
      stressColorClass = "text-red-650 bg-red-500/10 border-red-500/30 animate-pulse";
    } else if (avgScore <= 7.5) {
      stressBpm = 112;
      stressLabel = "Sangat Terpojok (Sulit Menjawab)";
      stressDesc = "Fakta ketimpangan pajak (cuma 2x vs 14x SPPT Ngadimin) membuat argumen penguasaan fisik Tergugat goyah.";
      stressColorClass = "text-orange-600 bg-orange-550/10 border-orange-550/30";
    } else {
      stressBpm = 84;
      stressLabel = "Tegang Terkendali";
      stressDesc = "Pleidooi Tergugat disalin sesuai draf memo resmi, namun status quo pendaftaran tanah tetap membayangi.";
      stressColorClass = "text-emerald-700 bg-emerald-500/10 border-emerald-500/30";
    }
  } else {
    stressBpm = 96;
    stressLabel = "Tegang Awal Sidang";
    stressDesc = "Hakim mengetukkan palu pembuka. Berkas SPPT Ngadimin dan kuitansi usang sengketa 2.372 m² tersaji di meja.";
    stressColorClass = "text-stone-500 bg-stone-500/10 border-stone-500/20";
  }

  // Calculate sandbox bonus points
  const sandboxBonus = 
    (hasWitnesses1974 ? 10 : 0) +
    (hasLurahCertificate ? 10 : 0) +
    (hasTaxRemediation ? 10 : 0) +
    (hasKeyWitnessEka ? 10 : 0) +
    (hasExpertWitnessYuan ? 15 : 0);

  // Total possible base score is total questions * 10
  const maxPossibleBaseScore = totalQuestionsCount * 10; // 8 questions * 10 = 80 points
  const maxOverallScore = maxPossibleBaseScore + 55; // 80 base + 55 sandbox = 135 points
  
  // Final composite score out of 100 scale
  const currentTotalScore = totalBaseScore + sandboxBonus;
  const percentageScore = Math.min(100, Math.round((currentTotalScore / maxOverallScore) * 100));

  // Determine current verdict based on percentage score or absolute points
  let activeVerdictKey: "strong" | "medium" | "weak" = "weak";
  if (percentageScore >= 65 || (hasKeyWitnessEka && hasExpertWitnessYuan)) {
    activeVerdictKey = "strong";
  } else if (percentageScore >= 40) {
    activeVerdictKey = "medium";
  } else {
    activeVerdictKey = "weak";
  }

  const activeVerdict = JUDICIAL_DECISION_RULES.verdicts[activeVerdictKey];

  // Helper to check if a specific defendant's questions are fully answered
  const isDefendantFullyAnswered = (defendantId: string) => {
    const d = DEFENDANTS_DATA.find((x) => x.id === defendantId);
    if (!d) return false;
    return d.questions.every((q) => !!submittedAnswers[`${defendantId}_${q.id}`]);
  };

  // Helper to reset simulation
  const handleReset = () => {
    setUserAnswers({});
    setSubmittedAnswers({});
    setHasWitnesses1974(false);
    setHasLurahCertificate(false);
    setHasTaxRemediation(false);
    setHasKeyWitnessEka(false);
    setHasExpertWitnessYuan(false);
    setShowVerdictModal(false);
  };

  return (
    <div className="min-h-screen bg-stone-50 font-sans text-stone-900 selection:bg-emerald-200">
      
      {/* JUDICIAL TOP BANNER */}
      <header className="border-b border-stone-200 bg-emerald-950 text-stone-100 shadow-md">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between px-4 py-6 md:flex-row lg:px-8">
          <div className="flex items-center space-x-4">
            <div className="rounded-md bg-amber-500 p-2.5 text-emerald-950 shadow-inner">
              <Scale className="h-8 w-8" id="justice-scale-icon" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-mono text-xs tracking-wider text-amber-400">SIMULASI SIDANG INTERAKTIF</span>
                <span className="h-1.5 w-1.5 rounded-full bg-red-500 animate-pulse"></span>
              </div>
              <h1 className="font-serif text-2xl font-bold tracking-tight text-white md:text-3xl">
                Pengadilan Negeri Salatiga Kelas I B
              </h1>
              <p className="font-serif text-sm italic text-stone-300">
                Pemeriksaan Alas Hak Tergugat — No. Perkara 74/Pdt.G/2026/PN Slt
              </p>
            </div>
          </div>
          
          <div className="mt-4 flex flex-col items-center md:items-end gap-3 md:mt-0 font-sans">
            {/* Google Authentication Control Panel */}
            <div className="text-xs">
              {isInitialLoad ? (
                <div className="text-[10px] text-stone-400 font-mono italic animate-pulse">Memuat sesi data...</div>
              ) : currentUser ? (
                <div className="flex items-center space-x-2 bg-emerald-900/60 p-1.5 pl-3 rounded-lg border border-emerald-800/40">
                  <div className="flex flex-col text-right">
                    <span className="text-[11px] font-bold text-white leading-tight">{currentUser.displayName || "Saksi/Pengacara"}</span>
                    <span className="text-[9px] text-[#b0ffd0] leading-none">{currentUser.email}</span>
                  </div>
                  {currentUser.photoURL ? (
                    <img 
                      src={currentUser.photoURL} 
                      alt={currentUser.displayName || "Avatar"} 
                      className="w-7 h-7 rounded-full border border-amber-500" 
                      referrerPolicy="no-referrer" 
                    />
                  ) : (
                    <div className="w-7 h-7 rounded-full bg-amber-500 text-emerald-950 text-xs font-bold flex items-center justify-center">
                      {currentUser.displayName?.charAt(0) || "U"}
                    </div>
                  )}
                  <button 
                    onClick={handleSignOut} 
                    className="text-stone-300 hover:text-white font-mono text-[9px] font-bold hover:bg-red-950/40 px-1.5 py-1 rounded transition-all"
                  >
                    Keluar
                  </button>
                </div>
              ) : (
                <button 
                  onClick={handleGoogleSignIn} 
                  className="bg-amber-500 hover:bg-amber-450 text-emerald-950 font-mono text-[11px] font-bold px-3 py-1.5 rounded transition-all shadow flex items-center space-x-1.5 border border-amber-600 hover:scale-[1.02]"
                >
                  <UserCheck className="h-3.5 w-3.5 text-emerald-950" />
                  <span>Log Masuk Google</span>
                </button>
              )}
            </div>

            {/* Navigation Tabs */}
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setActiveTab("overview")}
                className={`flex items-center space-x-2 rounded px-4 py-2 text-xs font-semibold transition-all ${
                  activeTab === "overview"
                    ? "bg-amber-500 text-emerald-950 shadow"
                    : "bg-emerald-900/50 text-stone-300 hover:bg-emerald-900 hover:text-white"
                }`}
                id="tab-overview"
              >
                <FileText className="h-3.5 w-3.5" />
                <span>Duduk Perkara</span>
              </button>
              <button
                onClick={() => setActiveTab("simulation")}
                className={`flex items-center space-x-2 rounded px-4 py-2 text-xs font-semibold transition-all ${
                  activeTab === "simulation"
                    ? "bg-amber-500 text-emerald-950 shadow"
                    : "bg-emerald-900/50 text-stone-300 hover:bg-emerald-900 hover:text-white"
                }`}
                id="tab-simulation"
              >
                <Gavel className="h-3.5 w-3.5" />
                <span>Ruang Sidang</span>
              </button>
              <button
                onClick={() => setActiveTab("sandbox")}
                className={`flex items-center space-x-2 rounded px-4 py-2 text-xs font-semibold transition-all ${
                  activeTab === "sandbox"
                    ? "bg-amber-500 text-emerald-950 shadow"
                    : "bg-emerald-900/50 text-stone-300 hover:bg-emerald-900 hover:text-white"
                }`}
                id="tab-sandbox"
              >
                <Sliders className="h-3.5 w-3.5" />
                <span>Sandbox Alat Bukti</span>
              </button>
              <button
                onClick={() => setActiveTab("doctrine")}
                className={`flex items-center space-x-2 rounded px-4 py-2 text-xs font-semibold transition-all ${
                  activeTab === "doctrine"
                    ? "bg-amber-500 text-emerald-950 shadow"
                    : "bg-emerald-900/50 text-stone-300 hover:bg-emerald-900 hover:text-white"
                }`}
                id="tab-doctrine"
              >
                <BookOpen className="h-3.5 w-3.5" />
                <span>Doktrin & UU Hukum</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* CORE DISPLAY */}
      <main className="mx-auto max-w-7xl p-4 lg:p-8">
        
        {/* PROGRESS INDICATOR */}
        <div className="mb-6 rounded-lg border border-stone-200 bg-white p-4 shadow-sm">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <div className="flex items-center space-x-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 text-emerald-900 font-bold">
                {answeredCount}/{totalQuestionsCount}
              </span>
              <div>
                <h3 className="text-sm font-semibold text-stone-800">Kemajuan Pemeriksaan Tergugat</h3>
                <p className="text-xs text-stone-500">
                  {answeredCount === totalQuestionsCount 
                    ? "Semua Tergugat telah diperiksa. Lihat draf putusan hukum di panel kanan!" 
                    : "Wajib memeriksa kelima Tergugat di bawah sumpah sebelum mengajukan permohonan putusan."}
                </p>
              </div>
            </div>
            
            {/* Base Progress Bar */}
            <div className="w-full max-w-md flex-1 px-4">
              <div className="h-2 w-full overflow-hidden rounded-full bg-stone-100">
                <div 
                  className="h-full bg-emerald-700 transition-all duration-500" 
                  style={{ width: `${(answeredCount / totalQuestionsCount) * 100}%` }}
                />
              </div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => {
                  playGavelTap();
                  handleReset();
                }}
                className="flex items-center space-x-1.5 rounded border border-stone-300 bg-stone-50 px-3 py-1.5 text-xs text-stone-600 hover:bg-stone-100 transition-all font-semibold cursor-pointer"
                id="btn-reset"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Ulangi Simulasi</span>
              </button>
            </div>
          </div>
        </div>

        {/* TABS VIEW CONTAINER */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          
          {/* TAB 1: DUDUK PERKARA / CASE OVERVIEW */}
          {activeTab === "overview" && (
            <div className="col-span-1 lg:col-span-3">
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-lg border border-stone-200 bg-white p-6 shadow-sm"
              >
                <div className="border-b border-stone-100 pb-4">
                  <span className="font-mono text-xs font-bold text-amber-700 uppercase">{CASE_OVERVIEW.caseNumber}</span>
                  <h2 className="font-serif text-2xl font-bold text-emerald-950 mt-1">{CASE_OVERVIEW.title}</h2>
                  <p className="text-sm text-stone-500 font-medium">{CASE_OVERVIEW.courtName} • {CASE_OVERVIEW.legalTopic}</p>
                </div>

                <div className="mt-6">
                  <h3 className="font-serif text-lg font-semibold text-stone-800">Latar Belakang Sengketa</h3>
                  <p className="mt-2 text-sm leading-relaxed text-stone-600 text-justify">
                    {CASE_OVERVIEW.background}
                  </p>
                </div>

                <div className="mt-8">
                  <h3 className="font-serif text-lg font-semibold text-stone-800 mb-4">4 Titik Krusial Sengketa Hukum</h3>
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    {CASE_OVERVIEW.coreDisputePoints.map((point, idx) => (
                      <div key={idx} className="rounded-lg border border-stone-200 bg-stone-50 p-4 relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-1 h-full bg-amber-500"></div>
                        <h4 className="font-serif font-bold text-emerald-900 text-base">{point.title}</h4>
                        <p className="text-xs text-stone-600 mt-2 leading-relaxed">{point.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 rounded-lg bg-orange-50 border border-orange-200 p-4">
                  <div className="flex space-x-3">
                    <AlertTriangle className="h-5 w-5 text-orange-600 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-semibold text-orange-850">Mengapa Sengketa ini Amat Berbahaya bagi Tergugat?</h4>
                      <p className="text-xs text-orange-700 mt-1 leading-relaxed">
                        Di Indonesia, penguasaan fisik tanah (de facto) adalah argumen pertahanan yang sangat kokoh. Namun, ketiadaan bukti formal sertifikat (AJB) dan fakta bahwa Penggugat membayar pajak SPPT sebanyak 14 kali berbanding Tergugat yang hanya membayar 2 kali, memberikan senjata sangat kuat bagi Penggugat untuk mendalilkan Tergugat sebagai pemakai ilegal/penyerobot liar (PMH). Anda selaku pengacara/tergugat harus melobi keadilan hakim melalui argumentasi sosiologis, procedural, dan taktis tentang kondisi administratif di lapangan!
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex justify-end">
                  <button
                    onClick={() => setActiveTab("simulation")}
                    className="flex items-center space-x-2 rounded-md bg-emerald-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-emerald-800 transition-all shadow"
                  >
                    <span>Masuk ke Ruang Sidang Utama</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </motion.div>
            </div>
          )}

          {/* TAB 2: RUANG SIDANG / SIMULATION */}
          {activeTab === "simulation" && (
            <>
              {/* COURTROOM ATMOSPHERE & REAL-TIME PRESSURES - FULL WIDTH */}
              <div className="col-span-1 lg:col-span-3">
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-lg border-2 border-stone-850 bg-stone-900 text-stone-100 p-5 shadow-lg relative overflow-hidden"
                >
                  {/* Mahogany Wood Top Trim accent */}
                  <div className="absolute top-0 left-0 right-0 h-1.5 bg-amber-700"></div>
                  
                  {/* Brass Bolt accents */}
                  <div className="absolute top-2.5 left-3 h-2 w-2 rounded-full bg-amber-400 opacity-60"></div>
                  <div className="absolute top-2.5 right-3 h-2 w-2 rounded-full bg-amber-400 opacity-60"></div>

                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    {/* Immersive Courthouse Title */}
                    <div className="flex items-center space-x-3">
                      <div className="rounded bg-amber-700/20 p-2 border border-amber-600/30 text-amber-400 animate-pulse">
                        <Gavel className="h-6 w-6" />
                      </div>
                      <div>
                        <div className="flex items-center space-x-2">
                          <span className="text-[10px] font-mono uppercase bg-amber-500/10 text-amber-400 border border-amber-500/35 px-2 py-0.5 rounded tracking-widest font-bold">
                            Live Atmosfer Sidang Kartika
                          </span>
                          <span className="flex h-2 w-2 rounded-full bg-red-500 animate-ping"></span>
                        </div>
                        <h3 className="font-serif text-lg font-bold text-stone-100 mt-1">
                          Pengadilan Negeri Salatiga Kelas I B
                        </h3>
                        <p className="text-xs text-stone-400">
                          Sengketa Tanah Adat 2.372 m² Desa Soka Tegal — No. Perkara 74/Pdt.G/2026/PN Slt
                        </p>
                      </div>
                    </div>

                    {/* Interactive Gavel Synthesizer Tool */}
                    <div className="flex items-center space-x-2 bg-stone-800 border border-stone-700 rounded-lg p-2.5 shadow-inner scale-95 hover:scale-100 transition-all">
                      <div className="text-right">
                        <span className="text-[10px] uppercase font-mono tracking-wider text-stone-400 block">Synthesizer Suara</span>
                        <span className="text-xs font-bold text-amber-400">Ketuk Palu Hakim</span>
                      </div>
                      <button
                        onClick={playGavelTap}
                        className="flex h-10 w-10 items-center justify-center rounded bg-amber-700 text-white hover:bg-amber-655 active:bg-amber-800 shadow transition-all cursor-pointer"
                        title="Klik untuk simulasi suara ketukan palu hakim!"
                        id="interactive-gavel-btn"
                      >
                        <Volume2 className="h-5 w-5" />
                      </button>
                    </div>
                  </div>

                  {/* Indicators Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mt-5 border-t border-stone-800 pt-4">
                    
                    {/* HEART RATE/STRESS MONITOR */}
                    <div className="rounded bg-stone-950 p-3 border border-stone-805 flex items-center space-x-3">
                      <div className={`p-2 rounded-full bg-red-500/10 ${stressBpm > 100 ? 'animate-pulse text-red-500' : 'text-amber-500'}`}>
                        <Heart className="h-5 w-5 fill-current" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <span className="text-[10px] font-mono text-stone-500 uppercase tracking-widest block">Denyut Jantung Tergugat</span>
                        <span className="text-sm font-bold block text-stone-100">
                          {stressBpm} <span className="text-xs text-stone-400 font-normal">BPM</span>
                        </span>
                        <span className={`text-[10px] font-bold uppercase truncate block ${stressColorClass}`}>
                          {stressLabel}
                        </span>
                      </div>
                    </div>

                    {/* AMBIENT HEAT LEVEL */}
                    <div className="rounded bg-stone-950 p-3 border border-stone-805 flex items-center space-x-3">
                      <div className="p-2 rounded-full bg-amber-550/10 text-amber-550">
                        <Zap className="h-5 w-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <span className="text-[10px] font-mono text-stone-500 uppercase tracking-widest block">Suhu Perdebatan</span>
                        <span className="text-sm font-bold block text-stone-100">
                          {stressBpm > 100 ? "42.5°C" : "31.8°C"} <span className="text-xs text-stone-400 font-normal">Mendidih/Hangat</span>
                        </span>
                        <span className="text-[10px] font-bold text-stone-400 uppercase truncate block">
                          {stressBpm > 100 ? "Situasi Memanas" : "Pembelaan Diuji"}
                        </span>
                      </div>
                    </div>

                    {/* COMPLIANCE TAX RATIO CARD */}
                    <div className="rounded bg-stone-950 p-3 border border-stone-805 flex items-center space-x-3">
                      <div className="p-2 rounded-full bg-blue-500/10 text-blue-400">
                        <Scale className="h-5 w-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <span className="text-[10px] font-mono text-stone-500 uppercase tracking-widest block">Kepatuhan SPPT Pajak</span>
                        <span className="text-sm font-bold block text-stone-100">
                          2x / 14x <span className="text-xs text-stone-400 font-normal">Timpang (52 Thn)</span>
                        </span>
                        <span className="text-[10px] font-extrabold text-red-400 uppercase block">
                          Tergugat Lalai Pajak!
                        </span>
                      </div>
                    </div>

                    {/* ACTIVE TRIAL PHASE */}
                    <div className="rounded bg-stone-950 p-3 border border-stone-805 flex items-center space-x-3">
                      <div className="p-2 rounded-full bg-emerald-500/10 text-emerald-400">
                        <Activity className="h-5 w-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <span className="text-[10px] font-mono text-stone-500 uppercase tracking-widest block">Fase Pemeriksaan</span>
                        <span className="text-sm font-bold block text-stone-100">
                          Eksepsi Adat <span className="text-[10px] text-amber-400 bg-amber-400/10 rounded px-1 ml-1 font-mono">Lisan</span>
                        </span>
                        <span className="text-[10px] font-bold text-emerald-400 block">
                          {answeredCount}/{totalQuestionsCount} Tergugat Ditanya
                        </span>
                      </div>
                    </div>

                  </div>

                  {/* Nerve-Wracking Courtroom Speech Captions/Whisper log depending on active selected defendant */}
                  <div className="mt-4 bg-stone-950/60 rounded border border-stone-800/85 px-3 py-2 text-xs flex items-center justify-between gap-2 overflow-hidden">
                    <div className="flex items-center space-x-2 text-stone-300">
                      <span className="h-2 w-2 rounded-full bg-amber-500"></span>
                      <strong className="text-amber-400 block shrink-0">Bisik-Bisik Sidang:</strong>
                      <span className="italic truncate text-stone-400">
                        {selectedDefendantId === "jumiati" && '"Saksi adat berbisik-bisik, menertawakan sengketa 2.372 m² yang diklaim di bawah PTUN. Jumiati mandi keringat."'}
                        {selectedDefendantId === "susanto" && '"Dasiyem tampak gemetaran di kursi pengunjung. Susanto terpojok karena nunggak pajak 52 tahun."'}
                        {selectedDefendantId === "suprapti" && '"Panitera menggelengkan kepala melihat rekayasa AJB dadakan 2026. Suprapti pucat pasi ditatap Hakim Salatiga."'}
                        {selectedDefendantId === "ridwan" && '"Penggugat tersenyum puas di belakang penasihat hukumnya. Ridwan terdiam gugup dipelototi Hakim Ketua!"'}
                        {selectedDefendantId === "ngadikin" && '"Suasana tegang luar biasa! Ngadikin gemetaran mendengarkan draf putusan sela eksepsi yang mutlak ditolak!"'}
                        {selectedDefendantId === "eka" && '"Pengunjung sidang berbisik kagum mendengar konfirmasi keaslian AJB 2026 yang ditandatangani di hadapan PPAT Salatiga. Saksi Eka sangat mantap!"'}
                        {selectedDefendantId === "yuan" && '"Hakim mencatat dengan tekun setiap rujukan yurisprudensi dan teori Rechtsverwerking dari Saksi Ahli Yuan Nugroho. Penggugat mulai panik!"'}
                      </span>
                    </div>
                    <span className="font-mono text-[9px] text-stone-600 shrink-0 uppercase tracking-widest hidden sm:inline-block">LIVE TRANSCRIBER v1.0</span>
                  </div>

                </motion.div>
              </div>

              {/* SIDEBAR: DAFTAR TERGUGAT */}
              <div className="col-span-1 space-y-4">
                <div className="rounded-lg border border-stone-200 bg-white p-4 shadow-sm">
                  <h3 className="font-serif text-base font-bold text-emerald-950 pb-2 border-b border-stone-100">
                    Saksi & Tergugat (Para Pihak)
                  </h3>
                  <p className="text-xs text-stone-500 my-2">
                    Pilih salah satu dari daftar Tergugat atau Saksi (Kunci / Ahli) di bawah ini untuk mendengar serta menjawab pemeriksaan dari Hakim Pengadilan Negeri Salatiga.
                  </p>
                  
                  <div className="space-y-2 mt-4">
                    {DEFENDANTS_DATA.map((defendant) => {
                      const isCompleted = isDefendantFullyAnswered(defendant.id);
                      return (
                        <button
                          key={defendant.id}
                          onClick={() => setSelectedDefendantId(defendant.id)}
                          className={`w-full text-left rounded-lg p-3 border transition-all flex items-center justify-between ${
                            selectedDefendantId === defendant.id
                              ? "bg-emerald-50 border-emerald-600 text-emerald-950 shadow-sm ring-1 ring-emerald-600/20"
                              : "bg-stone-50 border-stone-200 text-stone-700 hover:bg-stone-100"
                          }`}
                          id={`defendant-${defendant.id}`}
                        >
                          <div className="flex items-center space-x-3">
                            <div className={`p-2 rounded-full ${
                              selectedDefendantId === defendant.id ? "bg-emerald-600 text-white" : "bg-stone-200 text-stone-600"
                            }`}>
                              <User className="h-4 w-4" />
                            </div>
                            <div>
                              <h4 className="text-xs font-bold uppercase tracking-wider">{defendant.name}</h4>
                              <p className="text-[11px] text-stone-500 line-clamp-1">{defendant.roleDescription}</p>
                            </div>
                          </div>
                          
                          <div>
                            {isCompleted ? (
                              <CheckCircle className="h-4.5 w-4.5 text-emerald-600" />
                            ) : (
                              <span className="text-[10px] bg-stone-200 text-stone-600 px-1.5 py-0.5 rounded font-bold font-mono">
                                TANYA
                              </span>
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* MINI OVERVIEW BRIEF CARD */}
                <div className="rounded-lg border border-stone-200 bg-emerald-900/5 p-4">
                  <h4 className="text-xs font-bold text-emerald-950 flex items-center space-x-1">
                    <Info className="h-3.5 w-3.5 text-emerald-800" />
                    <span>Objek Sengketa Ringkas</span>
                  </h4>
                  <ul className="text-xs text-stone-700 mt-2 space-y-1.5 list-disc pl-4">
                    <li>Keluarga Tergugat menggarap tanah sejak 1974.</li>
                    <li>Sertifikasi BPN mandek karena gugatan Penggugat.</li>
                    <li>Terbukti: Penggugat bayar pajak 14 kali, Tergugat 2 kali.</li>
                    <li>Hakim menuntut klarifikasi logis dan legalitas dari Tergugat sebelum menjatuhkan vonis sengketa.</li>
                  </ul>
                </div>

                {/* CLOUD CONSENSUS STATUS WIDGET (FIRESTORE) */}
                {!currentUser ? (
                  <div className="rounded-lg border border-dashed border-stone-300 bg-stone-50 p-4 font-sans text-center">
                    <Users className="h-5 w-5 text-stone-400 mx-auto" />
                    <h4 className="text-xs font-bold text-stone-700 mt-2">Dapatkan Konsensus Komunitas</h4>
                    <p className="text-[10px] text-stone-500 mt-1 leading-relaxed">
                      Masuk dengan akun Google untuk mensinkronkan draf pleidooi, menyimpan progres sidang di cloud, dan melihat persentase vonis komunitas.
                    </p>
                    <button
                      onClick={handleGoogleSignIn}
                      className="mt-3 w-full bg-emerald-950 hover:bg-emerald-900 text-white font-mono text-[10px] font-bold py-1.5 rounded transition-all shadow border border-emerald-920 flex items-center justify-center space-x-1 text-center cursor-pointer"
                    >
                      <UserCheck className="h-3 w-3" />
                      <span>Masuk dengan Google</span>
                    </button>
                  </div>
                ) : (
                  (() => {
                    const total = communityVerdicts.length;
                    const strongCount = communityVerdicts.filter(v => v.verdictKey === 'strong').length;
                    const mediumCount = communityVerdicts.filter(v => v.verdictKey === 'medium').length;
                    const weakCount = communityVerdicts.filter(v => v.verdictKey === 'weak').length;
                    
                    const strongPercent = total > 0 ? Math.round((strongCount / total) * 100) : 0;
                    const mediumPercent = total > 0 ? Math.round((mediumCount / total) * 100) : 0;
                    const weakPercent = total > 0 ? Math.round((weakCount / total) * 100) : 0;

                    return (
                      <div className="rounded-lg border border-stone-200 bg-white p-4 shadow-sm font-sans" id="community-ledger-card">
                        <h4 className="text-xs font-bold text-emerald-950 flex items-center space-x-1 border-b border-stone-100 pb-2">
                          <Users className="h-3.5 w-3.5 text-amber-500" />
                          <span>Vonis Konsensus Komunitas</span>
                          <span className="ml-auto inline-block h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
                        </h4>
                        <p className="text-[10px] text-stone-500 mt-1.5 leading-snug">
                          Live Cloud Sync ({total} partisipasi pengacara):
                        </p>
                        
                        <div className="mt-3.5 space-y-3">
                          {/* Strong bar */}
                          <div>
                            <div className="flex justify-between items-center text-[10px] font-semibold text-stone-700">
                              <span>Tergugat Kuat Menang</span>
                              <span className="text-emerald-700 font-mono font-bold animate-[pulse_3s_infinite]">{strongPercent}%</span>
                            </div>
                            <div className="h-1.5 w-full bg-stone-100 rounded-full mt-1 overflow-hidden">
                              <div className="h-full bg-emerald-600 rounded-full transition-all duration-500" style={{ width: `${strongPercent}%` }} />
                            </div>
                          </div>

                          {/* Medium bar */}
                          <div>
                            <div className="flex justify-between items-center text-[10px] font-semibold text-stone-700">
                              <span>Risiko Rentan</span>
                              <span className="text-amber-600 font-mono font-bold">{mediumPercent}%</span>
                            </div>
                            <div className="h-1.5 w-full bg-stone-100 rounded-full mt-1 overflow-hidden">
                              <div className="h-full bg-amber-400 rounded-full transition-all duration-500" style={{ width: `${mediumPercent}%` }} />
                            </div>
                          </div>

                          {/* Weak bar */}
                          <div>
                            <div className="flex justify-between items-center text-[10px] font-semibold text-stone-700">
                              <span>Kalah / Penyerobotan</span>
                              <span className="text-red-650 font-mono font-bold">{weakPercent}%</span>
                            </div>
                            <div className="h-1.5 w-full bg-stone-100 rounded-full mt-1 overflow-hidden">
                              <div className="h-full bg-red-500 rounded-full transition-all duration-500" style={{ width: `${weakPercent}%` }} />
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })()
                )}
              </div>

              {/* CENTER COMPONENT: THE ACTIVE COURT QUESTIONS */}
              <div className="col-span-1 lg:col-span-2 space-y-4">
                <motion.div 
                  layout
                  className="rounded-lg border border-stone-200 bg-white p-6 shadow-sm relative overflow-hidden"
                >
                  {/* Decorative courthouse background seal (simulated) */}
                  <div className="absolute top-4 right-4 text-stone-100 -z-0 select-none">
                    <Scale className="h-48 w-48 stroke-[0.3]" />
                  </div>

                  <div className="relative z-10">
                    {/* Badge */}
                    <div className="flex items-center justify-between pb-3 border-b border-stone-100">
                      <div className="flex items-center space-x-1 text-xs font-bold text-amber-700 uppercase tracking-wild">
                        <Gavel className="h-3.5 w-3.5" />
                        <span>Pemeriksaan Aktif: {activeDefendant.name}</span>
                      </div>
                      <span className="text-xs font-mono font-medium text-stone-400 bg-stone-100 px-2 py-0.5 rounded">
                        {activeDefendant.roleDescription}
                      </span>
                    </div>

                    {/* Question block Loop for the selected defendant */}
                    <div className="mt-6 space-y-8">
                      {activeDefendant.questions.map((q, qIdx) => {
                        const answerKey = `${activeDefendant.id}_${q.id}`;
                        const typedVal = userAnswers[answerKey] || "";
                        const isSubmitted = !!submittedAnswers[answerKey];
                        const evaluation = evaluateAnswer(typedVal, q);

                        return (
                          <div key={q.id} className="border-b border-stone-100 pb-8 last:border-b-0 last:pb-0">
                            {/* Question Header */}
                            <div className="bg-stone-50 border border-stone-200/60 rounded-lg p-4 mb-4">
                              <div className="flex items-start space-x-2.5">
                                <span className="bg-emerald-950 text-amber-400 rounded-full h-6 w-6 flex items-center justify-center text-xs font-mono font-bold shrink-0 mt-0.5">
                                  H
                                </span>
                                <div className="flex-1">
                                  <span className="text-xs font-semibold text-stone-500 uppercase tracking-wider block">Pertanyaan Majelis Hakim — Topik: {q.topic}</span>
                                  <p className="font-serif font-semibold text-base text-stone-800 mt-1 italic">
                                    &ldquo;{q.questionText}&rdquo;
                                  </p>
                                  {q.contextNote && (
                                    <p className="text-[11px] text-amber-805 bg-amber-50 rounded border border-amber-200/40 px-2.5 py-1.5 mt-2 flex items-center space-x-1">
                                      <Info className="h-3.5 w-3.5 mr-1 text-amber-600 shrink-0" />
                                      <span>{q.contextNote}</span>
                                    </p>
                                  )}
                                </div>
                              </div>
                            </div>

                            {/* SOURCE REFERENCE (PDF DRAFT) COLLAPSIBLE */}
                            <div className="mb-4 rounded-lg border border-emerald-100 bg-emerald-50/50 p-3">
                              <details className="group">
                                <summary className="flex items-center justify-between cursor-pointer text-xs font-bold text-emerald-950 select-none">
                                  <span className="flex items-center space-x-1">
                                    <FileText className="h-3.5 w-3.5 text-emerald-700" />
                                    <span>Sumber Kunci Pleidoi Pengadilan Salatiga (Berdasarkan PDF/Memo)</span>
                                  </span>
                                  <span className="text-[10px] text-emerald-600 group-open:hidden">▶ Klik Lihat Redaksi Terlampir</span>
                                  <span className="text-[10px] text-emerald-600 hidden group-open:inline">▼ Sembunyikan Redaksi</span>
                                </summary>
                                <div className="mt-2 pl-4.5 border-l-2 border-emerald-600 text-stone-600 text-xs space-y-2">
                                  <p className="italic leading-relaxed">
                                    &ldquo;{q.pdfReferenceSource}&rdquo;
                                  </p>
                                  <button
                                    onClick={() => {
                                      setUserAnswers(prev => ({
                                        ...prev,
                                        [answerKey]: q.pdfReferenceSource
                                      }));
                                    }}
                                    className="flex items-center space-x-1 rounded bg-emerald-900 px-2 py-1 text-[10px] font-bold text-white hover:bg-emerald-800 transition-all shadow-xs mt-1"
                                    id={`copy-draft-${q.id}`}
                                  >
                                    <Copy className="h-3 w-3" />
                                    <span>Salin Draft Resmi Ini Secara Instan Ke Jawaban</span>
                                  </button>
                                </div>
                              </details>
                            </div>

                            {/* LIVE KEY PHRASE BADGES CHECKLIST */}
                            <div className="mb-3">
                              <span className="text-[10px] font-bold uppercase tracking-wider text-stone-400 block mb-1.5">
                                Real-Time Target Rukun Kata Kunci Agraria (Sesuai Berkas Asli):
                              </span>
                              <div className="flex flex-wrap gap-1.5">
                                {q.keyPhrases.map((kp) => {
                                  // Live match check
                                  const isMatched = evaluation.matchedIds.includes(kp.id);
                                  return (
                                    <span
                                      key={kp.id}
                                      className={`inline-flex items-center space-x-1 px-2 py-1 rounded-full text-[10px] font-semibold transition-all duration-300 ${
                                        isMatched
                                          ? "bg-emerald-100 text-emerald-850 ring-1 ring-emerald-300 shadow-sm"
                                          : "bg-stone-100 text-stone-400 border border-stone-200"
                                      }`}
                                    >
                                      {isMatched ? (
                                        <Check className="h-3 w-3 text-emerald-600 stroke-[3]" />
                                      ) : (
                                        <span className="h-1.5 w-1.5 rounded-full bg-stone-300 inline-block mr-0.5" />
                                      )}
                                      <span>{kp.text}</span>
                                    </span>
                                  );
                                })}
                              </div>
                            </div>

                            {/* ESSAY WORKSPACE INPUT TEXTAREA */}
                            <div className="relative mt-2">
                              <textarea
                                value={typedVal}
                                onChange={(e) => {
                                  setUserAnswers(prev => ({
                                    ...prev,
                                    [answerKey]: e.target.value
                                  }));
                                }}
                                disabled={isSubmitted}
                                placeholder="Tulis atau tempel pembelaan/sanggahan eksepsi Anda di sini sesuai sumber draf terlampir..."
                                className={`w-full min-h-[110px] p-3 text-xs rounded-lg border font-mono leading-relaxed transition-all focus:outline-none focus:ring-2 ${
                                  isSubmitted
                                    ? "bg-stone-50 border-stone-200 text-stone-500 cursor-not-allowed"
                                    : "bg-white border-stone-350 text-stone-800 focus:border-emerald-600 focus:ring-emerald-600/20"
                                }`}
                                id={`input-essay-${q.id}`}
                              />
                              <div className="absolute bottom-2.5 right-3 text-[10px] font-mono text-stone-400 flex items-center space-x-1.5 select-none">
                                <Edit3 className="h-3 w-3" />
                                <span>{typedVal.length} karakter</span>
                              </div>
                            </div>

                            {/* PANEL PERNYATAAN / ACTIONS AND GRADING RESULTS */}
                            <div className="mt-3">
                              {!isSubmitted ? (
                                <button
                                  onClick={() => {
                                    playGavelTap();
                                    setSubmittedAnswers(prev => ({
                                      ...prev,
                                      [answerKey]: true
                                    }));
                                  }}
                                  disabled={typedVal.trim().length < 10}
                                  className={`w-full py-2.5 rounded-md text-xs font-bold font-sans flex items-center justify-center space-x-2 transition-all shadow-xs ${
                                    typedVal.trim().length >= 10
                                      ? "bg-emerald-950 text-white hover:bg-emerald-900 border border-emerald-900 cursor-pointer"
                                      : "bg-stone-100 border border-stone-200 text-stone-400 cursor-not-allowed"
                                  }`}
                                  id={`btn-submit-${q.id}`}
                                >
                                  <Send className="h-3.5 w-3.5" />
                                  <span>Ajukan Pembelaan & Sampaikan Ke Majelis Hakim</span>
                                </button>
                              ) : (
                                <motion.div
                                  initial={{ opacity: 0, y: 5 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  className="rounded-lg border border-stone-350 bg-stone-50 p-4.5 relative overflow-hidden"
                                >
                                  {/* Evaluation header overlay */}
                                  <div className="flex items-center justify-between pb-2.5 border-b border-stone-200 mb-3 text-xs">
                                    <div className="flex items-center space-x-1 font-bold text-stone-700 uppercase tracking-widest font-mono text-[10.5px]">
                                      <Scale className="h-3.5 w-3.5 text-stone-600" />
                                      <span>HASIL EVALUASI FORMALITAS MAJELIS HAKIM</span>
                                    </div>
                                    <span className={`px-2.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                                      evaluation.strength === LegalStrength.STRONG
                                        ? "bg-emerald-100 text-emerald-850 ring-1 ring-emerald-300"
                                        : evaluation.strength === LegalStrength.MEDIUM
                                        ? "bg-amber-100 text-amber-850 ring-1 ring-amber-300"
                                        : "bg-red-100 text-red-850 ring-1 ring-red-300"
                                    }`}>
                                      Tingkat: {evaluation.strength}
                                    </span>
                                  </div>

                                  {/* Score indicator bar */}
                                  <div className="flex items-center space-x-2.5 mb-3 bg-white p-2.5 rounded border border-stone-200/50">
                                    <span className="text-xl font-black font-mono text-emerald-950">
                                      {evaluation.score}/10
                                    </span>
                                    <span className="text-stone-500 font-mono text-[11px]">
                                      {evaluation.gradeLabel} • ({evaluation.matchedIds.length} dari {q.keyPhrases.length} kata kunci rukun terpenuhi)
                                    </span>
                                  </div>

                                  {/* Rebuttal Text (Judge how to counter/shatter the defendant) with authoritative right side slide-in transition */}
                                  <motion.div
                                    initial={{ x: 150, opacity: 0 }}
                                    animate={{ x: 0, opacity: 1 }}
                                    transition={{ type: "spring", damping: 16, stiffness: 95 }}
                                    className="bg-amber-50/50 rounded-lg border border-amber-250 p-3 mb-3"
                                  >
                                    <div className="flex items-center space-x-1.5 text-amber-900 border-b border-amber-200 pb-1.5 mb-2">
                                      <ShieldAlert className="h-4 w-4 text-amber-700 shrink-0" />
                                      <span className="text-[10px] font-extrabold uppercase tracking-widest font-sans">
                                        CARA MAJELIS PN SALATIGA MEMATAHKAN TERGUGAT
                                      </span>
                                    </div>
                                    <p className="text-xs text-stone-700 leading-relaxed text-justify italic">
                                      {evaluation.rebuttalText}
                                    </p>
                                  </motion.div>

                                  {/* NEW: Counter-Defense Strategy from Defendant (Bantahan Balik dari Advokat Tergugat) */}
                                  {evaluation.counterArgText && (
                                    <motion.div
                                      initial={{ x: -150, opacity: 0 }}
                                      animate={{ x: 0, opacity: 1 }}
                                      transition={{ type: "spring", damping: 16, stiffness: 95, delay: 0.1 }}
                                      className="bg-stone-900 rounded-lg border border-stone-800 p-3.5 mb-3.5 shadow-sm text-stone-100"
                                    >
                                      <div className="flex items-center space-x-1.5 text-amber-400 border-b border-stone-800 pb-1.5 mb-2">
                                        <Scale className="h-4 w-4 text-amber-500 shrink-0" />
                                        <span className="text-[10px] font-extrabold uppercase tracking-widest font-mono">
                                          TANGGAPAN BALIK ADVOKAT TERGUGAT (STRATEGI BERTAHAN)
                                        </span>
                                      </div>
                                      <p className="text-xs text-stone-300 leading-relaxed text-justify italic font-serif">
                                        {evaluation.counterArgText}
                                      </p>
                                    </motion.div>
                                  )}

                                  {/* Edit/Resubmit options */}
                                  <div className="flex justify-end">
                                    <button
                                      onClick={() => {
                                        playGavelTap();
                                        setSubmittedAnswers(prev => ({
                                          ...prev,
                                          [answerKey]: false
                                        }));
                                      }}
                                      className="flex items-center space-x-1.5 rounded border border-stone-300 bg-white px-3 py-1.5 text-xs font-bold text-stone-700 hover:bg-stone-50 hover:text-stone-900 transition-all shadow-xs"
                                      id={`btn-revise-${q.id}`}
                                    >
                                      <RotateCcw className="h-3 w-3 text-stone-500" />
                                      <span>Revisi Draf Pleidoi (Tulis Ulang)</span>
                                    </button>
                                  </div>
                                </motion.div>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Navigation inside courtroom */}
                    <div className="border-t border-stone-100 mt-8 pt-4 flex flex-col sm:flex-row items-center justify-between gap-4">
                      <div className="text-xs text-stone-500">
                        {isDefendantFullyAnswered(activeDefendant.id) ? (
                          <span className="text-emerald-700 font-semibold flex items-center space-x-1">
                            <CheckCircle className="h-3.5 w-3.5 inline mr-1" />
                            <span>Pemeriksaan Sidang {activeDefendant.name} Selesai.</span>
                          </span>
                        ) : (
                          <span>Menunggu semua pertanyaan dijawab...</span>
                        )}
                      </div>

                      <div className="flex space-x-2 w-full sm:w-auto justify-end">
                        <button
                          onClick={() => {
                            // Find next incomplete defendant
                            const currentIndex = DEFENDANTS_DATA.findIndex((d) => d.id === selectedDefendantId);
                            const nextIndex = (currentIndex + 1) % DEFENDANTS_DATA.length;
                            setSelectedDefendantId(DEFENDANTS_DATA[nextIndex].id);
                          }}
                          className="w-full sm:w-auto flex items-center justify-center space-x-1.5 rounded bg-emerald-950 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-900 transition-all shadow"
                        >
                          <span>Pemeriksaan Tergugat Berikutnya</span>
                          <ChevronRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </>
          )}

          {/* TAB 3: SANDBOX ALAT BUKTI / THE EVIDENCE MODIFIERS */}
          {activeTab === "sandbox" && (
            <div className="col-span-1 lg:col-span-3">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-lg border border-stone-200 bg-white p-6 shadow-sm"
              >
                <div className="border-b border-stone-100 pb-4">
                  <div className="flex items-center space-x-2 text-emerald-950">
                    <Sliders className="h-6 w-6 text-amber-600" />
                    <h2 className="font-serif text-2xl font-bold">Simulator & Sandbox Kekuatan Advokasi</h2>
                  </div>
                  <p className="text-sm text-stone-500">
                    Hukum perdata bersifat argumentatif dan berbasis bukti legalitas. Cobalah menambahkan bukti-bukti tambahan di bawah ini untuk melihat bagaimana probabilitas putusan majelis hakim berubah secara instan!
                  </p>
                </div>

                {/* Toolbar Row */}
                <div className="mt-5 flex flex-col md:flex-row md:items-center justify-between gap-3 bg-stone-50 border border-stone-200/60 rounded-xl p-4">
                  <div className="flex items-center space-x-2 text-stone-700">
                    <ArrowUpDown className="h-4 w-4 text-amber-600 shrink-0" />
                    <span className="text-xs font-bold uppercase tracking-wider font-mono">
                      Urutkan Bukti Tambahan (Sandbox):
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => {
                        playGavelTap();
                        setSandboxSort("default");
                      }}
                      className={`px-3 py-1.5 rounded text-xs font-bold transition-all ${
                        sandboxSort === "default"
                          ? "bg-emerald-950 text-white shadow-sm"
                          : "bg-white text-stone-600 hover:bg-stone-105 border border-stone-200"
                      }`}
                      id="sort-sandbox-default"
                    >
                      Default
                    </button>
                    <button
                      onClick={() => {
                        playGavelTap();
                        setSandboxSort("points-desc");
                      }}
                      className={`px-3 py-1.5 rounded text-xs font-bold transition-all ${
                        sandboxSort === "points-desc"
                          ? "bg-emerald-950 text-white shadow-sm"
                          : "bg-white text-stone-600 hover:bg-stone-105 border border-stone-200"
                      }`}
                      id="sort-sandbox-points-desc"
                    >
                      Poin Tertinggi (15 → 10)
                    </button>
                    <button
                      onClick={() => {
                        playGavelTap();
                        setSandboxSort("points-asc");
                      }}
                      className={`px-3 py-1.5 rounded text-xs font-bold transition-all ${
                        sandboxSort === "points-asc"
                          ? "bg-emerald-950 text-white shadow-sm"
                          : "bg-white text-stone-600 hover:bg-stone-105 border border-stone-200"
                      }`}
                      id="sort-sandbox-points-asc"
                    >
                      Poin Terendah (10 → 15)
                    </button>
                    <button
                      onClick={() => {
                        playGavelTap();
                        setSandboxSort("status");
                      }}
                      className={`px-3 py-1.5 rounded text-xs font-bold transition-all ${
                        sandboxSort === "status"
                          ? "bg-emerald-950 text-white shadow-sm"
                          : "bg-white text-stone-600 hover:bg-stone-105 border border-stone-200"
                      }`}
                      id="sort-sandbox-status"
                    >
                      Sedang Aktif Dahulu
                    </button>
                  </div>
                </div>

                {(() => {
                  const evidenceCardsList = [
                    {
                      id: "witnesses1974",
                      title: "Saksi Batas & Transaksi Tahun 1974",
                      points: 10,
                      description: "Saksi hidup (tetangga batas tanah yang berumur lanjut atau sesepuh desa Salatiga) yang melihat langsung prosesi penyerahan uang di tahun 1974 dan mengetahui bahwa pembelian tersebut sungguh terjadi secara iktikad baik tanpa paksaan.",
                      icon: <Users className="h-6 w-6" />,
                      active: hasWitnesses1974,
                      toggle: () => {
                        playGavelTap();
                        setHasWitnesses1974(!hasWitnesses1974);
                      },
                      btnLabelActive: "✓ Dihadirkan di Sidang",
                      btnLabelInactive: "Belum Ditemukan",
                      pointsLabel: "+10 Poin Sidang",
                      isSpecial: false,
                      pulse: false,
                      toggleId: "toggle-witness-evidence"
                    },
                    {
                      id: "lurahCertificate",
                      title: "Surat Keterangan Riwayat Tanah (Sporadik)",
                      points: 10,
                      description: "Lurah Salatiga menerbitkan Surat Keterangan Riwayat Tanah secara resmi yang mencatat bahwa para Tergugat memang telah menguasai fisik tanah tersebut tanpa sengketa internal keluarga dan tercatat di buku letter C Kelurahan.",
                      icon: <FileText className="h-6 w-6" />,
                      active: hasLurahCertificate,
                      toggle: () => {
                        playGavelTap();
                        setHasLurahCertificate(!hasLurahCertificate);
                      },
                      btnLabelActive: "✓ Dikantongi Pengacara",
                      btnLabelInactive: "Belum Diminta",
                      pointsLabel: "+10 Poin Sidang",
                      isSpecial: false,
                      pulse: false,
                      toggleId: "toggle-lurah-evidence"
                    },
                    {
                      id: "taxRemediation",
                      title: "Pembayaran Retrospektif & Balik Nama Pajak",
                      points: 10,
                      description: "Tergugat secara resmi membayarkan denda pajak tertunggak and melakukan pengajuan balik nama SPPT PBB ke Dispenda Salatiga, sehingga porsi kontribusi pajak melonjak seimbang, menggugurkan dominasi administrasi Penggugat.",
                      icon: <Coins className="h-6 w-6" />,
                      active: hasTaxRemediation,
                      toggle: () => {
                        playGavelTap();
                        setHasTaxRemediation(!hasTaxRemediation);
                      },
                      btnLabelActive: "✓ Tagihan Pajak Lunas",
                      btnLabelInactive: "Masih Nunggak Pajak",
                      pointsLabel: "+10 Poin Sidang",
                      isSpecial: false,
                      pulse: false,
                      toggleId: "toggle-pbb-remediation"
                    },
                    {
                      id: "keyWitnessEka",
                      title: "Saksi Kunci AJB: Eka",
                      points: 10,
                      description: "Saksi kunci yang menyaksikan serta mendampingi langsung penandatanganan Akta Jual Beli (AJB) tahun 2026. Kehadiran Eka sebagai saksi kunci menegaskan keaslian tanda tangan para ahli waris penjual di hadapan PPAT Salatiga.",
                      icon: <UserCheck className="h-6 w-6" />,
                      active: hasKeyWitnessEka,
                      toggle: () => {
                        playGavelTap();
                        setHasKeyWitnessEka(!hasKeyWitnessEka);
                      },
                      btnLabelActive: "✓ Eka Memberi Kesaksian",
                      btnLabelInactive: "Eka Belum Dipanggil",
                      pointsLabel: "+10 Poin Sidang",
                      isSpecial: false,
                      pulse: true,
                      toggleId: "toggle-witness-eka"
                    },
                    {
                      id: "expertWitnessYuan",
                      title: "Saksi Ahli Agraria: Yuan Nugroho",
                      points: 15,
                      description: '"Peralihan hak tahun 1974 sah secara adat materiil (Terang & Tunai) walau lisan. Penguasaan fisik 50 tahun dilindungi Pasal 24 (2) PP 24/1997, menggugurkan hak tuntut Penggugat berasaskan Rechtsverwerking."',
                      icon: <Gavel className="h-6 w-6" />,
                      active: hasExpertWitnessYuan,
                      toggle: () => {
                        playGavelTap();
                        setHasExpertWitnessYuan(!hasExpertWitnessYuan);
                      },
                      btnLabelActive: "✓ Yuan Bersumpah/Saksi",
                      btnLabelInactive: "Yuan Belum Bersumpah",
                      pointsLabel: "+15 Poin Spesial",
                      isSpecial: true,
                      pulse: true,
                      italicPara: true,
                      toggleId: "toggle-witness-yuan"
                    }
                  ];

                  const sortedList = [...evidenceCardsList].sort((a, b) => {
                    if (sandboxSort === "points-desc") {
                      return b.points - a.points;
                    }
                    if (sandboxSort === "points-asc") {
                      return a.points - b.points;
                    }
                    if (sandboxSort === "status") {
                      if (a.active && !b.active) return -1;
                      if (!a.active && b.active) return 1;
                    }
                    return 0;
                  });

                  return (
                    <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {sortedList.map((card) => (
                        <motion.div
                          layout
                          key={card.id}
                          transition={{ type: "spring", damping: 20, stiffness: 120 }}
                          className={`rounded-xl border p-5 transition-all ${
                            card.active 
                              ? card.isSpecial
                                ? "bg-amber-50/50 border-amber-500 shadow-md animate-[pulse_3s_infinite]" 
                                : card.pulse
                                  ? "bg-emerald-50/50 border-emerald-650 shadow-sm animate-[pulse_3s_infinite]" 
                                  : "bg-emerald-50/50 border-emerald-650 shadow-sm"
                              : "bg-white border-stone-200 hover:border-stone-300"
                          }`}
                        >
                          <div className="flex justify-between items-start">
                            <div className="p-2 rounded bg-amber-100 text-amber-800">
                              {card.icon}
                            </div>
                            <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded shadow-sm ${
                              card.isSpecial 
                                ? "bg-gradient-to-r from-amber-600 to-amber-700 text-white" 
                                : "bg-emerald-700 text-white"
                            }`}>
                              {card.pointsLabel}
                            </span>
                          </div>
                          <h3 className="font-serif text-base font-bold text-emerald-950 mt-4">{card.title}</h3>
                          {card.italicPara ? (
                            <p className="text-xs text-stone-600 mt-2 leading-relaxed font-serif italic bg-amber-510/5 border border-amber-500/15 p-2.5 rounded text-justify">
                              {card.description}
                            </p>
                          ) : (
                            <p className="text-xs text-stone-600 mt-2 leading-relaxed">
                              {card.description}
                            </p>
                          )}
                          <div className="mt-6 flex items-center justify-between pt-4 border-t border-stone-100">
                            <label className="text-xs font-bold text-stone-500 uppercase tracking-wider block">Status Bukti Sidang:</label>
                            <button
                              onClick={card.toggle}
                              className={`rounded px-4 py-1.5 text-xs font-bold transition-all ${
                                card.active
                                  ? card.isSpecial
                                    ? "bg-amber-700 text-white shadow"
                                    : "bg-emerald-750 text-white shadow"
                                  : "bg-stone-100 text-stone-600 hover:bg-stone-200"
                              }`}
                              id={card.toggleId}
                            >
                              {card.active ? card.btnLabelActive : card.btnLabelInactive}
                            </button>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  );
                })()}

                <div className="mt-8 bg-stone-50 border border-stone-200/60 rounded-xl p-6">
                  <h3 className="font-serif text-lg font-bold text-emerald-950 mb-2">Mengapa Bukti Tambahan ini Begitu Penting?</h3>
                  <p className="text-xs text-stone-600 leading-relaxed text-justify">
                    Dalam persidangan perdata Indonesia, instrumen <strong>alat bukti tertulis</strong> dan <strong>keterangan saksi</strong> menempati kedudukan tertinggi (Pasal 1866 KUHPerdata). Walaupun alas hak awal berupa transaksi 1974 tanpa AJB adalah formalitas yang cacat pembuktiannya menurut ketentuan pendaftaran tanah tanah negara modern (PP 24/1997), hakim perdata di Pengadilan Negeri Salatiga selalu mencari <strong>kebenaran materiil</strong> (material truth). Kesaksian sesepuh tentang pembelian masa lalu dipadu dengan Surat Keterangan Riwayat Tanah dari Lurah mengubah status penguasaan fisik Tergugat yang mulanya dicurigai ilegal menjadi berhak dilindungi hukum sebagai pemegang sah adat (Alas Hak Tradisional / Bekas Tanah Kas Desa / Girik).
                  </p>
                </div>

                <div className="mt-6 flex justify-end">
                  <button
                    onClick={() => setActiveTab("simulation")}
                    className="flex items-center space-x-2 rounded-md bg-emerald-950 px-5 py-2.5 text-xs font-bold text-white hover:bg-emerald-900 transition-all shadow"
                  >
                    <span>Kembali ke Uji Pertanyaan Hakim</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </motion.div>
            </div>
          )}

          {/* TAB 4: DOKTRIN & MATERI HUKUM */}
          {activeTab === "doctrine" && (
            <div className="col-span-1 lg:col-span-3">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-lg border border-stone-200 bg-white p-6 shadow-sm"
              >
                <div className="border-b border-stone-100 pb-4">
                  <div className="flex items-center space-x-2 text-emerald-950">
                    <BookOpen className="h-6 w-6 text-amber-600" />
                    <h2 className="font-serif text-2xl font-bold">Kamus & Doktrin Regulasi Hukum Agraria Indonesia</h2>
                  </div>
                  <p className="text-sm text-stone-500">
                    Pelajari asas-asas dasar hukum perdata sengketa tanah yang melandasi perdebatan kasus ini di Pengadilan Negeri Salatiga.
                  </p>
                </div>

                <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6 font-sans">
                  <div className="rounded-lg border border-stone-200 p-4 bg-stone-50">
                    <h3 className="font-serif text-base font-bold text-emerald-900">1. Asas Rechtsverwerking (Pelepasan Hak)</h3>
                    <p className="text-xs text-stone-600 mt-2 leading-relaxed text-justify">
                      Suatu doktrin hukum adat dan perdata yang menyatakan bahwa jika seseorang membiarkan tanahnya dikuasai secara fisik oleh orang lain dengan iktikad baik selama puluhan tahun (umumnya di atas 20 tahun) secara terus menerus tanpa adanya keberatan tertulis, maka hak menuntut hukum dari pemilik lama dianggap gugur atau lepas demi ketertiban sosial.
                    </p>
                  </div>

                  <div className="rounded-lg border border-stone-200 p-4 bg-stone-50">
                    <h3 className="font-serif text-base font-bold text-emerald-900">2. Kedudukan SPPT PBB di Mata Hukum</h3>
                    <p className="text-xs text-stone-600 mt-2 leading-relaxed text-justify">
                      Berdasarkan Yurisprudensi Mahkamah Agung RI No. 34 K/Sip/1973, Surat Pajak Bumi dan Bangunan (SPPT PBB / Girik / IPEDA) <strong>bukanlah tanda bukti hak milik mutlak</strong> atas tanah. Lembaran pajak hanyalah bukti administrasi perpajakan yang menunjukkan kewajiban setoran perpajakan negara, sehingga pembayaran pajak 14 kali oleh Penggugat tidak secara otomatis mematikan hak penguasaan fisik Tergugat.
                    </p>
                  </div>

                  <div className="rounded-lg border border-stone-200 p-4 bg-stone-50">
                    <h3 className="font-serif text-base font-bold text-emerald-900">3. Asas Terang dan Tunai (Jual Beli Adat)</h3>
                    <p className="text-xs text-stone-600 mt-2 leading-relaxed text-justify">
                      Sesuai Undang-Undang Pokok Agraria (UUPA No. 5 Tahun 1960), dasar pemindahan hak milik tanah berlandaskan hukum adat yang mewajibkan transaksi dilakukan secara <strong>Terang</strong> (disaksikan perangkat desa dan terbuka di masyarakat) dan <strong>Tunai</strong> (harga dibayar lunas seketika). Meskipun tidak dihadiri notaris PPAT, jika memenuhi syarat terang-tunai, transaksi tetap sah mengikat secara hukum.
                    </p>
                  </div>

                  <div className="rounded-lg border border-stone-200 p-4 bg-stone-50">
                    <h3 className="font-serif text-base font-bold text-emerald-900">4. Niet Ontvankelijke Verklaard (Gugatan NO)</h3>
                    <p className="text-xs text-stone-600 mt-2 leading-relaxed text-justify">
                      Keputusan hakim yang menyatakan gugatan penggugat tidak dapat diterima akibat cacat formil. Contohnya adalah gugatan salah alamat pelaku (error in persona), gugatan mengaburkan batas atau tidak menyebut batas wilayah tanah objek perkara dengan tepat (obscuur libel), atau gugatan diajukan di instansi penuntut yang salah kompetensi absolutnya.
                    </p>
                  </div>
                </div>

                <div className="mt-8 rounded-lg bg-emerald-50 border border-emerald-250 p-4 text-xs">
                  <h4 className="font-bold text-emerald-950 mb-1">Rujukan Hukum Acara & Yurisprudensi Kunci:</h4>
                  <ul className="list-disc pl-4 space-y-1 text-emerald-800">
                    <li><strong>Pasal 1967 KUHPerdata:</strong> Segala tuntutan hukum, baik yang bersifat kebendaan maupun perorangan, hapus karena lewat waktu (daluwarsa) setelah tiga puluh tahun.</li>
                    <li><strong>PP No. 24 Tahun 1997 Pasal 24 ayat (2):</strong> Seseorang yang menguasai fisik tanah selama 20 tahun secara terus-menerus dan terbukti iktikad baik, berhak mendaftarkan konversi kepemilikannya ke BPN.</li>
                    <li><strong>Yurisprudensi MA No. 1324 K/Pdt/1996:</strong> Pembeli tanah yang beriktikad baik wajib dilindungi undang-undang dari segala bentuk pembiayaan tuntutan mundur pemilik asal.</li>
                  </ul>
                </div>
              </motion.div>
            </div>
          )}

        </div>

        {/* RIGHT BAR / BOTTOM PANEL: LIVE LEGAL ANALYSIS PANEL */}
        {activeTab === "simulation" && (
          <div className="mt-6 rounded-lg border border-stone-200 bg-white p-6 shadow-sm">
            <h3 className="font-serif text-lg font-bold text-emerald-950 pb-2 border-b border-stone-100 flex items-center space-x-2">
              <Scale className="h-5 w-5 text-amber-500" />
              <span>Analisis & Estimasi Putusan Majelis PN Salatiga</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
              
              {/* Point gauge */}
              <div className="rounded-lg border border-stone-200 p-4 flex flex-col justify-between space-y-4">
                <div>
                  <h4 className="text-xs font-bold text-stone-400 uppercase tracking-wider">Kekuatan Alat Bukti Pembuktian</h4>
                  <div className="flex items-baseline space-x-2 mt-2">
                    <span className="text-3xl font-extrabold text-emerald-950">{percentageScore}%</span>
                    <span className="text-stone-500 text-xs">Kekokohan Hukum</span>
                  </div>
                </div>
                
                {/* Visual gauge slider */}
                <div className="space-y-1">
                  <div className="h-3 w-full bg-stone-100 rounded-full overflow-hidden flex">
                    <div className="h-full bg-red-500" style={{ width: "45%" }} />
                    <div className="h-full bg-amber-400" style={{ width: "25%" }} />
                    <div className="h-full bg-emerald-600" style={{ width: "30%" }} />
                  </div>
                  <div className="relative pt-1 flex justify-between text-[10px] text-stone-450 font-mono">
                    <span>Lemah (0%)</span>
                    <span>Tengah</span>
                    <span>Kuat (100%)</span>
                  </div>
                  {/* Highlight current ticker */}
                  <div className="h-1.5 w-full bg-stone-100 rounded-full relative">
                    <div 
                      className="absolute -top-1 h-3.5 w-3.5 rounded-full bg-emerald-950 border-2 border-amber-400 -ml-1.5 transition-all duration-300" 
                      style={{ left: `${percentageScore}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Current verdict prediction banner */}
              <div className="rounded-lg border border-stone-200 p-4 bg-stone-50 flex flex-col justify-between">
                <div>
                  <h4 className="text-xs font-bold text-stone-400 uppercase tracking-wider">Proyeksi Putusan Sidang Saat Ini</h4>
                  <div className="mt-2">
                    <span className={`inline-block px-2.5 py-1 rounded text-xs font-extrabold uppercase ${
                      activeVerdictKey === "strong"
                        ? "bg-emerald-100 text-emerald-800 border border-emerald-300"
                        : activeVerdictKey === "medium"
                        ? "bg-amber-100 text-amber-800 border border-amber-300"
                        : "bg-red-100 text-red-800 border border-red-300"
                    }`}>
                      {activeVerdictKey === "strong" ? "Posisi Kuat Aman" : activeVerdictKey === "medium" ? "Risiko Rentan Sengketa" : "Kemungkinan Besar Kalah"}
                    </span>
                    <h5 className="font-serif font-bold text-stone-850 mt-2 text-sm leading-snug">
                      {activeVerdict.title}
                    </h5>
                  </div>
                </div>
                <p className="text-[11px] text-stone-500 italic mt-2">
                  Dihitung berdasarkan kombinasi strategi jawaban Anda ({answeredCount}/{totalQuestionsCount} tuntas) dan faktor sandbox alat bukti.
                </p>
              </div>

              {/* Decision generation actions */}
              <div className="rounded-lg border border-amber-250 bg-amber-50/50 p-4 flex flex-col justify-between">
                <div>
                  <h4 className="text-xs font-bold text-amber-800 uppercase tracking-wider flex items-center space-x-1">
                    <Award className="h-4 w-4" />
                    <span>Draf Putusan Pengadilan</span>
                  </h4>
                  <p className="text-xs text-stone-600 mt-2 leading-relaxed">
                    {answeredCount < totalQuestionsCount 
                      ? "Harap tuntaskan semua pertanyaan sidang di atas agar mahkamah dapat merumuskan draf putusan yang sah secara paripurna."
                      : "Semua Tergugat telah bersaksi. Ketuk tombol di bawah untuk membacakan dan membedah amar putusan Pengadilan Negeri Salatiga!"
                    }
                  </p>
                </div>
                
                <div className="mt-4">
                  <button
                    disabled={answeredCount < totalQuestionsCount}
                    onClick={() => {
                      playGavelTap();
                      setShowVerdictModal(true);
                    }}
                    className={`w-full py-2.5 rounded text-xs font-bold flex items-center justify-center space-x-2 transition-all cursor-pointer ${
                      answeredCount < totalQuestionsCount
                        ? "bg-stone-200 text-stone-400 cursor-not-allowed"
                        : "bg-emerald-950 text-white hover:bg-emerald-900 shadow-md"
                    }`}
                    id="btn-view-verdict"
                  >
                    {answeredCount < totalQuestionsCount ? (
                      <>
                        <Lock className="h-3.5 w-3.5" />
                        <span>Kunci Putusan ({answeredCount}/{totalQuestionsCount})</span>
                      </>
                    ) : (
                      <>
                        <Gavel className="h-3.5 w-3.5 text-amber-400" />
                        <span>BACAKAN AMAR PUTUSAN SIDANG</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

            </div>
          </div>
        )}

      </main>

      {/* FOOTER GENERAL DESIGN BOUNDARIES */}
      <footer className="mt-16 border-t border-stone-200 bg-stone-100 text-stone-500 py-8">
        <div className="mx-auto max-w-7xl px-4 text-center lg:px-8">
          <p className="text-xs font-serif italic text-stone-600">
            &ldquo;Demi Keadilan Berdasarkan Ketuhanan Yang Maha Esa&rdquo;
          </p>
          <p className="text-[11px] mt-2 text-stone-400">
            Simulasi Edukasi Hukum • Pengadilan Negeri Salatiga • Kasus Sengketa Tanah Tanpa AJB 1974 & SPPT Pajak Ganda
          </p>
        </div>
      </footer>

      {/* VERDICT SUMMARY MODAL (ELEGANT INDONESIAN TRIAL DECISION PAPERWORK) */}
      <AnimatePresence>
        {showVerdictModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs">
            <motion.div
              initial={{ 
                opacity: 0, 
                scaleY: 0.01,
                scaleX: 0.8,
                rotateX: -25,
                transformPerspective: 2000,
                transformOrigin: "center"
              }}
              animate={{ 
                opacity: 1, 
                scaleY: 1,
                scaleX: 1,
                rotateX: 0,
                transition: { 
                  duration: 1.2,
                  ease: [0.16, 1, 0.3, 1] // Custom cubic-bezier for a grand, slow opening/unrolling paperwork ceremony
                } 
              }}
              exit={{ 
                opacity: 0, 
                scaleY: 0.05,
                scaleX: 0.95,
                rotateX: 10,
                transition: { duration: 0.4, ease: "easeIn" }
              }}
              className="relative w-full max-w-3xl overflow-hidden rounded-xl border border-stone-300 bg-stone-50 shadow-2xl"
            >
              {/* Official legal paper header wrap */}
              <div className="bg-emerald-950 text-white p-6 relative">
                <div className="absolute top-2 right-4 text-[10px] font-mono tracking-widest text-emerald-300">SALINAN PUTUSAN RESMI</div>
                <div className="flex items-center space-x-3">
                  <div className="rounded bg-amber-500 p-2 text-emerald-950">
                    <Gavel className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg font-bold tracking-tight text-white">Amar Putusan Pengadilan Negeri Salatiga</h3>
                    <p className="font-serif text-xs italic text-stone-300">{CASE_OVERVIEW.caseNumber}</p>
                  </div>
                </div>
              </div>

              {/* Scrolled paper scroll design body */}
              <div className="max-h-[70vh] overflow-y-auto p-8 font-sans text-stone-850">
                
                {/* Court header logo representation */}
                <div className="text-center pb-6 border-b border-double border-stone-300 mb-6">
                  <span className="font-serif text-xs font-bold uppercase block tracking-widest text-[#2f5139]">P U T U S A N</span>
                  <span className="font-serif text-sm font-bold uppercase block mt-1 tracking-wide">NOMOR 74/Pdt.G/2026/PN Slt</span>
                  <span className="font-serif text-xs italic block mt-3">DEMI KEADILAN BERDASARKAN KETUHANAN YANG MAHA ESA</span>
                </div>

                <div className="space-y-6">
                  {/* 1. Statement of the Case */}
                  <div>
                    <h4 className="text-xs font-extrabold uppercase text-emerald-900 tracking-wider font-mono">I. Duduk Perkara Ringkas</h4>
                    <p className="text-xs text-stone-600 mt-2 leading-relaxed text-justify">
                      Bahwa Penggugat mengajukan gugatan atas kepemilikan tanah sengketa di Salatiga, berlandaskan kepemilikan 14 lembar SPPT Pajak Bumi dan Bangunan atas nama wajib pajak lama. Sementara Tergugat (Para Tergugat I-V: Ngadikin, dkk) membantah dalil tersebut dengan menyatakan telah mendiami, menguasai fisik, mendirikan bangunan rumah tangga, dan bercocok tanam secara terus-menerus sejak transaksi di bawah tangan tahun 1974.
                    </p>
                  </div>

                  {/* 2. Judicial Weighing */}
                  <div>
                    <h4 className="text-xs font-extrabold uppercase text-emerald-900 tracking-wider font-mono">II. Pertimbangan Hukum Majelis Hakim</h4>
                    <div className="bg-white border rounded p-4 mt-2">
                      <div className="flex justify-between items-center pb-2 border-b border-stone-100">
                        <span className="text-xs text-stone-500">Skor Persidangan Terkadar: <strong>{percentageScore}/100</strong></span>
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          activeVerdictKey === "strong" ? "bg-emerald-100 text-emerald-800" : activeVerdictKey === "medium" ? "bg-amber-100 text-amber-800" : "bg-red-100 text-red-800"
                        }`}>
                          Indeks Keadilan: {percentageScore >= 75 ? "Kuat" : percentageScore >= 50 ? "Sedang" : "Lemah"}
                        </span>
                      </div>
                      
                      <p className="text-xs text-stone-700 leading-relaxed text-justify mt-3">
                        {activeVerdict.analysis}
                      </p>

                      {hasKeyWitnessEka && hasExpertWitnessYuan && (
                        <div className="mt-3.5 p-3.5 bg-gradient-to-r from-emerald-500/10 to-teal-500/10 border border-emerald-600/20 rounded-lg text-xs text-emerald-950 flex items-start gap-2.5" id="perfect-evidence-composition-badge">
                          <CheckCircle className="h-4 w-4 text-emerald-700 shrink-0 mt-0.5" />
                          <div>
                            <strong className="text-emerald-900 block font-bold uppercase tracking-wide">Komposisi Bukti Sempurna (Tergugat Sah Menang)</strong>
                            Perpaduan kesaksian asli dari Saksi Kunci AJB (Eka) dan dasar teoretis ilmiah dari Saksi Ahli Agraria (Yuan Nugroho) meluncurkan yurisprudensi pertahanan yang tak terpatahkan. Penggugat tidak berkutik dan dinyatakan kalah mutlak!
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* 3. The Absolute Verdict Verdict */}
                  <div>
                    <h4 className="text-xs font-extrabold uppercase text-emerald-900 tracking-wider font-mono">III. AMAR PUTUSAN (MENGADILI)</h4>
                    <div className="border-l-4 border-emerald-800 bg-emerald-50/50 p-4 rounded mt-2">
                      <p className="font-serif font-bold text-sm text-emerald-950">
                        {activeVerdict.title}
                      </p>
                      <p className="text-xs text-stone-600 mt-2 leading-relaxed">
                        {activeVerdict.summary}
                      </p>
                    </div>
                  </div>

                  {/* 4. Strategic recommendations for lawyers / defendants */}
                  <div>
                    <h4 className="text-xs font-extrabold uppercase text-amber-800 tracking-wider font-mono">IV. Rekomendasi Taktis & Langkah Hukum Selanjutnya</h4>
                    <p className="text-xs text-stone-500 italic mt-1">Berikut adalah saran yuridis berdasarkan status pertahanan perkara Anda saat ini:</p>
                    <ul className="mt-2.5 space-y-2">
                      {activeVerdict.recommendations.map((rec, idx) => (
                        <li key={idx} className="flex space-x-2 items-start text-xs text-stone-700">
                          <CheckCircle className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{rec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                </div>

                {/* Simulated Stamp and Signatures */}
                <div className="mt-8 pt-6 border-t border-stone-200 flex justify-between text-xs text-stone-600">
                  <div className="italic">
                    Kepaniteraan Perdata<br />PN Salatiga
                    <div className="h-10"></div>
                    <strong>( S u m a r t o, S.H. )</strong><br />
                    Panitera Pengganti
                  </div>
                  <div className="text-right">
                    Salatiga, 25 Mei 2026<br />
                    Ketua Majelis Hakim PN Salatiga,
                    <div className="h-10 flex justify-end items-center px-4">
                      {/* Stylized Red Seal / Stempel Basah with Framer Motion entry animation */}
                      <motion.span
                        initial={{ scale: 0, rotate: -45, opacity: 0 }}
                        animate={{ scale: 1, rotate: 12, opacity: 1 }}
                        transition={{ type: "spring", damping: 10, stiffness: 100, delay: 0.2 }}
                        className="inline-block border-2 border-red-500 text-red-500 font-bold font-mono text-[9px] uppercase px-2 py-0.5 rounded-full"
                      >
                        PN SALATIGA APPROVED
                      </motion.span>
                    </div>
                    <strong>( Dr. Hermawan, S.H., M.Hum. )</strong><br />
                    NIP. 19741212 200312 1 002
                  </div>
                </div>

              </div>

              {/* Action area footer */}
              <div className="bg-stone-100 px-6 py-4 flex flex-wrap gap-2 justify-end items-center border-t border-stone-200">
                {/* Cloud Saving Action */}
                {!currentUser ? (
                  <button
                    onClick={handleGoogleSignIn}
                    className="rounded bg-amber-500 hover:bg-amber-450 px-4 py-2 text-xs font-bold text-emerald-950 transition-all shadow-md flex items-center space-x-1 cursor-pointer"
                  >
                    <User className="h-4 w-4 text-emerald-950" />
                    <span>Masuk Google untuk Abadikan Vonis</span>
                  </button>
                ) : (
                  <button
                    disabled={isSavingVerdict || hasSavedCurrentVerdict}
                    onClick={async () => {
                      setIsSavingVerdict(true);
                      try {
                        const verdictDoc = doc(db, "verdicts", currentUser.uid);
                        await setDoc(verdictDoc, {
                          userId: currentUser.uid,
                          displayName: currentUser.displayName || "Saksi / Advokat",
                          score: percentageScore,
                          verdictKey: activeVerdictKey,
                          verdictTitle: activeVerdict.title,
                          submittedAt: serverTimestamp(),
                        });
                        setHasSavedCurrentVerdict(true);
                        playGavelTap();
                      } catch (err) {
                        console.error("Gagal merekam putusan ke konsensus:", err);
                      } finally {
                        setIsSavingVerdict(false);
                      }
                    }}
                    className={`rounded px-4 py-2 text-xs font-bold transition-all shadow-md flex items-center space-x-1.5 ${
                      hasSavedCurrentVerdict 
                        ? "bg-emerald-100 text-emerald-800 border border-emerald-300 cursor-not-allowed" 
                        : isSavingVerdict 
                          ? "bg-stone-300 text-stone-500 cursor-wait" 
                          : "bg-amber-600 hover:bg-amber-500 text-white cursor-pointer"
                    }`}
                    id="btn-save-verdict-history"
                  >
                    {hasSavedCurrentVerdict ? (
                      <>
                        <CheckCircle className="h-4 w-4 text-emerald-700 shrink-0" />
                        <span>Vonis Anda Mengisi Konsensus!</span>
                      </>
                    ) : isSavingVerdict ? (
                      <span>Mencatat ke Lembar Negara...</span>
                    ) : (
                      <>
                        <Award className="h-4 w-4 text-amber-200 shrink-0" />
                        <span>Abadikan Putusan Sidang</span>
                      </>
                    )}
                  </button>
                )}

                <button
                  onClick={() => setShowVerdictModal(false)}
                  className="rounded bg-emerald-950 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-900 transition-all shadow-md cursor-pointer"
                  id="btn-close-verdict"
                >
                  Selesai & Tutup Salinan
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
