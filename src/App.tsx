import { useState, useEffect, useMemo } from "react";
import {
  Calendar as CalendarIcon,
  Flame,
  Dumbbell,
  Droplets,
  Sparkles,
  Plus,
  Minus,
  CheckCircle,
  AlertTriangle,
  Heart,
  Info,
  ChevronRight,
  Coffee,
  XCircle,
  Compass,
  ShieldCheck,
  Trash2,
  Send,
  RefreshCw,
  ClipboardList,
  MapPin,
  Activity,
  Smile,
  Frown,
  Check,
  Camera,
  Image
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import ReactMarkdown from "react-markdown";

import { SUPPLEMENT_STACK, NUTRI_DESAYUNOS, NUTRI_ALMUERZOS, NUTRI_SNACKS, NUTRI_CENAS, PROHIBITED_FOODS, TRAVEL_SURVIVAL_TIPS } from "./data";
import { DailyLog, ChatMessage } from "./types";

export default function App() {
  // Current Selected Date (defaults to today's local date in YYYY-MM-DD)
  const getTodayStr = () => {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  const [selectedDate, setSelectedDate] = useState<string>(getTodayStr());
  const [logs, setLogs] = useState<{ [dateStr: string]: DailyLog }>({});
  
  // Weight Tracking State (Starting at 89 kg)
  const [currentWeight, setCurrentWeight] = useState<number>(89);
  
  // Custom Digestive State (Gastritis active check)
  const [gastricState, setGastricState] = useState<"Calmada" | "Sensible" | "Activa">("Calmada");

  // Tabs for navigation
  const [activeTab, setActiveTab] = useState<"checklist" | "diet" | "travel" | "ai-nutritionist">("checklist");

  // Disliked foods and meal selection indexes
  const [dislikedFoods, setDislikedFoods] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem("danex_disliked_foods");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [dislikedInput, setDislikedInput] = useState<string>("");

  const [desayunoIdx, setDesayunoIdx] = useState<number>(() => {
    const saved = localStorage.getItem("danex_desayuno_idx");
    return saved ? parseInt(saved, 10) : 0;
  });
  const [almuerzoIdx, setAlmuerzoIdx] = useState<number>(() => {
    const saved = localStorage.getItem("danex_almuerzo_idx");
    return saved ? parseInt(saved, 10) : 0;
  });
  const [snackIdx, setSnackIdx] = useState<number>(() => {
    const saved = localStorage.getItem("danex_snack_idx");
    return saved ? parseInt(saved, 10) : 0;
  });
  const [cenaIdx, setCenaIdx] = useState<number>(() => {
    const saved = localStorage.getItem("danex_cena_idx");
    return saved ? parseInt(saved, 10) : 0;
  });

  const handleAddDislikedFood = (food: string) => {
    const clean = food.toLowerCase().trim();
    if (!clean) return;
    if (dislikedFoods.includes(clean)) return;
    const updated = [...dislikedFoods, clean];
    setDislikedFoods(updated);
    localStorage.setItem("danex_disliked_foods", JSON.stringify(updated));
  };

  const handleRemoveDislikedFood = (food: string) => {
    const updated = dislikedFoods.filter(f => f !== food);
    setDislikedFoods(updated);
    localStorage.setItem("danex_disliked_foods", JSON.stringify(updated));
  };

  const handleRotateDesayuno = () => {
    const nextVal = desayunoIdx + 1;
    setDesayunoIdx(nextVal);
    localStorage.setItem("danex_desayuno_idx", String(nextVal));
  };

  const handleRotateAlmuerzo = () => {
    const nextVal = almuerzoIdx + 1;
    setAlmuerzoIdx(nextVal);
    localStorage.setItem("danex_almuerzo_idx", String(nextVal));
  };

  const handleRotateSnack = () => {
    const nextVal = snackIdx + 1;
    setSnackIdx(nextVal);
    localStorage.setItem("danex_snack_idx", String(nextVal));
  };

  const handleRotateCena = () => {
    const nextVal = cenaIdx + 1;
    setCenaIdx(nextVal);
    localStorage.setItem("danex_cena_idx", String(nextVal));
  };

  // Exclusions checking and filter calculations
  const containsDisliked = (textList: string[]) => {
    return textList.some(text => 
      dislikedFoods.some(disliked => text.toLowerCase().includes(disliked.toLowerCase().trim()))
    );
  };

  const filteredDesayunos = useMemo(() => {
    return NUTRI_DESAYUNOS.filter(des => {
      const texts = [des.title, des.tips, ...des.items];
      return !containsDisliked(texts);
    });
  }, [dislikedFoods]);

  const filteredAlmuerzos = useMemo(() => {
    return NUTRI_ALMUERZOS.filter(alm => {
      const texts = [alm.title, alm.tips, ...(alm.days ? [alm.days] : []), ...alm.items];
      return !containsDisliked(texts);
    });
  }, [dislikedFoods]);

  const filteredSnacks = useMemo(() => {
    return NUTRI_SNACKS.filter(sn => {
      const texts = [sn.title, sn.subtitle, sn.benefits, ...sn.items];
      return !containsDisliked(texts);
    });
  }, [dislikedFoods]);

  const filteredCenas = useMemo(() => {
    return NUTRI_CENAS.filter(cen => {
      const texts = [cen.title, cen.tips, ...cen.items];
      return !containsDisliked(texts);
    });
  }, [dislikedFoods]);

  const currentDesayuno = useMemo(() => {
    if (filteredDesayunos.length === 0) return null;
    return filteredDesayunos[desayunoIdx % filteredDesayunos.length];
  }, [filteredDesayunos, desayunoIdx]);

  const currentAlmuerzo = useMemo(() => {
    if (filteredAlmuerzos.length === 0) return null;
    return filteredAlmuerzos[almuerzoIdx % filteredAlmuerzos.length];
  }, [filteredAlmuerzos, almuerzoIdx]);

  const currentSnack = useMemo(() => {
    if (filteredSnacks.length === 0) return null;
    return filteredSnacks[snackIdx % filteredSnacks.length];
  }, [filteredSnacks, snackIdx]);

  const currentCena = useMemo(() => {
    if (filteredCenas.length === 0) return null;
    return filteredCenas[cenaIdx % filteredCenas.length];
  }, [filteredCenas, cenaIdx]);

  // AI Chat States
  const [chatInput, setChatInput] = useState<string>("");
  const [attachedImage, setAttachedImage] = useState<{
    data: string; // clean base64 data without metadata headers
    mimeType: string;
    url: string; // full data URL for visual rendering
  } | null>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Por favor, selecciona un archivo de imagen válido (JPG, PNG, WEBP).");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      const commaIndex = result.indexOf(",");
      if (commaIndex !== -1) {
        const cleanBase64 = result.substring(commaIndex + 1);
        setAttachedImage({
          data: cleanBase64,
          mimeType: file.type,
          url: result,
        });
      }
    };
    reader.onerror = () => {
      alert("Error al leer la imagen seleccionada.");
    };
    reader.readAsDataURL(file);
  };
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>(() => {
    return [
      {
        id: "welcome",
        role: "model",
        text: "¡Hola Danex! Bienvenido a tu consultorio nutricional personal. Como tu Nutricionista Clínico y Deportivo, conozco tu gastritis, tu alergia estricta a la aspirina y salicilatos, y tu demandante rol como Area Manager de Pizza Hut. \n\n¿Tienes alguna duda sobre tu menú de hoy, qué comer en tu hotel en Piura/Pucallpa/Tumbes, o si algún ingrediente contiene salicilatos? Estoy listo para optimizar tu salud.",
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
      }
    ];
  });
  const [isChatLoading, setIsChatLoading] = useState<boolean>(false);
  const [apiError, setApiError] = useState<string | null>(null);

  // Initialize and load state from localStorage on mount
  useEffect(() => {
    const savedLogs = localStorage.getItem("danex_nutri_logs");
    if (savedLogs) {
      try {
        setLogs(JSON.parse(savedLogs));
      } catch (e) {
        console.error("Error loading logs:", e);
      }
    }

    const savedWeight = localStorage.getItem("danex_weight");
    if (savedWeight) {
      const num = parseFloat(savedWeight);
      if (!isNaN(num)) setCurrentWeight(num);
    }

    const savedGastric = localStorage.getItem("danex_gastric");
    if (savedGastric && (savedGastric === "Calmada" || savedGastric === "Sensible" || savedGastric === "Activa")) {
      setGastricState(savedGastric);
    }
  }, []);

  // Sync state helpers to localStorage
  const saveLogs = (newLogs: { [dateStr: string]: DailyLog }) => {
    setLogs(newLogs);
    localStorage.setItem("danex_nutri_logs", JSON.stringify(newLogs));
  };

  const handleWeightChange = (val: number) => {
    setCurrentWeight(val);
    localStorage.setItem("danex_weight", String(val));
  };

  const handleGastricChange = (val: "Calmada" | "Sensible" | "Activa") => {
    setGastricState(val);
    localStorage.setItem("danex_gastric", val);
  };

  // Helper parsing selected date rules
  const dateParsed = useMemo(() => {
    const parsed = new Date(selectedDate + "T00:00:00");
    const dayOfMonth = parsed.getDate();
    const dayOfWeek = parsed.getDay(); // 0 is Sunday, 1 is Monday, etc.
    const isOdd = dayOfMonth % 2 !== 0;
    
    // Formatting for display
    const formattedDate = parsed.toLocaleDateString("es-ES", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });

    return {
      dayOfMonth,
      dayOfWeek,
      isOdd,
      formattedDate,
    };
  }, [selectedDate]);

  // Retrieve or initialize the log for the selected date
  const currentLog = useMemo<DailyLog>(() => {
    return (
      logs[selectedDate] || {
        dateStr: selectedDate,
        supplementsChecked: [],
        waterIntakeLiters: 0,
        gymCompleted: false,
        gymDetails: {
          cardioMinutes: 0,
          cardioIncline: 10,
          didWeights: false,
          notes: "",
        },
      }
    );
  }, [logs, selectedDate]);

  // Supplements list based on Odd/Even day of selected date
  const activeSupplements = useMemo(() => {
    return SUPPLEMENT_STACK.filter((supp) => {
      if (supp.isOddDayOnly) return dateParsed.isOdd;
      if (supp.isEvenDayOnly) return !dateParsed.isOdd;
      return true;
    });
  }, [dateParsed.isOdd]);

  // Handle Supplement Toggle
  const toggleSupplement = (suppId: string) => {
    const activeChecked = [...currentLog.supplementsChecked];
    const index = activeChecked.indexOf(suppId);
    if (index > -1) {
      activeChecked.splice(index, 1);
    } else {
      activeChecked.push(suppId);
    }

    const updatedLog: DailyLog = {
      ...currentLog,
      supplementsChecked: activeChecked,
    };

    saveLogs({
      ...logs,
      [selectedDate]: updatedLog,
    });
  };

  // Handle Water Change
  const updateWater = (amount: number) => {
    const nextWater = Math.max(0, parseFloat((currentLog.waterIntakeLiters + amount).toFixed(2)));
    const updatedLog: DailyLog = {
      ...currentLog,
      waterIntakeLiters: nextWater,
    };

    saveLogs({
      ...logs,
      [selectedDate]: updatedLog,
    });
  };

  // Convert water to exact glass count
  const waterGlasses = Math.min(10, Math.round((currentLog.waterIntakeLiters || 0) / 0.25));

  // Handle Gym Toggle
  const toggleGym = () => {
    const updatedLog: DailyLog = {
      ...currentLog,
      gymCompleted: !currentLog.gymCompleted,
      gymDetails: currentLog.gymCompleted
        ? { cardioMinutes: 0, cardioIncline: 10, didWeights: false, notes: "" }
        : { cardioMinutes: 40, cardioIncline: 10, didWeights: true, notes: "" },
    };

    saveLogs({
      ...logs,
      [selectedDate]: updatedLog,
    });
  };

  // Handle Gym specifics
  const updateGymDetails = (key: string, val: any) => {
    const updatedLog: DailyLog = {
      ...currentLog,
      gymDetails: {
        ...(currentLog.gymDetails || {
          cardioMinutes: 40,
          cardioIncline: 10,
          didWeights: true,
          notes: "",
        }),
        [key]: val,
      },
    };

    saveLogs({
      ...logs,
      [selectedDate]: updatedLog,
    });
  };

  // Calculated completions
  const completionPercentage = useMemo(() => {
    const totalSupps = activeSupplements.length;
    const checkedSupps = currentLog.supplementsChecked.filter((id) =>
      activeSupplements.some((s) => s.id === id)
    ).length;

    const suppPct = totalSupps > 0 ? (checkedSupps / totalSupps) * 40 : 0;
    const waterPct = Math.min(40, ((currentLog.waterIntakeLiters || 0) / 2.5) * 40);
    const gymPct = currentLog.gymCompleted ? 20 : 0;

    return Math.round(suppPct + waterPct + gymPct);
  }, [currentLog, activeSupplements]);

  // AI Chat Request Handler
  const handleSendChat = async (presetText?: string) => {
    const textToSend = presetText || chatInput;
    if (!textToSend.trim() && !attachedImage) return;

    // Clear main input
    if (!presetText) setChatInput("");

    // Read attached state and clear it
    const imagePayload = attachedImage ? attachedImage.data : null;
    const mimePayload = attachedImage ? attachedImage.mimeType : null;
    const urlPayload = attachedImage ? attachedImage.url : null;
    setAttachedImage(null);

    // Add User Message
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      text: textToSend || "Verifica esta foto, por favor.",
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      image: urlPayload || undefined,
    };

    const newHistory = [...chatHistory, userMsg];
    setChatHistory(newHistory);
    setIsChatLoading(true);
    setApiError(null);

    try {
      // Map history to server schema
      const mappedHistory = chatHistory.map((h) => ({
        role: h.role,
        text: h.text,
      }));

      const res = await fetch("/api/nutri/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: textToSend || "Verifica esta foto, por favor.",
          history: mappedHistory,
          imageData: imagePayload,
          mimeType: mimePayload,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Fallo en la comunicación con el nutricionista de Google Gemini.");
      }

      const modelMsg: ChatMessage = {
        id: `model-${Date.now()}`,
        role: "model",
        text: data.text,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };

      setChatHistory((prev) => [...prev, modelMsg]);
    } catch (err: any) {
      console.error(err);
      setApiError(
        err.message?.includes("GEMINI_API_KEY")
          ? "La clave API de Gemini no está configurada aún en el panel de Secretos."
          : err.message || "Error al conectar con el Asistente Clínico. Verifica tu conexión."
      );
    } finally {
      setIsChatLoading(false);
    }
  };

  const clearChatHistory = () => {
    if (confirm("¿Seguro que deseas reiniciar el historial del consultorio IA?")) {
      setChatHistory([
        {
          id: "welcome",
          role: "model",
          text: "¡Hola Danex! Bienvenido de nuevo. ¿En qué puedo asistirte hoy respecto a tu gastritis, suplementos, o menú?",
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
        }
      ]);
    }
  };

  // Get current day meal suggestions highlight bases
  const currentAlmuerzoSug = useMemo(() => {
    if (currentAlmuerzo) {
      return currentAlmuerzo;
    }
    const dow = dateParsed.dayOfWeek;
    // Monday(1), Wednesday(3), Friday(5)
    if (dow === 1 || dow === 3 || dow === 5) {
      return NUTRI_ALMUERZOS[0];
    }
    // Tuesday(2), Thursday(4), Saturday(6)
    if (dow === 2 || dow === 4 || dow === 6) {
      return NUTRI_ALMUERZOS[1];
    }
    // Sunday(0)
    return NUTRI_ALMUERZOS[2];
  }, [dateParsed.dayOfWeek, currentAlmuerzo]);

  return (
    <div id="danex-root" className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans">
      
      {/* Top Banner with Danex Profile & Pizza Hut Regiones context */}
      <header id="header-section" className="bg-gradient-to-r from-emerald-800 to-teal-950 text-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-6 md:py-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight md:text-4xl text-emerald-100 flex items-center gap-2">
              Danex <span className="font-light text-teal-300">NutriCoach & Track</span>
            </h1>
          </div>

          <div className="flex flex-wrap gap-4 items-center bg-teal-900/40 p-4 rounded-xl border border-teal-700/40 backdrop-blur-sm">
            {/* Gastric mucosal state control */}
            <div className="flex flex-col">
              <label className="text-[10px] text-teal-300 font-mono uppercase tracking-wider">Mucosa Gástrica</label>
              <div className="flex items-center gap-1.5 mt-1">
                {(["Calmada", "Sensible", "Activa"] as const).map((st) => (
                  <button
                    key={st}
                    onClick={() => handleGastricChange(st)}
                    className={`px-2 py-0.5 text-xs font-semibold rounded-md transition-all ${
                      gastricState === st
                        ? st === "Calmada"
                          ? "bg-emerald-500 text-white shadow-sm"
                          : st === "Sensible"
                          ? "bg-amber-500 text-white shadow-sm"
                          : "bg-rose-500 text-white shadow-sm"
                        : "bg-teal-950/50 hover:bg-teal-950 text-teal-300"
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            {/* Quick Weight tracker */}
            <div className="flex flex-col text-right">
              <label className="text-[10px] text-teal-300 font-mono uppercase tracking-wider text-left md:text-right">Peso Actual</label>
              <div className="flex items-center gap-1.5 mt-1">
                <button
                  onClick={() => handleWeightChange(Math.max(60, currentWeight - 0.5))}
                  className="p-1 rounded bg-teal-950 hover:bg-teal-800 text-teal-200"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="font-mono font-bold text-lg text-white">
                  {currentWeight.toFixed(1)} <span className="text-xs font-normal text-teal-300">kg</span>
                </span>
                <button
                  onClick={() => handleWeightChange(currentWeight + 0.5)}
                  className="p-1 rounded bg-teal-950 hover:bg-teal-800 text-teal-200"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Global Warnings Banner - Crucial medical alerts */}
        <div className="bg-red-950 border-t border-b border-red-800/50 text-red-200 px-4 py-2 text-xs font-mono">
          <div className="max-w-7xl mx-auto flex items-center justify-between flex-wrap gap-2">
            <span className="flex items-center gap-1.5 font-bold">
              <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
              ALERGIA CRÍTICA: Alérgico a la Aspirina y Salicilatos. Cero tolerancia a compuestos salicílicos.
            </span>
            <span className="text-red-300">Tratamiento capilar: Minoxidil activo + Biotina 10,000 mcg.</span>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main id="main-content" className="flex-1 max-w-7xl w-full mx-auto p-4 md:py-8 flex flex-col gap-6">
        
        {/* Date Selector and Dynamic Day status (Odd / Even) and general progress log */}
        <section id="status-card" className="bg-white p-4 md:p-6 rounded-2xl shadow-sm border border-slate-200 flex flex-col md:flex-row items-stretch justify-between gap-6">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
            <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-100 flex items-center justify-center text-emerald-700">
              <CalendarIcon className="w-6 h-6" />
            </div>
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="border border-slate-300 rounded-md px-2 py-1 text-sm font-semibold bg-slate-50 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
                <span className={`px-2.5 py-0.5 text-xs font-mono font-bold rounded-full ${
                  dateParsed.isOdd 
                    ? "bg-amber-100 text-amber-900 border border-amber-200" 
                    : "bg-purple-100 text-purple-900 border border-purple-200"
                }`}>
                  DÍA {dateParsed.isOdd ? "IMPAR (D3+K2 Activo)" : "PAR (No D3+K2)"}
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-1 capitalize">{dateParsed.formattedDate}</p>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-stretch md:items-center gap-6">
            <div className="flex flex-col justify-center min-w-[200px]">
              <div className="flex justify-between items-center text-xs text-slate-500 mb-1">
                <span className="font-medium">Consistencia del Día</span>
                <span className="font-mono font-bold text-emerald-600">{completionPercentage}%</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
                <motion.div
                  className="bg-emerald-600 h-2.5 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${completionPercentage}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>
              <p className="text-[10px] text-slate-400 mt-1">
                Suplementación (40%) + Agua (40%) + Gimnasio (20%)
              </p>
            </div>

            {/* Quick Summary of day accomplishments */}
            <div className="flex gap-2 items-center text-xs">
              <span className={`p-1.5 rounded-full ${currentLog.supplementsChecked.length >= activeSupplements.length && activeSupplements.length > 0 ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-400"}`}>
                <Check className="w-4 h-4" />
              </span>
              <span className={`p-1.5 rounded-full ${currentLog.waterIntakeLiters >= 2.5 ? "bg-sky-100 text-sky-700 animate-pulse" : "bg-slate-100 text-slate-400"}`}>
                <Droplets className="w-4 h-4" />
              </span>
              <span className={`p-1.5 rounded-full ${currentLog.gymCompleted ? "bg-amber-100 text-amber-700" : "bg-slate-100 text-slate-400"}`}>
                <Dumbbell className="w-4 h-4" />
              </span>
            </div>
          </div>
        </section>

        {/* Diagnostic Warnings when Gastric State is Active/Sensible */}
        <AnimatePresence>
          {gastricState !== "Calmada" && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className={`p-4 rounded-xl border flex items-start gap-3 ${
                gastricState === "Activa" 
                  ? "bg-rose-50 border-rose-200 text-rose-900" 
                  : "bg-amber-50 border-amber-200 text-amber-900"
              }`}>
                <AlertTriangle className={`w-5 h-5 shrink-0 ${gastricState === "Activa" ? "text-rose-600 animate-bounce" : "text-amber-600"}`} />
                <div>
                  <h4 className="font-bold text-sm">
                    Estómago {gastricState === "Activa" ? "Altamente Inflamado (Brote de Gastritis)" : "Sensible con Acidez"}
                  </h4>
                  <p className="text-xs mt-1 leading-relaxed">
                    {gastricState === "Activa" 
                      ? "Evita de inmediato cualquier café, comida condimentada fuerte o atún seco. Prioriza papas amarillas sancochadas frías o entibiadas, puré de zapallo sin lácteos y toma infusión de MUÑA tibia cada 3 horas. No te acuestes hasta pasados 90 minutos de cenar."
                      : "Día de cuidado preventivo. Toma tu desayuno Opción B (melón y leche almendras tibia) y acompaña tus almuerzos con arroz blanco bien lavado y cocido. Modera el ritmo de hidratación: sorbos pequeños constantes, nunca vasos de golpe."}
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Global Tabs Navigation */}
        <div id="navigation-tabs" className="flex border-b border-slate-200 overflow-x-auto gap-1">
          <button
            onClick={() => setActiveTab("checklist")}
            className={`py-3 px-4 font-medium text-xs md:text-sm border-b-2 whitespace-nowrap transition-all flex items-center gap-2 ${
              activeTab === "checklist"
                ? "border-emerald-600 text-emerald-700 bg-emerald-50/50 rounded-t-lg"
                : "border-transparent text-slate-500 hover:text-slate-800 hover:border-slate-300"
            }`}
          >
            <ClipboardList className="w-4 h-4" />
            Checklist Diario
          </button>
          <button
            onClick={() => setActiveTab("diet")}
            className={`py-3 px-4 font-medium text-xs md:text-sm border-b-2 whitespace-nowrap transition-all flex items-center gap-2 ${
              activeTab === "diet"
                ? "border-emerald-600 text-emerald-700 bg-emerald-50/50 rounded-t-lg"
                : "border-transparent text-slate-500 hover:text-slate-800 hover:border-slate-300"
            }`}
          >
            <Heart className="w-4 h-4" />
            Plan Clínico Semanal
          </button>
          <button
            onClick={() => setActiveTab("travel")}
            className={`py-3 px-4 font-medium text-xs md:text-sm border-b-2 whitespace-nowrap transition-all flex items-center gap-2 ${
              activeTab === "travel"
                ? "border-emerald-600 text-emerald-700 bg-emerald-50/50 rounded-t-lg"
                : "border-transparent text-slate-500 hover:text-slate-800 hover:border-slate-300"
            }`}
          >
            <Compass className="w-4 h-4" />
            Guía de Viaje (Pizza Hut)
          </button>
          <button
            onClick={() => setActiveTab("ai-nutritionist")}
            className={`py-3 px-4 font-medium text-xs md:text-sm border-b-2 whitespace-nowrap transition-all flex items-center gap-2 ${
              activeTab === "ai-nutritionist"
                ? "border-emerald-600 text-emerald-700 bg-emerald-50/50 rounded-t-lg font-bold text-emerald-800"
                : "border-transparent text-emerald-600/80 hover:text-emerald-900 hover:border-emerald-300"
            }`}
          >
            <Sparkles className="w-4 h-4 animate-pulse text-amber-500" />
            Consultorio IA Gemini
          </button>
        </div>

        {/* Tab Contents */}
        <div id="tab-outlet" className="min-h-[450px]">
          <AnimatePresence mode="wait">
            
            {/* TAB 1: DAILY CHECKLISTS */}
            {activeTab === "checklist" && (
              <motion.div
                key="checklist-tab"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6"
              >
                {/* Supplement checklist: 7 columns */}
                <div className="lg:col-span-7 flex flex-col gap-6">
                  
                  {/* Supplements Module */}
                  <div className="bg-white p-4 md:p-6 rounded-2xl border border-slate-200 shadow-sm">
                    <div className="flex justify-between items-center mb-4">
                      <div>
                        <h3 className="font-bold text-lg text-slate-800">Stack de Suplementación</h3>
                        <p className="text-xs text-slate-400">Toma inteligente fraccionada para gastritis</p>
                      </div>
                      <span className="text-xs bg-emerald-50 text-emerald-700 font-mono px-2 py-1 rounded-md font-bold">
                        {currentLog.supplementsChecked.length} / {activeSupplements.length} Tomados
                      </span>
                    </div>

                    <div className="divide-y divide-slate-100">
                      {(["Desayuno", "Almuerzo", "Noche"] as const).map((time) => {
                        const suppsForTime = activeSupplements.filter((s) => s.timeOfDay === time);
                        if (suppsForTime.length === 0) return null;

                        return (
                          <div key={time} className="py-4 first:pt-0 last:pb-0">
                            <span className="text-xs font-bold text-teal-800 bg-teal-50 px-2 py-0.5 rounded-md font-mono">
                              {time === "Desayuno" ? "☀️ Con el Desayuno (Mañana)" : time === "Almuerzo" ? "昼 Con el Almuerzo (Mediodía)" : "🌙 Antes de Dormir (Noche)"}
                            </span>
                            
                            <div className="grid grid-cols-1 gap-3 mt-3">
                              {suppsForTime.map((supp) => {
                                const isChecked = currentLog.supplementsChecked.includes(supp.id);
                                return (
                                  <div
                                    key={supp.id}
                                    onClick={() => toggleSupplement(supp.id)}
                                    className={`p-3.5 rounded-xl border transition-all cursor-pointer flex items-start gap-3 ${
                                      isChecked
                                        ? "bg-emerald-50/70 border-emerald-300 text-slate-800 shadow-sm"
                                        : "bg-white hover:bg-slate-50 border-slate-200 text-slate-700"
                                    }`}
                                  >
                                    <div className="mt-0.5 shrink-0">
                                      <div className={`w-5.5 h-5.5 rounded-full border-2 flex items-center justify-center transition-all ${
                                        isChecked ? "bg-emerald-600 border-emerald-600 text-white" : "border-slate-300 bg-white"
                                      }`}>
                                        {isChecked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                                      </div>
                                    </div>

                                    <div className="flex-1">
                                      <div className="flex items-center justify-between gap-2">
                                        <h4 className={`font-bold text-sm ${isChecked ? "line-through text-slate-500" : "text-slate-800"}`}>
                                          {supp.name}
                                        </h4>
                                        <span className="text-xs font-mono font-bold bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded">
                                          {supp.dose}
                                        </span>
                                      </div>
                                      <p className="text-xs text-slate-500 mt-1 font-light leading-snug">{supp.purpose}</p>
                                      
                                      {/* Highlight odd day rule explicitly for D3+K2 */}
                                      {supp.id === "d3k2" && (
                                        <span className="inline-block mt-1 text-[10px] font-mono text-amber-700 bg-amber-50 px-1 rounded">
                                          * Solo días impares (Aporte de D3 sube a 7000 UI totales)
                                        </span>
                                      )}
                                      <p className="text-[10px] font-light text-slate-400 mt-0.5">{supp.details}</p>
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Water Hydration logger: 40% value */}
                  <div className="bg-white p-4 md:p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col gap-4">
                    <div className="flex justify-between items-center">
                      <div>
                        <h3 className="font-bold text-lg text-slate-800 flex items-center gap-1.5">
                          <Droplets className="w-5 h-5 text-sky-500" />
                          Hidratación Obligatoria
                        </h3>
                        <p className="text-xs text-slate-400">Objetivo diario: 2.5 Litros para procesar suplementos y riñones</p>
                      </div>
                      <span className="font-mono text-xl font-extrabold text-sky-600">
                        {currentLog.waterIntakeLiters} <span className="text-sm font-normal text-slate-500">/ 2.5 L</span>
                      </span>
                    </div>

                    {/* Progress representation */}
                    <div className="flex gap-1 py-2 justify-between items-center bg-sky-50/50 p-3 rounded-xl border border-sky-100">
                      {Array.from({ length: 10 }).map((_, idx) => {
                        const glassWater = (idx + 1) * 0.25;
                        const isGlassFilled = (currentLog.waterIntakeLiters || 0) >= glassWater;
                        return (
                          <div
                            key={idx}
                            className={`flex-1 h-8 rounded border-b-2 transition-all flex flex-col items-center justify-end overflow-hidden ${
                              isGlassFilled
                                ? "bg-sky-500 border-sky-600 shadow-inner"
                                : "bg-white border-slate-200 hover:bg-sky-100/35"
                            }`}
                            title={`${glassWater}L`}
                            onClick={() => {
                              const updatedLog: DailyLog = {
                                ...currentLog,
                                waterIntakeLiters: glassWater,
                              };
                              saveLogs({
                                ...logs,
                                [selectedDate]: updatedLog,
                              });
                            }}
                          >
                            <span className="text-[8px] font-mono font-bold text-white mb-1">
                              {isGlassFilled ? "🥛" : ""}
                            </span>
                          </div>
                        );
                      })}
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => updateWater(0.25)}
                        className="flex-1 bg-sky-100 hover:bg-sky-200 text-sky-700 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1"
                      >
                        <Plus className="w-4 h-4" /> 250 mililitros (1 vaso)
                      </button>
                      <button
                        onClick={() => updateWater(0.5)}
                        className="flex-1 bg-sky-600 hover:bg-sky-700 text-white py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1 shadow-sm"
                      >
                        <Plus className="w-4 h-4" /> 500 mililitros (1 botella)
                      </button>
                      <button
                        onClick={() => {
                          const updatedLog: DailyLog = { ...currentLog, waterIntakeLiters: 0 };
                          saveLogs({ ...logs, [selectedDate]: updatedLog });
                        }}
                        className="p-2.5 bg-slate-100 hover:bg-slate-200 text-slate-500 rounded-xl transition-all"
                        title="Reiniciar agua de hoy"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    {currentLog.waterIntakeLiters >= 2.5 ? (
                      <span className="text-[11px] font-mono font-bold text-sky-700 bg-sky-50 py-1.5 px-3 rounded-lg border border-sky-100 text-center">
                        🎉 ¡Excelente Danex! Has cubierto los 2.5 litros obligatorios para tus triglicéridos e hidratación gástrica.
                      </span>
                    ) : (
                      <em className="text-[10px] text-slate-400 text-center italic">
                        Beber despacio. Evitar agua extremadamente helada ya que irrita la mucosa de tu gastritis.
                      </em>
                    )}
                  </div>
                </div>

                {/* Gym and History logs: 5 columns */}
                <div className="lg:col-span-5 flex flex-col gap-6">
                  
                  {/* Gym Tracker */}
                  <div className="bg-white p-4 md:p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col gap-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-bold text-lg text-slate-800 flex items-center gap-1.5">
                          <Dumbbell className="w-5 h-5 text-emerald-600" />
                          Entrenamiento
                        </h3>
                        <p className="text-xs text-slate-400">Meta: 3 a 4 sesiones semanales de musculación + Cardio inclinado</p>
                      </div>
                      <button
                        onClick={toggleGym}
                        className={`px-3 py-1 text-xs font-bold rounded-lg transition-all ${
                          currentLog.gymCompleted
                            ? "bg-emerald-600 text-white shadow"
                            : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                        }`}
                      >
                        {currentLog.gymCompleted ? "¡ENTRENADO!" : "¿Entrenaste hoy?"}
                      </button>
                    </div>

                    {currentLog.gymCompleted ? (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        className="flex flex-col gap-3.5 bg-emerald-50/50 p-4 rounded-xl border border-emerald-100"
                      >
                        <div>
                          <div className="flex justify-between items-center mb-1">
                            <span className="text-xs font-medium text-emerald-800 flex items-center gap-1">
                              <Activity className="w-3.5 h-3.5 text-emerald-600 animate-pulse" />
                              Cardio Inclinado (Caminadora)
                            </span>
                            <span className="font-mono text-xs font-extrabold text-emerald-700">
                              {currentLog.gymDetails?.cardioMinutes || 0} min / Incline {currentLog.gymDetails?.cardioIncline || 10}
                            </span>
                          </div>
                          
                          <div className="flex items-center gap-2">
                            <span className="text-xs text-slate-500">Minutos:</span>
                            <input
                              type="range"
                              min="0"
                              max="60"
                              step="5"
                              value={currentLog.gymDetails?.cardioMinutes || 0}
                              onChange={(e) => updateGymDetails("cardioMinutes", parseInt(e.target.value))}
                              className="flex-1 accent-emerald-600"
                            />
                          </div>

                          <div className="flex items-center gap-2 mt-2">
                            <span className="text-xs text-slate-500">Inclinación:</span>
                            <input
                              type="range"
                              min="0"
                              max="15"
                              step="1"
                              value={currentLog.gymDetails?.cardioIncline || 10}
                              onChange={(e) => updateGymDetails("cardioIncline", parseInt(e.target.value))}
                              className="flex-1 accent-emerald-600"
                            />
                          </div>
                        </div>

                        <div className="border-t border-emerald-100/70 pt-3 flex items-center justify-between">
                          <label className="text-xs font-semibold text-emerald-900 flex items-center gap-1.5 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={currentLog.gymDetails?.didWeights || false}
                              onChange={(e) => updateGymDetails("didWeights", e.target.checked)}
                              className="rounded text-emerald-600 focus:ring-emerald-500 w-4 h-4"
                            />
                            Hice entrenamiento de fuerza / pesas
                          </label>
                        </div>

                        <div className="pt-2">
                          <input
                            type="text"
                            placeholder="Notas de entrenamiento..."
                            value={currentLog.gymDetails?.notes || ""}
                            onChange={(e) => updateGymDetails("notes", e.target.value)}
                            className="w-full text-xs bg-white border border-emerald-200 rounded px-2.5 py-1.5 text-slate-700 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                          />
                        </div>
                        
                        <p className="text-[10px] text-slate-500 leading-snug">
                          * Cardio con inclinación elevada estimula la degradación de triglicéridos sin sobrecargar articulaciones y protegiendo tu masa muscular ganada. ¡Excelente!
                        </p>
                      </motion.div>
                    ) : (
                      <div className="h-28 rounded-xl bg-slate-50 border border-dashed border-slate-200 flex flex-col items-center justify-center text-center p-4">
                        <Dumbbell className="w-6 h-6 text-slate-300 mb-1" />
                        <span className="text-xs font-medium text-slate-500">Sin registro de entrenamiento</span>
                        <p className="text-[10px] text-slate-400 mt-0.5">Enciende el botón si fuiste hoy a entrenar al gimnasio.</p>
                      </div>
                    )}
                  </div>

                  {/* Sugerencia de Almuerzo adaptada a hoy */}
                  <div className="bg-emerald-900 text-white p-5 rounded-2xl shadow-sm border border-emerald-800 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <div className="flex items-center gap-1.5">
                          <Coffee className="w-4 h-4 text-emerald-300" />
                          <span className="text-[10px] uppercase font-mono tracking-widest text-emerald-300">Menú Sugerido para hoy ({dateParsed.dayOfWeek === 0 ? "Domingo" : "Semana"})</span>
                        </div>
                        <button
                          onClick={handleRotateAlmuerzo}
                          className="px-2 py-1 bg-emerald-800 hover:bg-emerald-700 text-emerald-200 hover:text-white rounded-lg text-[10px] font-mono flex items-center gap-1 transition-all"
                          title="Refrescar almuerzo"
                        >
                          <RefreshCw className="w-3 h-3" /> Refrescar
                        </button>
                      </div>
                      <h4 className="font-extrabold text-white text-base">Almuerzo: {currentAlmuerzoSug.days || "Alternativa Marina"}</h4>
                      <div className="mt-3 space-y-1.5">
                        {currentAlmuerzoSug.items.map((it, i) => (
                          <div key={i} className="flex items-start gap-1.5 text-xs text-emerald-100">
                            <span className="text-emerald-300 leading-none mt-1">•</span>
                            <p>{it}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="mt-4 pt-3 border-t border-emerald-800 flex items-center justify-between text-[11px] text-emerald-200">
                      <span>* Tomar Omega 3 con este plato</span>
                      <button onClick={() => setActiveTab("diet")} className="font-bold underline hover:text-white flex items-center gap-0.5">
                        Ver todo el plan <ChevronRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>

                  {/* Consistency History tracker */}
                  <div className="bg-white p-4 md:p-6 rounded-2xl border border-slate-200 shadow-sm">
                    <h3 className="font-bold text-sm text-slate-800 mb-3">Historial de Logros del Mes</h3>
                    {Object.keys(logs).length === 0 ? (
                      <p className="text-xs text-slate-400 italic">No hay registros de días anteriores. Comienza a marcar suplementos y agua para guardar consistencia.</p>
                    ) : (
                      <div className="max-h-48 overflow-y-auto space-y-2 pr-1">
                        {Object.keys(logs)
                          .sort((a, b) => b.localeCompare(a))
                          .map((dateStr) => {
                            const l = logs[dateStr];
                            const d = new Date(dateStr + "T00:00:00");
                            const isO = d.getDate() % 2 !== 0;
                            return (
                              <div key={dateStr} className="p-2.5 rounded-lg border border-slate-100 bg-slate-50/50 flex justify-between items-center text-xs">
                                <div className="font-mono">
                                  <span className="font-bold">{dateStr}</span>
                                  <span className="text-[10px] text-slate-400 ml-1">({isO ? "Impar" : "Par"})</span>
                                </div>
                                <div className="flex gap-2 items-center">
                                  <span title={`${l.supplementsChecked.length} suplementos`}>💊 {l.supplementsChecked.length}</span>
                                  <span title={`${l.waterIntakeLiters}L de agua`}>🥛 {l.waterIntakeLiters}L</span>
                                  <span title={l.gymCompleted ? "Gimnasio Realizado" : "Descanso"}>
                                    {l.gymCompleted ? "💪 Sí" : "💤 No"}
                                  </span>
                                </div>
                              </div>
                            );
                          })}
                      </div>
                    )}
                  </div>

                </div>
              </motion.div>
            )}

            {/* TAB 2: DETAILED PLAN */}
            {activeTab === "diet" && (
              <motion.div
                key="diet-tab"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col gap-6"
              >
                {/* Intro clinical plan */}
                <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-100 rounded-2xl p-5 text-slate-800">
                  <h3 className="font-extrabold text-base text-teal-950 flex items-center gap-1.5">
                    <ClipboardList className="w-5 h-5 text-teal-700" />
                    Generador Dinámico de Menú Clínico
                  </h3>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    Personaliza tu dieta de forma interactiva. Puedes presionar <strong>"Refrescar"</strong> (Rotar) en cada comida para cambiar las propuestas por otras opciones gástricas y deportivas saludables. Si hay alimentos que no te gustan, agrégalos abajo en la sección de <strong>Exclusiones</strong> y el plan los excluirá al instante.
                  </p>
                </div>
                
                {/* Diet blocks by meal progression */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  {/* Desayunos module */}
                  <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-center gap-2 mb-4">
                        <span className="text-xs bg-amber-100 text-amber-800 font-mono font-bold px-2.5 py-0.5 rounded-md">
                          ☀️ Desayuno (Mañana) — Multi + Biotina
                        </span>
                        <button
                          onClick={handleRotateDesayuno}
                          className="px-2 py-1 bg-slate-100 hover:bg-amber-100 text-slate-600 hover:text-amber-850 rounded-lg text-xs font-mono font-bold flex items-center gap-1.5 transition-all shadow-sm font-semibold"
                          title="Siguiente desayuno"
                        >
                          <RefreshCw className="w-3 h-3" /> Rotar
                        </button>
                      </div>
                      
                      {currentDesayuno ? (
                        <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                          <h4 className="font-bold text-xs text-teal-900 mb-2">{currentDesayuno.title}</h4>
                          <ul className="space-y-1.5">
                            {currentDesayuno.items.map((it, i) => (
                              <li key={i} className="text-xs text-slate-600 flex items-start gap-1">
                                <span className="text-slate-400 mt-1 shrink-0">•</span>
                                <span>{it}</span>
                              </li>
                            ))}
                          </ul>
                          <p className="text-[10px] text-slate-400 italic mt-3 pt-2 border-t border-slate-200/50">{currentDesayuno.tips}</p>
                        </div>
                      ) : (
                        <div className="p-4 bg-amber-50/50 rounded-xl border border-amber-150/70 text-center">
                          <AlertTriangle className="w-5 h-5 text-amber-600 mx-auto mb-1.5" />
                          <p className="text-xs text-amber-800 leading-snug">No hay desayunos disponibles con tus exclusiones actuales. Remueve algún ingrediente excluido abajo.</p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Almuerzos module */}
                  <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-center gap-2 mb-4">
                        <span className="text-xs bg-sky-100 text-sky-800 font-mono font-bold px-2.5 py-0.5 rounded-md">
                          昼 Almuerzo (Tarde) — Omega-3 [+D3+K2]
                        </span>
                        <button
                          onClick={handleRotateAlmuerzo}
                          className="px-2 py-1 bg-slate-100 hover:bg-sky-100 text-slate-600 hover:text-sky-850 rounded-lg text-xs font-mono font-bold flex items-center gap-1.5 transition-all shadow-sm font-semibold"
                          title="Siguiente almuerzo"
                        >
                          <RefreshCw className="w-3 h-3" /> Rotar
                        </button>
                      </div>
                      
                      {currentAlmuerzo ? (
                        <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                          <div className="flex justify-between items-center mb-2">
                            <h4 className="font-bold text-xs text-teal-900">{currentAlmuerzo.title}</h4>
                            <span className="text-[9px] font-mono font-bold bg-teal-100 text-teal-800 px-1.5 py-0.5 rounded-sm">
                              {currentAlmuerzo.days || "Alternativa"}
                            </span>
                          </div>
                          <ul className="space-y-1.5">
                            {currentAlmuerzo.items.map((it, i) => (
                              <li key={i} className="text-xs text-slate-600 flex items-start gap-1">
                                <span className="text-teal-500 mt-1 shrink-0">•</span>
                                <span>{it}</span>
                              </li>
                            ))}
                          </ul>
                          <p className="text-[10px] text-slate-400 italic mt-3 pt-2 border-t border-slate-200/50">{currentAlmuerzo.tips}</p>
                        </div>
                      ) : (
                        <div className="p-4 bg-amber-50/50 rounded-xl border border-amber-150/70 text-center">
                          <AlertTriangle className="w-5 h-5 text-amber-600 mx-auto mb-1.5" />
                          <p className="text-xs text-amber-800 leading-snug">No tienes almuerzos disponibles con tus exclusiones actuales. Remueve algún ingrediente excluido abajo.</p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Media Tarde module */}
                  <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-center gap-2 mb-4">
                        <span className="text-xs bg-emerald-100 text-emerald-800 font-mono font-bold px-2.5 py-0.5 rounded-md">
                          🍏 Media Tarde (Snack) — Hidratación Capilar
                        </span>
                        <button
                          onClick={handleRotateSnack}
                          className="px-2 py-1 bg-slate-100 hover:bg-emerald-100 text-slate-600 hover:text-emerald-850 rounded-lg text-xs font-mono font-bold flex items-center gap-1.5 transition-all shadow-sm font-semibold"
                          title="Siguiente snack"
                        >
                          <RefreshCw className="w-3 h-3" /> Rotar
                        </button>
                      </div>
                      
                      {currentSnack ? (
                        <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                          <h4 className="font-bold text-xs text-emerald-900 mb-1">{currentSnack.title}</h4>
                          <p className="text-[11px] text-slate-500 italic mb-2 leading-tight">{currentSnack.subtitle}</p>
                          <ul className="space-y-1.5">
                            {currentSnack.items.map((it, i) => (
                              <li key={i} className="text-xs text-slate-700 font-medium flex items-center gap-1.5">
                                <span className="text-emerald-600 shrink-0">✔</span>
                                <span>{it}</span>
                              </li>
                            ))}
                          </ul>
                          <div className="mt-3 pt-2 border-t border-slate-200/50 text-[11px] text-emerald-800 leading-snug">
                            <strong className="block">La magia de la Pectina:</strong>
                            {currentSnack.benefits}
                          </div>
                        </div>
                      ) : (
                        <div className="p-4 bg-amber-50/50 rounded-xl border border-amber-150/70 text-center">
                          <AlertTriangle className="w-5 h-5 text-amber-600 mx-auto mb-1.5" />
                          <p className="text-xs text-amber-800 leading-snug">No tienes Snacks disponibles con tus exclusiones actuales. Remueve algún ingrediente excluido abajo.</p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Cenas module */}
                  <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-center gap-2 mb-4">
                        <span className="text-xs bg-indigo-100 text-indigo-800 font-mono font-bold px-2.5 py-0.5 rounded-md">
                          🌙 Cena (Noche) — Tomar Magnesio 30m después
                        </span>
                        <button
                          onClick={handleRotateCena}
                          className="px-2 py-1 bg-slate-100 hover:bg-indigo-100 text-slate-600 hover:text-indigo-850 rounded-lg text-xs font-mono font-bold flex items-center gap-1.5 transition-all shadow-sm font-semibold"
                          title="Siguiente cena"
                        >
                          <RefreshCw className="w-3 h-3" /> Rotar
                        </button>
                      </div>
                      
                      {currentCena ? (
                        <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                          <h4 className="font-bold text-xs text-indigo-950 mb-2">{currentCena.title}</h4>
                          <ul className="space-y-1.5">
                            {currentCena.items.map((it, i) => (
                              <li key={i} className="text-xs text-slate-600 flex items-start gap-1">
                                <span className="text-slate-400 mt-1 shrink-0">•</span>
                                <span>{it}</span>
                              </li>
                            ))}
                          </ul>
                          <p className="text-[10px] text-slate-400 italic mt-3 pt-2 border-t border-slate-200/50">{currentCena.tips}</p>
                        </div>
                      ) : (
                        <div className="p-4 bg-amber-50/50 rounded-xl border border-amber-150/70 text-center">
                          <AlertTriangle className="w-5 h-5 text-amber-600 mx-auto mb-1.5" />
                          <p className="text-xs text-amber-800 leading-snug">No tienes cenas disponibles con tus exclusiones actuales. Remueve algún ingrediente excluido abajo.</p>
                        </div>
                      )}
                    </div>
                  </div>

                </div>

                {/* Exclude ingredients / dislike configuration */}
                <div className="bg-white p-5 md:p-6 rounded-2xl border border-slate-200 shadow-sm">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                    <div>
                      <h3 className="font-extrabold text-base text-slate-800 flex items-center gap-1.5">
                        <Frown className="w-5 h-5 text-amber-500 shrink-0" />
                        Alimentos que No me Gustan / Exclusiones
                      </h3>
                      <p className="text-xs text-slate-500 mt-1">Escribe ingredientes o alimentos que no quieras comer (ej: cebolla, zanahoria, beterraga, avena). El plan interactivo evitará automáticamente las recetas que los contengan.</p>
                    </div>
                  </div>

                  {/* Add action */}
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (dislikedInput.trim()) {
                        handleAddDislikedFood(dislikedInput);
                        setDislikedInput("");
                      }
                    }}
                    className="flex gap-2 max-w-md mb-4"
                  >
                    <input
                      type="text"
                      value={dislikedInput}
                      onChange={(e) => setDislikedInput(e.target.value)}
                      placeholder="Ej: zanahoria, cebolla, beterraga..."
                      className="flex-1 bg-white border border-slate-300 rounded-xl px-4 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                    <button
                      type="submit"
                      className="bg-slate-800 hover:bg-slate-900 text-white rounded-xl px-4 py-2 text-xs font-semibold flex items-center gap-1 transition-all shadow-md shrink-0"
                    >
                      <Plus className="w-4 h-4" /> Excluir
                    </button>
                  </form>

                  {/* Badges of disliked foods */}
                  {dislikedFoods.length === 0 ? (
                    <p className="text-xs text-slate-400 italic">No tienes alimentos excluidos por el momento. ¡Todas las opciones del pool están disponibles!</p>
                  ) : (
                    <div className="flex flex-wrap gap-2">
                      {dislikedFoods.map((food, i) => (
                        <span key={i} className="inline-flex items-center gap-1.5 bg-amber-50 text-amber-900 border border-amber-200 rounded-full px-3 py-1 text-xs font-semibold">
                          {food}
                          <button
                            type="button"
                            onClick={() => handleRemoveDislikedFood(food)}
                            className="p-0.5 hover:bg-amber-100 rounded-full text-amber-650 transition-all cursor-pointer"
                            title="Quitar exclusión"
                          >
                            <XCircle className="w-3.5 h-3.5 text-amber-600" />
                          </button>
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Prohibited checklist for gastritis awareness */}
                <div className="bg-white p-5 md:p-6 rounded-2xl border border-rose-100 shadow-sm">
                  <h3 className="font-extrabold text-base text-rose-950 flex items-center gap-1.5 mb-4">
                    <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
                    Alimentos Prohibidos Gástricos & Contraindicaciones
                  </h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                    {PROHIBITED_FOODS.map((item, index) => (
                      <div key={index} className="p-3.5 rounded-xl border border-rose-100/75 bg-rose-50/20">
                        <div className="flex justify-between items-start gap-2">
                          <span className="font-bold text-xs text-rose-900 block">{item.name}</span>
                          <span className="text-[8px] uppercase font-mono font-extrabold text-rose-500 bg-rose-50 border border-rose-200 px-1.5 rounded-sm">
                            {item.category}
                          </span>
                        </div>
                        <p className="text-[11px] text-rose-800/80 mt-1.5 leading-snug">{item.reason}</p>
                      </div>
                    ))}
                  </div>
                </div>

              </motion.div>
            )}

            {/* TAB 3: TRAVEL SURVIVAL */}
            {activeTab === "travel" && (
              <motion.div
                key="travel-tab"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-6"
              >
                <div className="flex flex-col gap-6">
                  <div className="bg-gradient-to-br from-teal-800 to-teal-950 text-white p-6 rounded-2xl shadow-sm">
                    <h3 className="font-extrabold text-lg text-teal-100 flex items-center gap-2">
                      <MapPin className="w-5 h-5 text-teal-300" />
                      Pizza Hut Area Manager: Protocolo de Supervivencia en Viaje
                    </h3>
                    <p className="text-xs text-teal-100/80 mt-2 font-light leading-relaxed">
                      Como supervisor de Piura, Pucallpa y Tumbes, pasas muchas horas en aeropuertos, hospedado en hoteles y comiendo de restaurante. Este manual está diseñado para mitigar brotes de gastritis causados por el estrés de las reuniones, mantener la caída capilar a raya y asegurar que comas la proteína que tus músculos necesitan para el gimnasio sin saturar tu estómago de triglicéridos perjudiciales de comida rápida comercial.
                    </p>
                    
                    <div className="mt-4 pt-4 border-t border-teal-800 flex flex-wrap gap-2 text-[10px] font-mono text-teal-200">
                      <span>✓ Piura</span>
                      <span>✓ Pucallpa</span>
                      <span>✓ Tumbes</span>
                      <span>✓ Hoteles de Lima</span>
                    </div>
                  </div>

                  {/* Travel advice item details */}
                  {TRAVEL_SURVIVAL_TIPS.map((tip) => (
                    <div key={tip.id} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col gap-3">
                      <div className="flex justify-between items-start">
                        <div>
                          <span className="text-[10px] font-mono uppercase bg-slate-100 text-slate-500 font-extrabold px-1.5 rounded">
                            {tip.cityContext}
                          </span>
                          <h4 className="font-bold text-sm text-slate-800 mt-1">{tip.title}</h4>
                        </div>
                        {tip.hotelFriendly && (
                          <span className="px-2 py-0.5 text-[9px] bg-emerald-100 text-emerald-800 rounded font-bold font-mono">
                            Habitación de Hotel OK
                          </span>
                        )}
                      </div>

                      <p className="text-xs text-slate-600 leading-relaxed font-light">
                        {tip.recommendation}
                      </p>

                      <div className="pt-2 border-t border-slate-100 flex items-start gap-1 text-[10px] text-rose-800 bg-rose-50/50 p-2 rounded">
                        <AlertTriangle className="w-3.5 h-3.5 text-rose-600 shrink-0 mt-0.5" />
                        <span><strong>Evitar rotundamente:</strong> {tip.prohibitedTriggers}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
                  <div>
                    <h3 className="font-extrabold text-sm text-slate-800 mb-3 uppercase font-mono tracking-wider">Hacks Rápidos de Nutrición de Viaje</h3>
                    
                    <div className="space-y-4">
                      <div className="flex gap-3">
                        <div className="w-8 h-8 rounded-full bg-amber-50 text-amber-700 flex items-center justify-center font-bold text-xs shrink-0 font-mono">1</div>
                        <div>
                          <h5 className="font-bold text-xs text-slate-800">El Amortiguador de Ácido (Papaya/Melón)</h5>
                          <p className="text-xs text-slate-500 mt-0.5 leading-snug">
                            Si estás en hotel y hay buffet de desayuno, sirve siempre una rodaja de papaya o melón antes de tocar el huevo o la avena. Actúan de amortiguadores del ph de tu estómago de inmediato.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-3">
                        <div className="w-8 h-8 rounded-full bg-amber-50 text-amber-700 flex items-center justify-center font-bold text-xs shrink-0 font-mono">2</div>
                        <div>
                          <h5 className="font-bold text-xs text-slate-800">Cero Cebolla en el Ceviche</h5>
                          <p className="text-xs text-slate-500 mt-0.5 leading-snug">
                            En el Norte de Piura y Tumbes el cebiche es espectacular, pero la acidez cítrica concentrada y la cebolla cruda son destructores de tu mucosa si estás sensible. Pide pescado hervido al vapor estilo 'sudado de lenguado' o 'pescado blanco a la plancha con puré de camote'.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-3">
                        <div className="w-8 h-8 rounded-full bg-amber-50 text-amber-700 flex items-center justify-center font-bold text-xs shrink-0 font-mono">3</div>
                        <div>
                          <h5 className="font-bold text-xs text-slate-800">Té de Muña Post-Reuniones</h5>
                          <p className="text-xs text-slate-500 mt-0.5 leading-snug">
                            Las reuniones de Pizza Hut y la carga de estrés elevan el cortisol, lo que reduce el flujo sanguíneo estomacal e incita acidez severa. Bebe infusión de muña o manzanilla tibia inmediatamente después de tus llamadas ejecutivas difíciles.
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-3">
                        <div className="w-8 h-8 rounded-full bg-amber-50 text-amber-700 flex items-center justify-center font-bold text-xs shrink-0 font-mono">4</div>
                        <div>
                          <h5 className="font-bold text-xs text-slate-800">La Hidratación del Pelo</h5>
                          <p className="text-xs text-slate-500 mt-0.5 leading-snug">
                            Para que el Minoxidil funcione, tus folículos necesitan flujo sanguíneo limpio de biotina y ácidos grasos EPA/DHA del almuerzo. Beber 2.5L de agua distribuye estos nutrientes a la dermis capilar de inmediato.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 p-4 rounded-xl bg-teal-50 border border-teal-100 text-teal-900">
                    <p className="text-xs leading-relaxed italic">
                      "Un gerente sano toma mejores decisiones corporativas. Mantener apagada la gastritis te dará un enfoque agudo y mayor resistencia al estrés regional."
                    </p>
                  </div>
                </div>
              </motion.div>
            )}

            {/* TAB 4: AI NUTRITIONIST CHAT */}
            {activeTab === "ai-nutritionist" && (
              <motion.div
                key="ai-nutritionist-tab"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6"
              >
                
                {/* Custom Patient Record: 4 columns */}
                <div className="lg:col-span-4 flex flex-col gap-4">
                  
                  {/* EHR Record styled for Danex */}
                  <div className="bg-white p-4 md:p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col gap-4">
                    <h4 className="font-bold text-xs uppercase tracking-wider text-teal-800 font-mono flex items-center gap-1.5">
                      <ShieldCheck className="w-4 h-4 text-emerald-600 animate-pulse animate-duration-3000" />
                      Ficha Clínica del Paciente
                    </h4>
                    
                    <div className="space-y-3">
                      <div className="p-3 bg-rose-50 border border-rose-100 rounded-xl">
                        <span className="text-[10px] font-mono uppercase font-bold text-rose-700 tracking-wider block">Alergias Críticas (Estrictas)</span>
                        <p className="text-xs font-semibold text-rose-950 mt-0.5 leading-snug">Aspirinas, Salicilatos o derivados. ¡Evitar inductores!</p>
                      </div>

                      <div className="p-3 bg-amber-50/50 border border-amber-100 rounded-xl">
                        <span className="text-[10px] font-mono uppercase font-bold text-amber-800 tracking-wider block">Condición Gástrica</span>
                        <p className="text-xs text-amber-900 mt-0.5 leading-snug">Gastritis Crónica Severa. Sensibilidad a acidez y reflujo.</p>
                      </div>

                      <div className="p-3 bg-teal-50/50 border border-teal-100 rounded-xl">
                        <span className="text-[10px] font-mono uppercase font-bold text-teal-800 tracking-wider block">Estilo de Vida & Rutas</span>
                        <p className="text-xs text-slate-700 mt-0.5 leading-snug">Supervisor Regional de Pizza Hut (Viajes a Piura, Tumbes, Pucallpa).</p>
                      </div>

                      <div className="p-3 bg-indigo-50/50 border border-indigo-100 rounded-xl">
                        <span className="text-[10px] font-mono uppercase font-bold text-indigo-800 tracking-wider block">Tratamiento Capilar</span>
                        <p className="text-xs text-slate-700 mt-0.5 leading-snug">Minoxidil tópico regular + Plan oral diario de Biotina (10,000 mcg).</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-emerald-50/70 border border-emerald-100 rounded-2xl p-4 text-xs text-emerald-950 flex flex-col gap-2.5">
                    <span className="font-bold flex items-center gap-1 text-emerald-800">
                      <ShieldCheck className="w-4 h-4 shrink-0" />
                      Protección Médica Danex Activa
                    </span>
                    <p className="leading-relaxed font-light text-slate-700">
                      El asistente IA evalúa detalladamente tus consultas contra tus alergias estrictas para prevenir asfixias o reacciones respiratorias y estomacales graves por salicilatos, protegiendo tu mucosa estomacal en cada respuesta.
                    </p>
                  </div>
                </div>

                {/* Main conversational window: 8 columns */}
                <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col overflow-hidden">
                  
                  {/* Chat top header bar */}
                  <div className="p-4 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                      <div>
                        <span className="text-xs font-bold text-slate-800 block">Dr. Gemini — Nutrición Deportiva</span>
                        <span className="text-[10px] text-slate-400 font-mono">Conectado / Guardián Clínico de Salicilatos</span>
                      </div>
                    </div>
                    <button
                      onClick={clearChatHistory}
                      className="p-1.5 hover:bg-slate-200 text-slate-500 rounded-md transition-all text-xs flex items-center gap-1"
                      title="Reiniciar chat"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Reiniciar
                    </button>
                  </div>

                  {/* Messages Flow Area */}
                  <div className="flex-1 p-4 overflow-y-auto max-h-[500px] min-h-[350px] flex flex-col gap-3 scroll-smooth bg-slate-50/30">
                    {chatHistory.map((msg) => (
                      <div
                        key={msg.id}
                        className={`flex flex-col max-w-[85%] ${
                          msg.role === "user" ? "self-end items-end" : "self-start items-start"
                        }`}
                      >
                        <div className={`p-3.5 rounded-2xl text-xs leading-relaxed ${
                          msg.role === "user"
                            ? "bg-gradient-to-r from-emerald-700 to-teal-800 text-white rounded-br-none shadow"
                            : "bg-white border border-slate-200 text-slate-800 rounded-bl-none shadow-sm"
                        }`}>
                          
                          {msg.role === "user" ? (
                            <div className="flex flex-col gap-2">
                              {msg.image && (
                                <img
                                  src={msg.image}
                                  alt="Consultoria de suplemento Danex"
                                  className="max-w-xs max-h-48 object-cover rounded-lg border border-emerald-600/25 shadow-sm"
                                  referrerPolicy="no-referrer"
                                />
                              )}
                              <p className="whitespace-pre-wrap">{msg.text}</p>
                            </div>
                          ) : (
                            <div className="markdown-body text-slate-800 space-y-1">
                              <ReactMarkdown>{msg.text}</ReactMarkdown>
                            </div>
                          )}

                        </div>
                        <span className="text-[9px] text-slate-400 mt-1 font-mono">{msg.timestamp}</span>
                      </div>
                    ))}

                    {isChatLoading && (
                      <div className="self-start bg-white border border-slate-200 p-4 rounded-2xl rounded-bl-none flex items-center gap-2 text-xs text-slate-500 shadow-sm">
                        <RefreshCw className="w-4 h-4 animate-spin text-emerald-600" />
                        <span>Analizando tu perfil gástrico y alergias...</span>
                      </div>
                    )}

                    {apiError && (
                      <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-rose-900 text-xs flex flex-col gap-1.5">
                        <span className="font-bold flex items-center gap-1">
                          <XCircle className="w-4 h-4 text-rose-600" /> Error del Servidor
                        </span>
                        <p>{apiError}</p>
                        {apiError.includes("API_KEY") && (
                          <span className="bg-rose-100 text-rose-950 p-2 font-mono text-[10px] rounded border border-rose-300">
                            * Agrega tu GEMINI_API_KEY en la configuración de Secretos de la barra superior/lateral de AI Studio para activar la consulta inteligente.
                          </span>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Input form */}
                  <div className="flex flex-col bg-slate-50 border-t border-slate-200">
                    
                    {/* Image Attachment Preview */}
                    {attachedImage && (
                      <div className="px-4 py-2.5 bg-emerald-50/50 border-b border-slate-200 flex items-center justify-between gap-4 animate-fade-in">
                        <div className="flex items-center gap-3">
                          <img
                            src={attachedImage.url}
                            alt="Attachment preview"
                            className="w-12 h-12 object-cover rounded-xl border-2 border-emerald-500/30 shadow"
                            referrerPolicy="no-referrer"
                          />
                          <div className="flex flex-col">
                            <span className="text-[10px] font-mono text-teal-800 uppercase tracking-wider font-bold">Imagen cargada para análisis</span>
                            <span className="text-xs text-slate-600">Gemini leerá los componentes de este suplemento / medicamento</span>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => setAttachedImage(null)}
                          className="p-1 px-2 bg-rose-50 hover:bg-rose-100 text-rose-600 rounded-lg text-xs font-semibold flex items-center gap-1 transition-all"
                        >
                          <XCircle className="w-3.5 h-3.5" /> Quitar
                        </button>
                      </div>
                    )}

                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        handleSendChat();
                      }}
                      className="p-3 flex items-center gap-2"
                    >
                      {/* File select label button */}
                      <label 
                        title="Cargar foto del suplemento / medicamento"
                        className="cursor-pointer p-2.5 bg-white hover:bg-emerald-50 border border-slate-300 rounded-xl text-slate-500 hover:text-emerald-700 transition-all flex items-center justify-center shrink-0 shadow-sm group"
                      >
                        <Camera className="w-4 h-4 text-emerald-600 group-hover:scale-110 transition-transform" />
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleImageChange}
                          disabled={isChatLoading}
                          className="hidden"
                        />
                      </label>

                      <input
                        type="text"
                        value={chatInput}
                        onChange={(e) => setChatInput(e.target.value)}
                        placeholder={attachedImage ? "Añade una pregunta o presiona Enviar para analizar la foto..." : "Duda o consulta de medicamento/suplemento (ej. ¿puedo tomar este magnesio?)..."}
                        disabled={isChatLoading}
                        className="flex-1 bg-white border border-slate-300 rounded-xl px-4 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500 disabled:bg-slate-100 placeholder-slate-400"
                      />
                      <button
                        type="submit"
                        disabled={isChatLoading || (!chatInput.trim() && !attachedImage)}
                        className="bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 text-white rounded-xl px-4 py-2 transition-all flex items-center justify-center shadow-md shrink-0 font-semibold text-xs gap-1"
                      >
                        <Send className="w-4 h-4" /> Enviar
                      </button>
                    </form>
                  </div>

                </div>

              </motion.div>
            )}

          </AnimatePresence>
        </div>

      </main>

      {/* Footer detailing health assurances */}
      <footer id="footer-section" className="bg-slate-900 text-slate-400 text-xs border-t border-slate-800 mt-12 py-8">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-1.5 text-slate-300">
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            <span>Plan Nutricional Deportivo y Clínico Danex — 2026</span>
          </div>
          <div className="flex flex-wrap gap-4 text-slate-500">
            <span>Edad: 35 (1991)</span>
            <span>Estilo de vida: Supervisión y Viajes</span>
            <span>Alergias: Aspirina & Salicilatos</span>
            <span>Cardio: Inclinación 10</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
