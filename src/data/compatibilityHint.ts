import type { ColorantType, FunctionalAdditive, Locale } from '../types/aicraft'

export type CompatibilityTier = 'S4' | 'S3' | 'S2' | 'S1' | 'S0'

export interface LocalCompatibilityAlert {
  level: 'danger' | 'warn' | 'info'
  tier: CompatibilityTier
  family: string
  messages: Record<Locale, string>
}

export function classifyPolymerCompatibility(
  abbreviation?: string,
  trademark?: string,
): { family: string; tier: CompatibilityTier } {
  const s = `${abbreviation || ''} ${trademark || ''}`.toUpperCase().replace(/\s+/g, '')
  if (!s) return { family: 'RESIN', tier: 'S1' }

  if (/PVC|UPVC|CPVC|GEON/.test(s)) return { family: 'PVC', tier: 'S4' }
  if (/POM|DELRIN|HOSTAFORM|CELCON|DURACON|ULTRAFORM/.test(s)) return { family: 'POM', tier: 'S4' }
  if (/PVDF|FEP|PFA|PTFE|ETFE|KYNAR/.test(s)) return { family: 'PVDF', tier: 'S4' }

  if (/PC\+PBT|PC\/PBT|PCPBT|XENOY/.test(s)) return { family: 'PC+PBT', tier: 'S3' }
  if (/PC\+ABS|PC\/ABS|PCABS|ABS\+PC|BAYBLEND|CYCOLOY|MAKROBLEND|LUPOY/.test(s)) {
    return { family: 'PC+ABS', tier: 'S3' }
  }
  if (/PLA|PBAT|PHA/.test(s)) return { family: 'PLA', tier: 'S3' }
  if (/TPU|ELASTOLLAN|DESMOPAN/.test(s)) return { family: 'TPU', tier: 'S3' }
  if (/PA66|PPA|PA6T|PA9T|PA10T|ZYTEL|GRIVORY|ULTRAMIDA/.test(s)) return { family: 'PA66', tier: 'S3' }
  if (/PA6|PA12|PA11|ULTRAMIDB|DURETHAN|AKULON|GRILAMID|^PA$/.test(s)) return { family: 'PA6', tier: 'S3' }
  if (/PBT|ULTRADUR|VALOX|CRASTIN|DURANEX/.test(s)) return { family: 'PBT', tier: 'S3' }
  if (/PET|PETG|RYNITE/.test(s)) return { family: 'PET', tier: 'S3' }
  if (/PC|MAKROLON|LEXAN|IUPILON/.test(s)) return { family: 'PC', tier: 'S3' }

  if (/PEEK/.test(s)) return { family: 'PEEK', tier: 'S2' }
  if (/PEI|ULTEM/.test(s)) return { family: 'PEI', tier: 'S2' }
  if (/PSU|PPSU|PES|UDEL|RADEL/.test(s)) return { family: 'PSU', tier: 'S2' }
  if (/LCP|VECTRA/.test(s)) return { family: 'LCP', tier: 'S2' }
  if (/PPS|FORTRON|TORELINA/.test(s)) return { family: 'PPS', tier: 'S2' }
  if (/PMMA|PLEXIGLAS|ACRYREX|ACRYPET/.test(s)) return { family: 'PMMA', tier: 'S2' }

  if (/TPE|TPV|TPC|SEBS|SANTOPRENE|HYTREL/.test(s)) return { family: 'TPE', tier: 'S1' }
  if (/ASA|SAN|MABS|GELOY|LURAN/.test(s)) return { family: 'ASA/SAN', tier: 'S1' }
  if (/ABS|POLYLAC|TERLURAN|NOVODUR|TOYOLAC/.test(s)) return { family: 'ABS', tier: 'S1' }
  if (/GPPS|HIPS|POLYREX|^PS$/.test(s)) return { family: 'PS', tier: 'S1' }

  if (/HDPE|PE-HD|PEHD|HOSTALEN/.test(s)) return { family: 'PE-HD', tier: 'S0' }
  if (/LDPE|LLDPE|PE-LD|PELD|DOWLEX|EVA|^PE$/.test(s)) return { family: 'PE-LD', tier: 'S0' }
  if (/PP|MOPLEN|HOSTACOM|STAMAX/.test(s)) return { family: 'PP', tier: 'S0' }

  return { family: abbreviation || 'RESIN', tier: 'S1' }
}

/**
 * Zero-quota client-side formulation & carrier compatibility pre-flight check.
 */
