import type { DefectSymptom, Locale } from '../types/aicraft'

export type DefectCategory = 'filling' | 'appearance' | 'dimension' | 'demolding'

export interface DefectDefinition {
  code: string
  category: DefectCategory
  labels: Record<Locale, string>
  hot?: boolean
}

/**
 * All 26 canonical defect codes supported by AICraft /v1/optimize
 * localized into 6 global injection-molding languages:
 * EN, ZH, JA, DE, ES, VI.
 */
export const DEFECT_DEFINITIONS: DefectDefinition[] = [
  // Filling & Packing
  {
    code: 'SHORTSHOT',
    category: 'filling',
    hot: true,
    labels: {
      en: 'Short Shot',
      zh: '短射 / 缺胶',
      ja: 'ショートショット',
      de: 'Unterfüllung',
      es: 'Tiro corto',
      vi: 'Thiếu keo',
    },
  },
  {
    code: 'FLASH',
    category: 'filling',
    hot: true,
    labels: {
      en: 'Flash',
      zh: '飞边 / 毛刺',
      ja: 'バリ',
      de: 'Gratbildung',
      es: 'Rebaba',
      vi: 'Ba via / Tràn keo',
    },
  },
  {
    code: 'SHRINKAGE',
    category: 'filling',
    hot: true,
    labels: {
      en: 'Sink / Shrinkage',
      zh: '缩水 / 缩痕',
      ja: 'ヒケ',
      de: 'Einfallstelle',
      es: 'Rechupe',
      vi: 'Rút lõm / Co ngót',
    },
  },
  {
    code: 'AIRTRAP',
    category: 'filling',
    labels: {
      en: 'Air Trap',
      zh: '困气',
      ja: 'エアトラップ',
      de: 'Lufteinschluss',
      es: 'Aire atrapado',
      vi: 'Tắc khí / Bọt khí',
    },
  },
  {
    code: 'DELAYEDFLOW',
    category: 'filling',
    labels: {
      en: 'Hesitation Flow',
      zh: '滞流',
      ja: 'ためらい流動',
      de: 'Fließstockung',
      es: 'Flujo vacilante',
      vi: 'Chảy chậm / Ngưng dòng',
    },
  },
  {
    code: 'SCREWZERO',
    category: 'filling',
    labels: {
      en: 'Zero Cushion',
      zh: '螺杆打底',
      ja: 'クッションゼロ',
      de: 'Kein Massepolster',
      es: 'Cojín en cero',
      vi: 'Hết đệm nhựa',
    },
  },

  // Surface & Appearance
  {
    code: 'WELDLINE',
    category: 'appearance',
    hot: true,
    labels: {
      en: 'Weld Line',
      zh: '熔接痕',
      ja: 'ウェルドライン',
      de: 'Bindenaht',
      es: 'Línea de soldadura',
      vi: 'Đường hàn nhựa',
    },
  },
  {
    code: 'BURN',
    category: 'appearance',
    hot: true,
    labels: {
      en: 'Burn Mark',
      zh: '烧焦 / 困气焦痕',
      ja: '焼け',
      de: 'Brenner / Dieseleffekt',
      es: 'Quemadura',
      vi: 'Cháy khí / Cháy khét',
    },
  },
  {
    code: 'GASVEINS',
    category: 'appearance',
    hot: true,
    labels: {
      en: 'Gas Streaks',
      zh: '气纹',
      ja: 'ガスヤケ / 気紋',
      de: 'Gasschlieren',
      es: 'Ráfagas de gas',
      vi: 'Vệt khí',
    },
  },
  {
    code: 'MATERIALFLOWER',
    category: 'appearance',
    hot: true,
    labels: {
      en: 'Silver Streaks / Splay',
      zh: '料花 / 银丝',
      ja: 'シルバーストリーク',
      de: 'Silberschlieren',
      es: 'Ráfagas plateadas',
      vi: 'Hoa bạc / Vệt bạc',
    },
  },
  {
    code: 'JETTING',
    category: 'appearance',
    labels: {
      en: 'Jetting',
      zh: '喷射纹 / 蛇纹',
      ja: 'ジェッティング',
      de: 'Freistrahlbildung',
      es: 'Chorro / Jetting',
      vi: 'Vệt phun tia',
    },
  },
  {
    code: 'GATEMARK',
    category: 'appearance',
    labels: {
      en: 'Gate Blush / Mark',
      zh: '浇口印 / 晕斑',
      ja: 'ゲートマーク',
      de: 'Angussmarkierung',
      es: 'Marca de compuerta',
      vi: 'Vết cổng nhựa',
    },
  },
  {
    code: 'SHADING',
    category: 'appearance',
    labels: {
      en: 'Gloss Difference',
      zh: '阴阳面 / 光泽不均',
      ja: '光沢ムラ',
      de: 'Glanzunterschied',
      es: 'Diferencia de brillo',
      vi: 'Lệch độ bóng',
    },
  },
  {
    code: 'WATERRIPPLE',
    category: 'appearance',
    labels: {
      en: 'Flow Marks / Water Ripple',
      zh: '水波纹 / 流痕',
      ja: 'フローマーク / 波紋',
      de: 'Fließmarkierungen',
      es: 'Marcas de flujo',
      vi: 'Vân sóng / Vệt dòng chảy',
    },
  },
  {
    code: 'ABERRATION',
    category: 'appearance',
    labels: {
      en: 'Color Variation',
      zh: '色差',
      ja: '色ムラ',
      de: 'Farbabweichung',
      es: 'Variación de color',
      vi: 'Lệch màu',
    },
  },
  {
    code: 'FIBERFLOATATION',
    category: 'appearance',
    labels: {
      en: 'Glass Fiber Exposure',
      zh: '浮纤',
      ja: 'ガラス繊維浮き',
      de: 'Glasfaserschlieren',
      es: 'Fibra expuesta',
      vi: 'Lộ sợi thủy tinh',
    },
  },

  // Dimension & Weight
  {
    code: 'WARPING',
    category: 'dimension',
    hot: true,
    labels: {
      en: 'Warpage',
      zh: '翘曲 / 变形',
      ja: '反り・変形',
      de: 'Verzug',
      es: 'Alabeo / Deformación',
      vi: 'Cong vênh',
    },
  },
  {
    code: 'OVERSIZE',
    category: 'dimension',
    labels: {
      en: 'Oversize',
      zh: '尺寸偏大',
      ja: '寸法過大',
      de: 'Übermaß',
      es: 'Sobredimensión',
      vi: 'Quá kích thước',
    },
  },
  {
    code: 'UNDERSIZE',
    category: 'dimension',
    labels: {
      en: 'Undersize',
      zh: '尺寸偏小',
      ja: '寸法過小',
      de: 'Untermaß',
      es: 'Subdimensión',
      vi: 'Thiếu kích thước',
    },
  },
  {
    code: 'HEAVYWEIGHT',
    category: 'dimension',
    labels: {
      en: 'Overweight',
      zh: '克重偏重',
      ja: '重量過多',
      de: 'Übergewicht',
      es: 'Sobrepeso',
      vi: 'Thừa trọng lượng',
    },
  },
  {
    code: 'LIGHTWEIGHT',
    category: 'dimension',
    labels: {
      en: 'Underweight',
      zh: '克重偏轻',
      ja: '重量不足',
      de: 'Untergewicht',
      es: 'Bajo peso',
      vi: 'Thiếu trọng lượng',
    },
  },

  // Demolding & Gate
  {
    code: 'HARDDEMOLDING',
    category: 'demolding',
    labels: {
      en: 'Hard Demolding',
      zh: '粘模 / 脱模困难',
      ja: '離型不良',
      de: 'Entformungsproblem',
      es: 'Desmoldeo difícil',
      vi: 'Kẹt khuôn / Khó đẩy',
    },
  },
  {
    code: 'TOPWHITE',
    category: 'demolding',
    labels: {
      en: 'Ejector Whitening',
      zh: '顶白 / 顶凸',
      ja: '突き出し白化',
      de: 'Auswerfer-Weißbruch',
      es: 'Blanqueo de botador',
      vi: 'Trắng chốt đẩy',
    },
  },
  {
    code: 'WIREDRAWING',
    category: 'demolding',
    labels: {
      en: 'Stringing / Drooling',
      zh: '拉丝',
      ja: '糸引き・鼻たれ',
      de: 'Fadenziehen',
      es: 'Hilos / Babeo',
      vi: 'Kéo tơ / Chảy nhựa',
    },
  },
  {
    code: 'GATEHEIGHT',
    category: 'demolding',
    labels: {
      en: 'High Gate Vestige',
      zh: '浇口过高',
      ja: 'ゲート残り過大',
      de: 'Angussüberstand',
      es: 'Compuerta alta',
      vi: 'Cuống cổng cao',
    },
  },
  {
    code: 'SOFTWATEROUTLET',
    category: 'demolding',
    labels: {
      en: 'Soft / Unfrozen Sprue',
      zh: '水口发软',
      ja: 'スプル固化不足',
      de: 'Weicher Anguss',
      es: 'Bebedero blando',
      vi: 'Cuống nhựa mềm',
    },
  },
]