export function evaluateLocalCompatibilityHint(params: {
  polymerAbbreviation?: string
  polymerTrademark?: string
  colorantType?: ColorantType
  functionalAdditives?: FunctionalAdditive[]
  masterbatchPercent?: number
}): LocalCompatibilityAlert | null {
  const { family, tier } = classifyPolymerCompatibility(
    params.polymerAbbreviation,
    params.polymerTrademark,
  )
  const colorant = params.colorantType
  const adds = new Set(params.functionalAdditives || [])

  // 1. Universal PE/EVA masterbatch on non-polyolefin engineering resins -> DANGER
  if (colorant === 'universal_masterbatch' && tier !== 'S0') {
    return {
      level: 'danger',
      tier,
      family,
      messages: {
        en: `Carrier Mismatch (${family}): Universal PE/EVA/wax masterbatch does NOT bond with ${family} and causes severe delamination, gate blush/splay, and impact loss. Use a ${family}-matched carrier.`,
        zh: `载体禁忌（${family}）：通用 PE/EVA/蜡「万能色母」与 ${family} 不相容，极易引发洋葱皮分层、浇口放射雾斑与脆裂！请更换 ${family} 同源专用载体色母。`,
        ja: `キャリア不適合（${family}）：汎用PE/EVAマスターバッチは ${family} と相溶せず、表層剥離やゲート曇り・強度低下を招きます。${family} 専用キャリアを使用してください。`,
        de: `Träger-Unverträglichkeit (${family}): Universal-Masterbatch (PE/EVA) verbindet sich nicht mit ${family} und verursacht Delamination, Angussschleier & Sprödigkeit.`,
        es: `Portador incompatible (${family}): El masterbatch universal PE/EVA no se mezcla con ${family} y causa delaminación severa, halo y fragilidad.`,
        vi: `Cấm kỵ nhựa nền (${family}): Hạt màu đa năng PE/EVA không tương thích với ${family}, gây tách lớp, mờ cổng nhựa và giòn gãy. Hãy dùng hạt màu nền ${family}.`,
      },
    }
  }

  // 2. Ultra-high-temp S2 (>300 C) + liquid color or dry pigment/oil -> DANGER
  if (
    tier === 'S2' &&
    family !== 'PMMA' &&
    (colorant === 'liquid_color' || colorant === 'dry_pigment')
  ) {
    return {
      level: 'danger',
      tier,
      family,
      messages: {
        en: `High-Temp Decomposition Risk (${family} >300 °C): Liquid color vehicles and standard organic dry pigments/oils flash-vaporize and char above 300 °C. Use calcined inorganic metal-oxide pigments on a ${family} carrier.`,
        zh: `超高温裂解风险（${family} >300 °C）：液体色油载体与常规有机色粉/扩散油在 300 °C 以上瞬间气化炭化！必须采用 ${family} 专用载体配耐高温煅烧无机颜料或原厂预着色料。`,
        ja: `高温分解リスク（${family} >300℃）：液体カラーや一般有機顔料・拡散油は300℃超で炭化・ガス化します。${family} キャリアの焼成無機顔料を使用してください。`,
        de: `Hochtemperatur-Zersetzung (${family} >300 °C): Flüssigfarben und organische Pigmente/Öle verkohlen über 300 °C. Kalzinierte anorganische Pigmente verwenden.`,
        es: `Riesgo térmico (${family} >300 °C): El color líquido y pigmentos orgánicos/aceites se carbonizan sobre 300 °C. Usar pigmentos inorgánicos calcinados.`,
        vi: `Nguy cơ cháy phân hủy (${family} >300 °C): Màu nước và bột màu hữu cơ/dầu khuếch tán bị than hóa sinh khí mạnh trên 300 °C. Chỉ dùng bột màu vô cơ chịu nhiệt.`,
      },
    }
  }

  // 3. S4 Safety Red-Line reminder (POM / PVC / PVDF)
  if (tier === 'S4') {
    if (family === 'POM') {
      return {
        level: 'warn',
        tier,
        family,
        messages: {
          en: 'POM Acid Red-Line: NEVER cross-contaminate with trace PVC, halogenated FRs, or acidic pigments (triggers runaway formaldehyde unzipping gas). Purge transitions with neutral HDPE.',
          zh: 'POM 化学安全红线：严禁接触微量 PVC、含卤阻燃剂或酸性颜料（触发链端解聚暴发甲醛气体甚至喷料）！换料须用纯 HDPE 或中性机械洗机料隔离。',
          ja: 'POM 酸禁忌レッドライン：微量のPVC・ハロゲン難燃剤・酸性顔料との接触厳禁（ホルムアルデヒド急激分解）。切替時は中性HDPEでパージ。',
          de: 'POM-Sicherheitswarnung: Niemals mit PVC-Spuren, Halogen-FR oder sauren Pigmenten mischen (heftige Formaldehyd-Abspaltung)! Mit neutralem HDPE spülen.',
          es: 'Línea roja POM: NUNCA contaminar con trazas de PVC, FR halogenados o pigmentos ácidos (gas formaldehído violento). Purgar con HDPE neutro.',
          vi: 'Cảnh báo an toàn POM: TUYỆT ĐỐI KHÔNG lẫn vết PVC, chống cháy halogen hoặc bột màu tính axit (phân hủy khí formaldehyde gây nổ nòng). Tẩy nòng bằng HDPE trung tính.',
        },
      }
    }
    if (family === 'PVC') {
      return {
        level: 'warn',
        tier,
        family,
        messages: {
          en: 'PVC Red-Line: NEVER mix with POM; avoid zinc stearate / Zn-antimicrobials (ZnCl2 catalytic "zinc burn") and Pb-Sn sulfur cross-staining.',
          zh: 'PVC 化学安全红线：严禁接触 POM（双向爆冲放气）；慎防硬脂酸锌/含锌抗菌剂诱发 ZnCl2「锌烧」骤然黑焦，及铅盐与硫醇锡交叉硫污染。',
          ja: 'PVC レッドライン：POMとの混入厳禁。ステアリン酸亜鉛やZn系抗菌剤による「亜鉛焼け」および鉛/錫の硫黄汚染に注意。',
          de: 'PVC-Warnung: Niemals mit POM mischen! Zinkstearat / Zn-Additive („Zinkbrand“ durch ZnCl2) und Pb-Sn-Schwefelverfärbung vermeiden.',
          es: 'Línea roja PVC: NUNCA mezclar con POM; evitar estearato de zinc ("quemadura de zinc" ZnCl2) y manchado cruzado Pb-Sn.',
          vi: 'Cảnh báo an toàn PVC: CẤM lẫn POM; tránh kẽm stearat / kháng khuẩn chứa Zn gây "cháy kẽm" ZnCl2 đen khét tức thì.',
        },
      }
    }
  }

  // 4. Ester / Carbonate S3 (PC, PC+ABS, PC+PBT, PBT, PET) + Antimicrobial / Wax / Liquid Color
  if (
    tier === 'S3' &&
    ['PC', 'PC+ABS', 'PC+PBT', 'PBT', 'PET'].includes(family) &&
    (adds.has('antimicrobial') ||
      adds.has('lubricant_wax') ||
      colorant === 'liquid_color' ||
      colorant === 'dry_pigment')
  ) {
    return {
      level: 'warn',
      tier,
      family,
      messages: {
        en: `${family} Catalytic Outgassing Risk: Antimicrobials (Ag/Zn ions), zinc stearate, alkaline pigments, or dispersant oils can catalyze ester/carbonate chain scission at gate shear. If blush/splay occurs, run 5-10 natural-resin shots BEFORE enlarging gates.`,
        zh: `${family} 催化降解析气预警：抗菌剂（银/锌沸石）、硬脂酸锌、碱性色粉或扩散油极易在浇口高剪切区催化酯键断链起放射雾斑。若遇顽固气纹，动钢料扩浇口前务必先打 5–10 模纯本色料对照！`,
        ja: `${family} 触媒分解リスク：抗菌剤（Ag/Zn）・ステアリン酸亜鉛・塩基性顔料・拡散油はゲート高せん断部でエステル分解ガス（曇り）を誘発します。ゲート拡大前にナチュラル材比較を実施してください。`,
        de: `${family} Abbaurisiko: Antimikrobielle Additive, Zinkstearat, alkalische Pigmente oder Öle katalysieren Kettenspaltung am Anguss. Vor Angussänderung 5–10 Schuss Naturharz testen!`,
        es: `Riesgo catalítico (${family}): Antimicrobianos, estearato de zinc, pigmentos alcalinos o aceites degradan el polímero en la compuerta. ¡Probar 5–10 tiros naturales ANTES de agrandar compuertas!`,
        vi: `Nguy cơ phân hủy xúc tác (${family}): Phụ gia kháng khuẩn, kẽm stearat, bột màu kiềm hoặc dầu khuếch tán dễ gây mờ cổng nhựa. Hãy chạy đối chứng 5–10模 nhựa nguyên sinh TRƯỚC KHI mở rộng cổng khuôn!`,
      },
    }
  }

  return null
}