export const GAS_DEFECT_CODES = new Set(['GASVEINS', 'MATERIALFLOWER'])

export type GasDirectionTag =
  | 'dry'
  | 'slow'
  | 'fast'
  | 'suckback'
  | 'natural_test'
  | 'carrier'
  | 'slip'
  | 'nucleation'
  | 'purge'

export interface DefectSymptomOption {
  id: DefectSymptom
  direction: GasDirectionTag
  applicableDefects: string[]
  labels: Record<Locale, string>
  hints: Record<Locale, string>
}

export const DEFECT_SYMPTOM_OPTIONS: DefectSymptomOption[] = [
  {
    id: 'moisture_silver',
    direction: 'dry',
    applicableDefects: ['GASVEINS', 'MATERIALFLOWER', 'GATEMARK'],
    labels: {
      en: 'Moisture Silver Streaks (Resin / Masterbatch)',
      zh: '水汽银丝（主料或色母带水）',
      ja: '水分シルバー（主材・マスターバッチ吸湿）',
      de: 'Feuchtigkeitsschlieren (Harz / Masterbatch)',
      es: 'Ráfagas por humedad (Resina / Masterbatch)',
      vi: 'Vệt bạc do ẩm (Nhựa nền / Hạt màu)',
    },
    hints: {
      en: 'Verify dew-point drying of BOTH base resin and masterbatch first.',
      zh: '优先核查主料与色母是否同步深度烘干，含水超标仅调射速无效。',
      ja: '主材とマスターバッチ双方の露点乾燥を優先確認してください。',
      de: 'Trocknung von Basisharz UND Masterbatch zuerst prüfen.',
      es: 'Verificar secado de resina base y masterbatch primero.',
      vi: 'Kiểm tra sấy khô cả nhựa nền và hạt màu trước tiên.',
    },
  },
  {
    id: 'degradation_yellow',
    direction: 'slow',
    applicableDefects: ['GASVEINS', 'MATERIALFLOWER', 'BURN', 'ABERRATION'],
    labels: {
      en: 'Thermal Degradation / Yellow Splay',
      zh: '热降解 / 黄褐料花',
      ja: '熱分解 / 焼けシルバー',
      de: 'Thermischer Abbau / Gelbe Schlieren',
      es: 'Degradación térmica / Amarilleo',
      vi: 'Phân hủy nhiệt / Ố vàng',
    },
    hints: {
      en: 'Lower nozzle/front melt temp, screw RPM & peak shear speed.',
      zh: '降低喷嘴与前段温度、螺杆转速及高剪切段射速。',
      ja: 'ノズル・前段温度、スクリュ回転数、せん断射出速度を下げる。',
      de: 'Düsen-/Fronttemp., Drehzahl und Schergeschw. senken.',
      es: 'Bajar temp. de boquilla, RPM y velocidad de cizalla.',
      vi: 'Giảm nhiệt đầu phun, vòng tua vít và tốc độ cắt.',
    },
  },
  {
    id: 'gate_blush',
    direction: 'slow',
    applicableDefects: ['GASVEINS', 'MATERIALFLOWER', 'GATEMARK'],
    labels: {
      en: 'Gate Blush / Shear Splay',
      zh: '浇口剪切气纹 / 雾晕',
      ja: 'ゲートブラッシュ / せん断ガス',
      de: 'Angussschleier / Scherung',
      es: 'Halo en compuerta / Cizalla',
      vi: 'Mờ cổng nhựa / Cắt cao',
    },
    hints: {
      en: 'Reduce gate-entry injection speed (IV0) & consider higher mold temp.',
      zh: '仅降低过浇口初段射速 (IV0) 保护主充填段，必要时提模温。',
      ja: 'ゲート通過初速 (IV0) を下げ、金型温度を上げる。',
      de: 'Anfahrgeschwindigkeit (IV0) senken, Werkzeugtemp. erhöhen.',
      es: 'Reducir velocidad inicial (IV0) y subir temp. molde.',
      vi: 'Giảm tốc độ qua cổng (IV0) và tăng nhiệt khuôn.',
    },
  },
  {
    id: 'trapped_air',
    direction: 'slow',
    applicableDefects: ['GASVEINS', 'AIRTRAP', 'BURN'],
    labels: {
      en: 'Trapped Air / End-of-Fill Gas',
      zh: '困气 / 末端排气不良',
      ja: 'ガス閉じ込め / 末端ガスヤケ',
      de: 'Lufteinschluss / Entlüftung',
      es: 'Aire atrapado / Ventilación',
      vi: 'Kẹt khí / Thoát khí kém',
    },
    hints: {
      en: 'Slow end-of-fill speed and inspect parting-line vents & clamp margin.',
      zh: '降低末端射速，排查分型面排气与过度锁模。',
      ja: '充填終盤速度を下げ、パーティング換気と過型締を確認。',
      de: 'Endgeschwindigkeit senken, Entlüftung & Schließkraft prüfen.',
      es: 'Reducir velocidad final; revisar ventilación y cierre.',
      vi: 'Giảm tốc độ cuối; kiểm tra rãnh thoát khí & lực kẹp.',
    },
  },
  {
    id: 'cold_hesitation',
    direction: 'fast',
    applicableDefects: ['GASVEINS', 'WATERRIPPLE', 'DELAYEDFLOW'],
    labels: {
      en: 'Cold Flow / Hesitation Splay',
      zh: '冷料滞流气纹 (需提速)',
      ja: '冷流滞留ガス (増速検討)',
      de: 'Kaltfließ- / Verzögerungsschlieren',
      es: 'Flujo frío / Vacilación (acelerar)',
      vi: 'Dòng nguội / Chững dòng (tăng tốc)',
    },
    hints: {
      en: 'Targeted mid-fill speed-up (+5~10%) with single closed-loop reversal guard.',
      zh: '中段射速定向小幅提升 (+5~10%)，若恶化自动单次反转。',
      ja: '中盤射出速度を小幅アップ (+5〜10%)。悪化時は1回自動反転。',
      de: 'Mittlere Einspritzgeschw. leicht erhöhen (+5–10%) mit Rücknahme.',
      es: 'Subir velocidad media (+5–10%) con reversión automática.',
      vi: 'Tăng nhẹ tốc độ giữa (+5–10%) kèm bảo vệ đảo chiều.',
    },
  },
  {
    id: 'suckback_air',
    direction: 'suckback',
    applicableDefects: ['GASVEINS', 'MATERIALFLOWER'],
    labels: {
      en: 'Suck-Back / Air Entrainment',
      zh: '松退过大卷气',
      ja: 'サックバック過大・空気巻込み',
      de: 'Dekompression / Lufteinzug',
      es: 'Descompresión excesiva / Aire',
      vi: 'Hút ngược quá mức / Lọt khí',
    },
    hints: {
      en: 'Trim decompression distance (DDAM) and raise back pressure slightly.',
      zh: '减小松退距离 (DDAM) 并微增背压以抑制卷气。',
      ja: 'サックバック量 (DDAM) を減らし、背圧をわずかに上げる。',
      de: 'Dekompression (DDAM) reduzieren, Staudruck leicht erhöhen.',
      es: 'Reducir descompresión (DDAM) y subir un poco contrapresión.',
      vi: 'Giảm hút ngược (DDAM) và tăng nhẹ áp suất ngược.',
    },
  },
  {
    id: 'additive_incompatibility',
    direction: 'natural_test',
    applicableDefects: ['GASVEINS', 'MATERIALFLOWER', 'GATEMARK', 'ABERRATION', 'BURN'],
    labels: {
      en: 'Masterbatch / Additive Chemical Reaction',
      zh: '色母 / 功能助剂（抗菌/阻燃）化学不相容',
      ja: 'マスターバッチ・添加剤（抗菌/難燃）化学不適合',
      de: 'Masterbatch- / Additiv-Unverträglichkeit',
      es: 'Incompatibilidad química Masterbatch / Aditivo',
      vi: 'Phản ứng hóa học Hạt màu / Phụ gia (Kháng khuẩn/Chống cháy)',
    },
    hints: {
      en: 'Freeze blind speed tweaks; run 5-10 natural-resin control shots BEFORE modifying gate steel.',
      zh: '冻结盲目变速！动钢料扩浇口前先用 100% 纯本色料裸打 5–10 模做对照隔离。',
      ja: '盲目的な速度変更を停止。ゲート追加工の前にナチュラル材5〜10ショット比較を実施。',
      de: 'Kein blindes Nachstellen! Vor Angussänderung 5–10 Schuss Naturharz-Vergleich fahren.',
      es: 'Frenar cambios ciegos; correr 5–10 tiros con resina natural ANTES de tocar el acero.',
      vi: 'Ngừng chỉnh mò tốc độ; phun đối chứng 5–10模 nhựa nguyên sinh TRƯỚC KHI sửa cổng khuôn.',
    },
  },
  {
    id: 'delamination_peeling',
    direction: 'carrier',
    applicableDefects: [
      'GASVEINS',
      'MATERIALFLOWER',
      'GATEMARK',
      'WELDLINE',
      'TOPWHITE',
      'HARDDEMOLDING',
    ],
    labels: {
      en: 'Onion-Skin Delamination / Carrier Peeling',
      zh: '洋葱皮分层 / 起皮（疑似万能色母载体不溶）',
      ja: '表層剥離・デラミネーション（キャリア不適合）',
      de: 'Schichtablösung / Delamination (Trägerinkompatibel)',
      es: 'Delaminación / Descamación (Portador incompatible)',
      vi: 'Tách lớp vỏ hành / Bong tróc (Không hợp nhựa nền hạt màu)',
    },
    hints: {
      en: 'Check for incompatible PE/EVA universal carrier or excess EBS wax; test 100% natural resin.',
      zh: '重点排查工程塑料误用 PE/EVA 万能载体或过量 EBS 蜡，用纯本色料对照验证。',
      ja: '汎用PE/EVAキャリアや過剰EBSワックスを確認し、ナチュラル材で比較検証。',
      de: 'Auf inkompatiblen PE/EVA-Universalträger oder Wachsüberschuss prüfen; Naturharz testen.',
      es: 'Revisar portador universal PE/EVA o exceso de cera EBS; validar con resina natural.',
      vi: 'Kiểm tra hạt màu đa năng PE/EVA hoặc thừa sáp EBS; chạy thử nhựa nguyên sinh.',
    },
  },
  {
    id: 'liquid_color_slip',
    direction: 'slip',
    applicableDefects: [
      'SCREWZERO',
      'LIGHTWEIGHT',
      'HEAVYWEIGHT',
      'GATEMARK',
      'GASVEINS',
      'SHADING',
    ],
    labels: {
      en: 'Liquid Color / Dispersant Oil Screw Slip & Blush',
      zh: '液体色油 / 扩散油（白矿油）打滑与雾斑',
      ja: '液体着色剤・拡散オイルによるスクリュスリップ / 曇り',
      de: 'Flüssigfarbe / Dispersionsöl-Schneckenschlupf',
      es: 'Deslizamiento de husillo por color líquido / aceite',
      vi: 'Trượt trục vít / Mờ cổng do màu nước hoặc dầu khuếch tán',
    },
    hints: {
      en: 'Bypass liquid/oil colorant on natural resin and consider lowering rear zone temp 5-10 °C.',
      zh: '旁路色油试打纯本色料确认加料稳定性，并可下调下料段温度 5–10 °C。',
      ja: '液体カラーをバイパスしてナチュラル材で確認し、後部シリンダ温度を5〜10℃下げる。',
      de: 'Flüssigfarbe umgehen (Naturharz testen) und Einzugszonentemp. um 5–10 °C senken.',
      es: 'Omitir color líquido con resina natural y bajar 5–10 °C la zona trasera.',
      vi: 'Ngắt bơm màu nước để thử nhựa nguyên sinh và giảm 5–10 °C nhiệt vùng cấp liệu.',
    },
  },
  {
    id: 'pigment_warpage',
    direction: 'nucleation',
    applicableDefects: ['WARPING', 'OVERSIZE', 'UNDERSIZE'],
    labels: {
      en: 'Color-Specific Pigment Nucleation Warpage',
      zh: '换色即翘曲（酞菁蓝/绿等有机颜料异相成核）',
      ja: '特定色のみ反り変形（フタロシアニン等の顔料核剤効果）',
      de: 'Farbspezifischer Verzug durch Pigment-Nukleierung',
      es: 'Alabeo al cambiar color (Nucleación por pigmento)',
      vi: 'Cong vênh khi đổi màu (Tạo mầm kết tinh do bột màu hữu cơ)',
    },
    hints: {
      en: 'Run 5-10 natural shots at identical settings; if flat, switch to low-nucleating pigments.',
      zh: '维持同参数打 5–10 模纯本色料对照；若本色平整，需换非成核颜料或加均化剂。',
      ja: '同条件でナチュラル材を成形し、平坦なら低核形成顔料またはレベリング剤へ変更。',
      de: '5–10 Schuss Naturharz bei gleichen Parametern prüfen; ggf. verzugsarme Pigmente wählen.',
      es: 'Correr 5–10 tiros naturales iguales; si salen planos, cambiar a pigmento no nucleante.',
      vi: 'Chạy 5–10模 nhựa tự nhiên cùng thông số; nếu phẳng thì đổi bột màu ít tạo mầm.',
    },
  },
  {
    id: 'purge_residue',
    direction: 'purge',
    applicableDefects: ['GASVEINS', 'MATERIALFLOWER', 'BURN', 'ABERRATION'],
    labels: {
      en: 'Purging Compound / Cross-Resin Hang-Up Outgassing',
      zh: '化学洗机料残留 / 前序异种树脂混料放气',
      ja: 'パージ材残留・異種樹脂コンタミによるガス発生',
      de: 'Reinigungsgranulat-Rest / Fremdharz-Kontamination',
      es: 'Residuo de compuesto de purga / Contaminación cruzada',
      vi: 'Tồn dư chất tẩy nòng / Nhiễm chéo nhựa cũ sinh khí',
    },
    hints: {
      en: 'Flush check-ring & hot-runner dead spots thoroughly with virgin natural base resin.',
      zh: '用干燥纯本色基材彻底冲净止逆环、射嘴与热流道死角残留的发泡/碱性洗机料。',
      ja: '逆流防止リングとホットランナ死角を発泡パージ材が残らぬようナチュラル材で完全置換。',
      de: 'Rückstromsperre und Heißkanal-Toträume gründlich mit reinem Naturharz spülen.',
      es: 'Purgar válvula check y puntos muertos de colada caliente con resina natural virgen.',
      vi: 'Xả sạch van một chiều và góc chết kênh nóng bằng nhựa nguyên sinh đã sấy.',
    },
  },
]

export function getSymptomOptionsForDefect(defectCode: string): DefectSymptomOption[] {
  const code = (defectCode || '').trim().toUpperCase()
  return DEFECT_SYMPTOM_OPTIONS.filter((opt) => opt.applicableDefects.includes(code))
}

export const DEFECT_BY_CODE: Record<string, DefectDefinition> = Object.fromEntries(
  DEFECT_DEFINITIONS.map((d) => [d.code, d]),
)

export function getDefectLabel(code: string, locale: Locale): string {
  const def = DEFECT_BY_CODE[code]
  if (!def) return code
  return def.labels[locale] || def.labels.en
}

export const DEFECT_CATEGORIES: { id: DefectCategory; labels: Record<Locale, string> }[] = [
  {
    id: 'filling',
    labels: {
      en: 'Filling & Cushion',
      zh: '充填与料垫',
      ja: '充填・クッション',
      de: 'Füllung & Polster',
      es: 'Llenado y Cojín',
      vi: 'Điền đầy & Đệm',
    },
  },
  {
    id: 'appearance',
    labels: {
      en: 'Surface & Cosmetic',
      zh: '表面外观',
      ja: '外観・表面',
      de: 'Oberfläche',
      es: 'Superficie',
      vi: 'Ngoại quan',
    },
  },
  {
    id: 'dimension',
    labels: {
      en: 'Dimension & Weight',
      zh: '尺寸与克重',
      ja: '寸法・重量',
      de: 'Maß & Gewicht',
      es: 'Dimensión y Peso',
      vi: 'Kích thước & KL',
    },
  },
  {
    id: 'demolding',
    labels: {
      en: 'Demolding & Gate',
      zh: '脱模与水口',
      ja: '離型・ゲート',
      de: 'Entformung',
      es: 'Desmoldeo',
      vi: 'Đẩy khuôn & Cổng',
    },
  },
]
