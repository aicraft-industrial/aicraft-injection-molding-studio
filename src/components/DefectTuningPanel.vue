<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { AlertTriangle, ChevronDown, ChevronRight, FlaskConical, Gauge, MapPin, ShieldCheck, Sparkles, X } from 'lucide-vue-next'
import type {
  AirShotObservation,
  ColorantType,
  DefectFeedback,
  DefectLevel,
  DefectPosition,
  DefectSymptom,
  FieldMeasurements,
  FormulationIsolationInput,
  FunctionalAdditive,
  NaturalControlResult,
  OptStrategy,
  OptimizationObjective,
  PolymerAsset,
  PressureUnit,
  QualityGuardrail,
  SelectedDefect,
} from '../types/aicraft'
import {
  DEFECT_CATEGORIES,
  DEFECT_DEFINITIONS,
  DEFECT_SYMPTOM_OPTIONS,
  getDefectLabel,
  getSymptomOptionsForDefect,
  type DefectCategory,
  type GasDirectionTag,
} from '../data/defects'
import { evaluateLocalCompatibilityHint } from '../data/compatibilityHint'
import { useI18n, type MessageKey } from '../i18n'

const props = defineProps<{
  selectedDefects: SelectedDefect[]
  optimizationObjective: OptimizationObjective
  optStrategy?: OptStrategy
  qualityGuardrails: QualityGuardrail[]
  maxCycleTimeS?: number
  targetYieldPercent?: number
  measurements: FieldMeasurements
  isolation: FormulationIsolationInput
  activePolymer?: PolymerAsset
  pressureUnit: PressureUnit
  loading: boolean
}>()

const emit = defineEmits<{
  (e: 'update:selectedDefects', val: SelectedDefect[]): void
  (e: 'update:optimizationObjective', val: OptimizationObjective): void
  (e: 'update:optStrategy', val: OptStrategy): void
  (e: 'update:qualityGuardrails', val: QualityGuardrail[]): void
  (e: 'update:maxCycleTimeS', val: number | undefined): void
  (e: 'update:targetYieldPercent', val: number | undefined): void
  (e: 'update:measurements', val: FieldMeasurements): void
  (e: 'update:isolation', val: FormulationIsolationInput): void
  (e: 'runOptimize'): void
}>()

const { t, locale } = useI18n()
const activeCat = ref<'hot' | DefectCategory>('hot')
const showMeasurements = ref(false)
const showGuardrails = ref(false)
const showIsolation = ref(false)

const FORMULATION_SYMPTOMS = new Set<DefectSymptom>([
  'additive_incompatibility',
  'delamination_peeling',
  'liquid_color_slip',
  'pigment_warpage',
  'purge_residue',
])

watch(
  () => [props.selectedDefects, props.isolation] as const,
  ([defs, iso]) => {
    if (
      defs.some((d) => d.symptom && FORMULATION_SYMPTOMS.has(d.symptom)) ||
      (iso.natural_resin_control_result && iso.natural_resin_control_result !== 'not_tested') ||
      (iso.air_shot_observation && iso.air_shot_observation !== 'not_checked')
    ) {
      showIsolation.value = true
    }
  },
  { deep: true, immediate: true },
)

const colorantOptions: { id: '' | ColorantType; labelKey: MessageKey }[] = [
  { id: '', labelKey: 'ctAuto' },
  { id: 'none', labelKey: 'ctNone' },
  { id: 'matched_masterbatch', labelKey: 'ctMatched' },
  { id: 'universal_masterbatch', labelKey: 'ctUniversal' },
  { id: 'liquid_color', labelKey: 'ctLiquid' },
  { id: 'dry_pigment', labelKey: 'ctDryPigment' },
  { id: 'precompounded', labelKey: 'ctPrecompounded' },
]

const additiveOptions: { id: FunctionalAdditive; labelKey: MessageKey }[] = [
  { id: 'antimicrobial', labelKey: 'addAntimicrobial' },
  { id: 'flame_retardant', labelKey: 'addFlameRetardant' },
  { id: 'uv_hals', labelKey: 'addUvHals' },
  { id: 'lubricant_wax', labelKey: 'addLubricantWax' },
  { id: 'regrind', labelKey: 'addRegrind' },
]

const airShotOptions: { id: AirShotObservation; labelKey: MessageKey }[] = [
  { id: 'not_checked', labelKey: 'airNotChecked' },
  { id: 'clean', labelKey: 'airClean' },
  { id: 'bubbles_foam', labelKey: 'airBubbles' },
  { id: 'discolored_odor', labelKey: 'airOdor' },
  { id: 'oily_unmixed', labelKey: 'airOily' },
]

const naturalControlOptions: { id: NaturalControlResult; labelKey: MessageKey; activeCls: string }[] = [
  {
    id: 'not_tested',
    labelKey: 'ncNotTested',
    activeCls: 'bg-slate-500/15 text-[var(--hmi-text)] border-slate-400/40 font-semibold',
  },
  {
    id: 'defect_gone',
    labelKey: 'ncGone',
    activeCls: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 border-emerald-500/45 font-semibold',
  },
  {
    id: 'defect_persists',
    labelKey: 'ncPersists',
    activeCls: 'bg-amber-500/15 text-amber-600 dark:text-amber-300 border-amber-500/45 font-semibold',
  },
]

const effectiveAdditives = computed<FunctionalAdditive[]>(() => {
  if (props.isolation.functional_additives) return props.isolation.functional_additives
  return props.activePolymer?.functional_additives || []
})

const effectiveColorant = computed<ColorantType | undefined>(
  () => props.isolation.colorant_type ?? props.activePolymer?.colorant_type,
)

const localCompatAlert = computed(() =>
  evaluateLocalCompatibilityHint({
    polymerAbbreviation: props.activePolymer?.polymer_abbreviation,
    polymerTrademark: props.activePolymer?.polymer_trademark,
    colorantType: effectiveColorant.value,
    functionalAdditives: effectiveAdditives.value,
    masterbatchPercent: props.activePolymer?.masterbatch_percent,
  }),
)

const isolationActiveCount = computed(() => {
  let n = 0
  if (effectiveColorant.value) n += 1
  if (effectiveAdditives.value.length) n += 1
  if (props.isolation.air_shot_observation && props.isolation.air_shot_observation !== 'not_checked') n += 1
  if (
    props.isolation.natural_resin_control_result &&
    props.isolation.natural_resin_control_result !== 'not_tested'
  ) {
    n += 1
  }
  return n
})

function updateColorant(raw: string) {
  emit('update:isolation', {
    ...props.isolation,
    colorant_type: (raw || undefined) as ColorantType | undefined,
  })
}

function toggleAdditive(add: FunctionalAdditive) {
  const cur = new Set(effectiveAdditives.value)
  if (cur.has(add)) {
    cur.delete(add)
  } else {
    cur.add(add)
  }
  emit('update:isolation', {
    ...props.isolation,
    functional_additives: Array.from(cur),
  })
}

function setAirShot(obs: AirShotObservation) {
  emit('update:isolation', {
    ...props.isolation,
    air_shot_observation: obs === 'not_checked' ? undefined : obs,
  })
}

function setNaturalControl(res: NaturalControlResult) {
  emit('update:isolation', {
    ...props.isolation,
    natural_resin_control_result: res === 'not_tested' ? undefined : res,
  })
}

const objectives: { id: OptimizationObjective; labelKey: MessageKey; activeCls: string }[] = [
  {
    id: 'defect_elimination',
    labelKey: 'objDefect',
    activeCls: 'bg-amber-500/15 border-amber-500/50 text-amber-600 dark:text-amber-300 font-semibold',
  },
  {
    id: 'cycle_reduction',
    labelKey: 'objCycle',
    activeCls: 'bg-emerald-500/15 border-emerald-500/50 text-emerald-600 dark:text-emerald-300 font-semibold',
  },
  {
    id: 'low_stress_optical',
    labelKey: 'objOptical',
    activeCls: 'bg-cyan-500/15 border-cyan-500/50 text-cyan-600 dark:text-cyan-300 font-semibold',
  },
  {
    id: 'material_saving',
    labelKey: 'objMaterial',
    activeCls: 'bg-indigo-500/15 border-indigo-500/50 text-indigo-600 dark:text-indigo-300 font-semibold',
  },
]

const guardrailOptions: { id: QualityGuardrail; labelKey: MessageKey }[] = [
  { id: 'high_transparency', labelKey: 'gTransparency' },
  { id: 'low_residual_stress', labelKey: 'gLowStress' },
  { id: 'no_weld_line', labelKey: 'gNoWeld' },
  { id: 'no_flash', labelKey: 'gNoFlash' },
  { id: 'tight_dimension', labelKey: 'gTightDim' },
  { id: 'high_strength', labelKey: 'gHighStrength' },
]

function toggleGuardrail(g: QualityGuardrail) {
  if (props.qualityGuardrails.includes(g)) {
    emit(
      'update:qualityGuardrails',
      props.qualityGuardrails.filter((x) => x !== g),
    )
  } else {
    emit('update:qualityGuardrails', [...props.qualityGuardrails, g])
  }
}

function updateMaxCycle(raw: string) {
  const num = raw.trim() === '' ? undefined : Number(raw)
  emit('update:maxCycleTimeS', num !== undefined && !Number.isNaN(num) && num > 0 ? num : undefined)
}

function updateTargetYield(raw: string) {
  const num = raw.trim() === '' ? undefined : Number(raw)
  emit(
    'update:targetYieldPercent',
    num !== undefined && !Number.isNaN(num) && num > 0 && num <= 100 ? num : undefined,
  )
}

const canRunOptimize = computed(
  () => props.selectedDefects.length > 0 || props.optimizationObjective !== 'defect_elimination',
)

const filteredDefects = computed(() => {
  if (activeCat.value === 'hot') {
    return DEFECT_DEFINITIONS.filter((d) => d.hot)
  }
  return DEFECT_DEFINITIONS.filter((d) => d.category === activeCat.value)
})

const levels: { id: DefectLevel; labelKey: 'severityMild' | 'severityModerate' | 'severitySevere' | 'severityCritical'; cls: string }[] = [
  { id: 'mild', labelKey: 'severityMild', cls: 'bg-sky-500/15 text-sky-400 border-sky-500/35' },
  { id: 'moderate', labelKey: 'severityModerate', cls: 'bg-amber-500/15 text-amber-400 border-amber-500/35' },
  { id: 'severe', labelKey: 'severitySevere', cls: 'bg-orange-500/15 text-orange-400 border-orange-500/35' },
  { id: 'critical', labelKey: 'severityCritical', cls: 'bg-rose-500/15 text-rose-400 border-rose-500/35' },
]

const positions: { id: DefectPosition; labelKey: 'posUnspecified' | 'posNearGate' | 'posPartBody' | 'posFarGate' }[] = [
  { id: 'unspecified', labelKey: 'posUnspecified' },
  { id: 'near_gate', labelKey: 'posNearGate' },
  { id: 'part_body', labelKey: 'posPartBody' },
  { id: 'far_gate', labelKey: 'posFarGate' },
]

const feedbackOptions: { id: '' | DefectFeedback; labelKey: 'fbNone' | 'fbGood' | 'fbUnchanged' | 'fbBad'; cls: string }[] = [
  { id: '', labelKey: 'fbNone', cls: 'bg-slate-500/15 text-[var(--hmi-text)] border-slate-400/40' },
  { id: 'good', labelKey: 'fbGood', cls: 'bg-emerald-500/15 text-emerald-500 border-emerald-500/40' },
  { id: 'unchanged', labelKey: 'fbUnchanged', cls: 'bg-amber-500/15 text-amber-500 border-amber-500/40' },
  { id: 'bad', labelKey: 'fbBad', cls: 'bg-rose-500/15 text-rose-500 border-rose-500/40' },
]

function isSelected(code: string): boolean {
  return props.selectedDefects.some((d) => d.desc === code)
}

function toggleDefect(code: string) {
  if (isSelected(code)) {
    emit(
      'update:selectedDefects',
      props.selectedDefects.filter((d) => d.desc !== code),
    )
  } else {
    emit('update:selectedDefects', [
      ...props.selectedDefects,
      { desc: code, level: 'moderate', position: 'unspecified' },
    ])
  }
}

function setLevel(code: string, level: DefectLevel) {
  emit(
    'update:selectedDefects',
    props.selectedDefects.map((d) => (d.desc === code ? { ...d, level } : d)),
  )
}

function setPosition(code: string, position: DefectPosition) {
  emit(
    'update:selectedDefects',
    props.selectedDefects.map((d) => (d.desc === code ? { ...d, position } : d)),
  )
}

function setFeedback(code: string, fb: '' | DefectFeedback) {
  emit(
    'update:selectedDefects',
    props.selectedDefects.map((d) =>
      d.desc === code ? { ...d, feedback: fb || undefined } : d,
    ),
  )
}

function setSymptom(code: string, rawSymptom: string) {
  const sym = (rawSymptom || undefined) as DefectSymptom | undefined
  emit(
    'update:selectedDefects',
    props.selectedDefects.map((d) => (d.desc === code ? { ...d, symptom: sym } : d)),
  )
}

function getSymptomOption(sym?: DefectSymptom) {
  if (!sym) return null
  return DEFECT_SYMPTOM_OPTIONS.find((opt) => opt.id === sym) || null
}

function symptomBadgeCls(dir: GasDirectionTag): string {
  if (dir === 'fast') return 'bg-emerald-500/15 border-emerald-500/40 text-emerald-600 dark:text-emerald-300'
  if (dir === 'slow') return 'bg-amber-500/15 border-amber-500/40 text-amber-600 dark:text-amber-300'
  if (dir === 'suckback') return 'bg-indigo-500/15 border-indigo-500/40 text-indigo-600 dark:text-indigo-300'
  if (dir === 'natural_test') return 'bg-purple-500/15 border-purple-500/45 text-purple-600 dark:text-purple-300'
  if (dir === 'carrier' || dir === 'purge') return 'bg-rose-500/15 border-rose-500/45 text-rose-600 dark:text-rose-300'
  if (dir === 'slip') return 'bg-orange-500/15 border-orange-500/45 text-orange-600 dark:text-orange-300'
  if (dir === 'nucleation') return 'bg-cyan-500/15 border-cyan-500/45 text-cyan-600 dark:text-cyan-300'
  return 'bg-sky-500/15 border-sky-500/40 text-sky-600 dark:text-sky-300'
}

function symptomBadgeText(dir: GasDirectionTag): string {
  if (dir === 'fast') return '↑ IV'
  if (dir === 'slow') return '↓ IV'
  if (dir === 'suckback') return '↓ DDAM'
  if (dir === 'natural_test') return 'TEST NATURAL'
  if (dir === 'carrier') return 'CARRIER'
  if (dir === 'slip') return 'SLIP / OIL'
  if (dir === 'nucleation') return 'NUCLEATION'
  if (dir === 'purge') return 'PURGE'
  return 'DRY'
}

function removeDefect(code: string) {
  emit(
    'update:selectedDefects',
    props.selectedDefects.filter((d) => d.desc !== code),
  )
}

function updateMeasure(key: keyof FieldMeasurements, raw: string) {
  const next = { ...props.measurements }
  const num = raw.trim() === '' ? undefined : Number(raw)
  next[key] = num !== undefined && !Number.isNaN(num) ? num : undefined
  emit('update:measurements', next)
}
</script>

<template>
  <div class="hmi-panel p-4 space-y-3">
    <!-- P1-1: 4-Objective Switcher -->
    <div class="space-y-1.5 pb-2.5 border-b border-[var(--hmi-border)]">
      <div class="flex items-center justify-between">
        <span class="text-[11px] font-semibold uppercase tracking-wider text-[var(--hmi-text-muted)]">
          {{ t('objSectionTitle') }}
        </span>
        <span class="text-[10.5px] font-mono-num text-cyan-500 uppercase">
          {{ optimizationObjective.replace(/_/g, ' ') }}
        </span>
      </div>
      <div class="grid grid-cols-2 gap-1.5">
        <button
          v-for="obj in objectives"
          :key="obj.id"
          type="button"
          class="px-2.5 py-1.5 rounded-lg border text-left text-xs transition-all cursor-pointer"
          :class="
            optimizationObjective === obj.id
              ? obj.activeCls
              : 'bg-[var(--hmi-surface-2)] border-[var(--hmi-border)] text-[var(--hmi-text-muted)] hover:text-[var(--hmi-text)]'
          "
          @click="emit('update:optimizationObjective', obj.id)"
        >
          {{ t(obj.labelKey) }}
        </button>
      </div>

      <!-- Collapsible Quality Guardrails & Max Cycle Ceiling -->
      <div class="pt-1">
        <button
          type="button"
          class="flex items-center justify-between w-full text-left text-[11px] font-medium text-[var(--hmi-text-muted)] hover:text-[var(--hmi-text)] cursor-pointer"
          @click="showGuardrails = !showGuardrails"
        >
          <span class="inline-flex items-center gap-1.5">
            <ShieldCheck class="w-3.5 h-3.5 text-emerald-500" />
            <span>{{ t('guardrailsToggle') }}</span>
            <span
              v-if="qualityGuardrails.length || maxCycleTimeS"
              class="px-1.5 py-0.2 rounded-full bg-emerald-500/15 text-emerald-500 font-mono-num text-[10px]"
            >
              {{ qualityGuardrails.length + (maxCycleTimeS ? 1 : 0) }}
            </span>
          </span>
          <component :is="showGuardrails ? ChevronDown : ChevronRight" class="w-3.5 h-3.5" />
        </button>

        <div v-if="showGuardrails" class="mt-2 space-y-2">
          <div class="flex flex-wrap gap-1">
            <button
              v-for="gr in guardrailOptions"
              :key="gr.id"
              type="button"
              class="px-2 py-1 rounded border text-[10.5px] font-medium transition-colors cursor-pointer"
              :class="
                qualityGuardrails.includes(gr.id)
                  ? 'bg-emerald-500/15 border-emerald-500/45 text-emerald-600 dark:text-emerald-300'
                  : 'bg-[var(--hmi-surface-2)] border-[var(--hmi-border)] text-[var(--hmi-text-soft)] hover:text-[var(--hmi-text)]'
              "
              @click="toggleGuardrail(gr.id)"
            >
              {{ t(gr.labelKey) }}
            </button>
          </div>
          <div class="grid grid-cols-2 gap-2">
            <label class="block">
              <span class="text-[10.5px] text-[var(--hmi-text-soft)]">{{ t('maxCycleLabel') }}</span>
              <input
                type="number"
                step="0.5"
                min="2"
                class="hmi-input font-mono-num mt-0.5"
                placeholder="28.0"
                :value="maxCycleTimeS ?? ''"
                @input="updateMaxCycle(($event.target as HTMLInputElement).value)"
              />
            </label>
            <label class="block">
              <span class="text-[10.5px] text-[var(--hmi-text-soft)]">{{ t('targetYieldLabel') }}</span>
              <input
                type="number"
                step="0.5"
                min="50"
                max="100"
                class="hmi-input font-mono-num mt-0.5"
                placeholder="98.5"
                :value="targetYieldPercent ?? ''"
                @input="updateTargetYield(($event.target as HTMLInputElement).value)"
              />
            </label>
          </div>
          <label class="block">
            <span class="text-[10.5px] text-[var(--hmi-text-soft)]">{{ t('optStrategyLabel') }}</span>
            <select
              class="hmi-input font-mono-num mt-0.5"
              :value="optStrategy || 'auto'"
              @change="emit('update:optStrategy', ($event.target as HTMLSelectElement).value as OptStrategy)"
            >
              <option value="auto">auto (Recommended: Fuzzy + Guards + TSK Fallback)</option>
              <option value="fuzzy">fuzzy (Rule.dat + Physics Guards only)</option>
              <option value="tsk">tsk</option>
              <option value="hybrid">hybrid</option>
            </select>
          </label>
        </div>
      </div>

      <div
        v-if="optimizationObjective !== 'defect_elimination' && selectedDefects.length === 0"
        class="rounded-md border border-cyan-500/35 bg-cyan-500/10 p-2 text-[11px] text-cyan-700 dark:text-cyan-300"
      >
        {{ t('proactiveNoDefectHint') }}
      </div>
    </div>

    <div>
      <div class="flex items-center justify-between">
        <h3 class="text-xs font-semibold uppercase tracking-wider text-[var(--hmi-text-muted)]">
          {{ t('defectSection') }}
        </h3>
        <span class="text-[11px] font-mono-num text-[var(--hmi-text-soft)]">{{ DEFECT_DEFINITIONS.length }} Codes</span>
      </div>
      <p class="text-[11.5px] text-[var(--hmi-text-soft)] mt-0.5 mb-0">
        {{ t('defectSub') }}
      </p>
    </div>

    <!-- Category Pills -->
    <div class="flex flex-wrap gap-1">
      <button
        type="button"
        class="px-2 py-1 rounded text-[11px] font-medium transition-colors cursor-pointer"
        :class="
          activeCat === 'hot'
            ? 'bg-cyan-500/15 text-cyan-600 dark:text-cyan-300 border border-cyan-500/35'
            : 'bg-[var(--hmi-surface-2)] text-[var(--hmi-text-muted)] border border-[var(--hmi-border)] hover:text-[var(--hmi-text)]'
        "
        @click="activeCat = 'hot'"
      >
        {{ t('defectCommon') }}
      </button>
      <button
        v-for="cat in DEFECT_CATEGORIES"
        :key="cat.id"
        type="button"
        class="px-2 py-1 rounded text-[11px] font-medium transition-colors cursor-pointer"
        :class="
          activeCat === cat.id
            ? 'bg-cyan-500/15 text-cyan-600 dark:text-cyan-300 border border-cyan-500/35'
            : 'bg-[var(--hmi-surface-2)] text-[var(--hmi-text-muted)] border border-[var(--hmi-border)] hover:text-[var(--hmi-text)]'
        "
        @click="activeCat = cat.id"
      >
        {{ cat.labels[locale] || cat.labels.en }}
      </button>
    </div>

    <!-- Defect Chips Grid -->
    <div class="grid grid-cols-2 gap-1.5">
      <button
        v-for="def in filteredDefects"
        :key="def.code"
        type="button"
        class="text-left px-2.5 py-2 rounded-lg border transition-all cursor-pointer"
        :class="
          isSelected(def.code)
            ? 'bg-amber-500/15 border-amber-500/50 text-[var(--hmi-text)] shadow-sm'
            : 'bg-[var(--hmi-surface-2)] border-[var(--hmi-border)] text-[var(--hmi-text-muted)] hover:border-[var(--hmi-border-strong)] hover:text-[var(--hmi-text)]'
        "
        @click="toggleDefect(def.code)"
      >
        <div class="flex items-center justify-between gap-1">
          <span class="text-xs font-semibold truncate">{{ def.labels[locale] || def.labels.en }}</span>
          <span class="w-1.5 h-1.5 rounded-full shrink-0" :class="isSelected(def.code) ? 'bg-amber-400' : 'bg-slate-500/30'"></span>
        </div>
        <div class="text-[10px] font-mono-num text-[var(--hmi-text-soft)] truncate mt-0.5">
          {{ def.code }}
        </div>
      </button>
    </div>

    <!-- Active Selected Defects + Severity Controls -->
    <div v-if="selectedDefects.length" class="space-y-2 pt-2 border-t border-[var(--hmi-border)]">
      <div
        v-for="sel in selectedDefects"
        :key="sel.desc"
        class="p-2.5 rounded-lg bg-[var(--hmi-surface-2)] border border-amber-500/30"
      >
        <div class="flex items-center justify-between gap-2 mb-1.5">
          <div class="flex items-center gap-1.5 min-w-0">
            <span class="text-xs font-semibold text-[var(--hmi-text)] truncate">
              {{ getDefectLabel(sel.desc, locale) }}
            </span>
            <span class="text-[10px] font-mono-num text-[var(--hmi-text-soft)]">{{ sel.desc }}</span>
          </div>
          <button
            type="button"
            class="p-0.5 rounded text-[var(--hmi-text-soft)] hover:text-rose-400 cursor-pointer"
            @click="removeDefect(sel.desc)"
          >
            <X class="w-3.5 h-3.5" />
          </button>
        </div>
        <div class="grid grid-cols-4 gap-1">
          <button
            v-for="lv in levels"
            :key="lv.id"
            type="button"
            class="py-1 rounded border text-[11px] font-medium transition-colors cursor-pointer"
            :class="
              sel.level === lv.id
                ? lv.cls
                : 'border-[var(--hmi-border)] bg-transparent text-[var(--hmi-text-soft)] hover:text-[var(--hmi-text)]'
            "
            @click="setLevel(sel.desc, lv.id)"
          >
            {{ t(lv.labelKey) }}
          </button>
        </div>

        <!-- Defect Position Selector (未指定 / 近浇口 / 制品主体 / 远浇口) -->
        <div class="mt-2 pt-1.5 border-t border-[var(--hmi-border)]/70 space-y-1">
          <div class="flex items-center justify-between">
            <span class="inline-flex items-center gap-1 text-[10.5px] font-medium text-[var(--hmi-text-muted)]">
              <MapPin class="w-3 h-3 text-cyan-500" />
              {{ t('defectPosLabel') }}
            </span>
          </div>
          <div class="grid grid-cols-4 gap-1">
            <button
              v-for="pos in positions"
              :key="pos.id"
              type="button"
              class="py-1 px-1 rounded border text-[10.5px] font-medium transition-colors cursor-pointer truncate"
              :class="
                (sel.position || 'unspecified') === pos.id
                  ? 'bg-cyan-500/15 border-cyan-500/45 text-cyan-600 dark:text-cyan-300 font-semibold'
                  : 'border-[var(--hmi-border)] bg-transparent text-[var(--hmi-text-soft)] hover:text-[var(--hmi-text)]'
              "
              @click="setPosition(sel.desc, pos.id)"
            >
              {{ t(pos.labelKey) }}
            </button>
          </div>
        </div>

        <!-- Context-Aware Physical / Formulation Mechanism Selector -->
        <div
          v-if="getSymptomOptionsForDefect(sel.desc).length > 0"
          class="mt-1.5 pt-1.5 border-t border-[var(--hmi-border)]/70 space-y-1"
        >
          <div class="flex items-center justify-between gap-2">
            <span class="text-[10.5px] font-medium text-cyan-600 dark:text-cyan-400">
              {{ t('defectSymptomLabel') }}
            </span>
            <span
              v-if="getSymptomOption(sel.symptom)"
              class="px-1.5 py-0.2 rounded border font-mono-num text-[9.5px] font-bold uppercase"
              :class="symptomBadgeCls(getSymptomOption(sel.symptom)!.direction)"
            >
              {{ symptomBadgeText(getSymptomOption(sel.symptom)!.direction) }}
            </span>
          </div>
          <select
            class="hmi-input text-[11px] py-1"
            :value="sel.symptom || ''"
            @change="setSymptom(sel.desc, ($event.target as HTMLSelectElement).value)"
          >
            <option value="">{{ t('defectSymptomAuto') }}</option>
            <option
              v-for="opt in getSymptomOptionsForDefect(sel.desc)"
              :key="opt.id"
              :value="opt.id"
            >
              {{ opt.labels[locale] || opt.labels.en }}
            </option>
          </select>
          <p class="m-0 text-[10px] leading-snug text-[var(--hmi-text-soft)]">
            {{
              getSymptomOption(sel.symptom)
                ? getSymptomOption(sel.symptom)!.hints[locale] || getSymptomOption(sel.symptom)!.hints.en
                : t('defectSymptomHint')
            }}
          </p>
        </div>

        <!-- Optional Prior-Shot Feedback -->
        <div class="mt-1.5 flex items-center justify-between gap-1.5">
          <span class="text-[10px] text-[var(--hmi-text-soft)] shrink-0">{{ t('defectFeedbackLabel') }}</span>
          <div class="grid grid-cols-4 gap-1 flex-1 max-w-[210px]">
            <button
              v-for="fb in feedbackOptions"
              :key="fb.id || 'none'"
              type="button"
              class="py-0.5 px-1 rounded border text-[10px] transition-colors cursor-pointer truncate"
              :class="
                (sel.feedback || '') === fb.id
                  ? fb.cls
                  : 'border-[var(--hmi-border)] bg-transparent text-[var(--hmi-text-soft)] hover:text-[var(--hmi-text)]'
              "
              @click="setFeedback(sel.desc, fb.id)"
            >
              {{ t(fb.labelKey) }}
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Collapsible Actual Machine Readings (6 Optional Measurements) -->
    <div class="pt-2 border-t border-[var(--hmi-border)]">
      <button
        type="button"
        class="flex items-center justify-between w-full text-left text-[11.5px] font-medium text-[var(--hmi-text-muted)] hover:text-[var(--hmi-text)] cursor-pointer"
        @click="showMeasurements = !showMeasurements"
      >
        <span class="inline-flex items-center gap-1.5">
          <Gauge class="w-3.5 h-3.5 text-cyan-500" />
          {{ t('measurementsToggle') }}
        </span>
        <component :is="showMeasurements ? ChevronDown : ChevronRight" class="w-3.5 h-3.5" />
      </button>

      <div v-if="showMeasurements" class="grid grid-cols-2 gap-2 mt-2.5">
        <label class="block">
          <span class="text-[10.5px] text-[var(--hmi-text-soft)]">{{ t('mActualMoldTemp') }}</span>
          <input
            type="number"
            step="0.5"
            class="hmi-input font-mono-num mt-0.5"
            placeholder="60"
            :value="measurements.actual_mould_temp ?? ''"
            @input="updateMeasure('actual_mould_temp', ($event.target as HTMLInputElement).value)"
          />
        </label>
        <label class="block">
          <span class="text-[10.5px] text-[var(--hmi-text-soft)]">
            {{ t('mPeakPressure') }} ({{ pressureUnit }})
          </span>
          <input
            type="number"
            step="1"
            class="hmi-input font-mono-num mt-0.5"
            placeholder="95"
            :value="measurements.actual_injection_peak_pressure ?? ''"
            @input="updateMeasure('actual_injection_peak_pressure', ($event.target as HTMLInputElement).value)"
          />
        </label>
        <label class="block">
          <span class="text-[10.5px] text-[var(--hmi-text-soft)]">{{ t('mFastSpeed') }}</span>
          <input
            type="number"
            step="1"
            class="hmi-input font-mono-num mt-0.5"
            placeholder="56"
            :value="measurements.actual_fast_injection_speed ?? ''"
            @input="updateMeasure('actual_fast_injection_speed', ($event.target as HTMLInputElement).value)"
          />
        </label>
        <label class="block">
          <span class="text-[10.5px] text-[var(--hmi-text-soft)]">{{ t('mCushion') }}</span>
          <input
            type="number"
            step="0.5"
            class="hmi-input font-mono-num mt-0.5"
            placeholder="12"
            :value="measurements.min_buffer_position ?? ''"
            @input="updateMeasure('min_buffer_position', ($event.target as HTMLInputElement).value)"
          />
        </label>
        <label class="block">
          <span class="text-[10.5px] text-[var(--hmi-text-soft)]">{{ t('mVpPos') }}</span>
          <input
            type="number"
            step="0.5"
            class="hmi-input font-mono-num mt-0.5"
            placeholder="15"
            :value="measurements.actual_vp_position ?? ''"
            @input="updateMeasure('actual_vp_position', ($event.target as HTMLInputElement).value)"
          />
        </label>
        <label class="block">
          <span class="text-[10.5px] text-[var(--hmi-text-soft)]">{{ t('mPartWeight') }}</span>
          <input
            type="number"
            step="0.1"
            class="hmi-input font-mono-num mt-0.5"
            placeholder="24"
            :value="measurements.actual_product_weight ?? ''"
            @input="updateMeasure('actual_product_weight', ($event.target as HTMLInputElement).value)"
          />
        </label>
      </div>
    </div>

    <!-- Collapsible Colorant, Additives & Natural-Resin Control Isolation -->
    <div class="pt-2 border-t border-[var(--hmi-border)] space-y-2">
      <div
        v-if="localCompatAlert"
        class="rounded-md border p-2 text-[10.5px] leading-snug flex items-start gap-1.5"
        :class="
          localCompatAlert.level === 'danger'
            ? 'border-rose-500/45 bg-rose-500/10 text-rose-600 dark:text-rose-300'
            : 'border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-300'
        "
      >
        <AlertTriangle class="w-3.5 h-3.5 shrink-0 mt-0.5" />
        <span>{{ localCompatAlert.messages[locale] || localCompatAlert.messages.en }}</span>
      </div>

      <button
        type="button"
        class="flex items-center justify-between w-full text-left text-[11.5px] font-medium text-[var(--hmi-text-muted)] hover:text-[var(--hmi-text)] cursor-pointer"
        @click="showIsolation = !showIsolation"
      >
        <span class="inline-flex items-center gap-1.5">
          <FlaskConical class="w-3.5 h-3.5 text-purple-500" />
          <span>{{ t('isolationToggle') }}</span>
          <span
            v-if="isolationActiveCount > 0"
            class="px-1.5 py-0.2 rounded-full bg-purple-500/15 text-purple-500 dark:text-purple-300 font-mono-num text-[10px]"
          >
            {{ isolationActiveCount }}
          </span>
        </span>
        <component :is="showIsolation ? ChevronDown : ChevronRight" class="w-3.5 h-3.5" />
      </button>

      <div v-if="showIsolation" class="space-y-2.5 pt-1">
        <label class="block">
          <span class="text-[10.5px] text-[var(--hmi-text-soft)]">{{ t('colorantTypeLabel') }}</span>
          <select
            class="hmi-input text-[11px] mt-0.5"
            :value="isolation.colorant_type ?? activePolymer?.colorant_type ?? ''"
            @change="updateColorant(($event.target as HTMLSelectElement).value)"
          >
            <option v-for="ct in colorantOptions" :key="ct.id || 'auto'" :value="ct.id">
              {{ t(ct.labelKey) }}
            </option>
          </select>
        </label>

        <div>
          <span class="block text-[10.5px] text-[var(--hmi-text-soft)] mb-1">{{ t('additivesLabel') }}</span>
          <div class="flex flex-wrap gap-1">
            <button
              v-for="ad in additiveOptions"
              :key="ad.id"
              type="button"
              class="px-2 py-0.5 rounded border text-[10.5px] font-medium transition-colors cursor-pointer"
              :class="
                effectiveAdditives.includes(ad.id)
                  ? 'bg-purple-500/15 border-purple-500/45 text-purple-600 dark:text-purple-300'
                  : 'bg-[var(--hmi-surface-2)] border-[var(--hmi-border)] text-[var(--hmi-text-soft)] hover:text-[var(--hmi-text)]'
              "
              @click="toggleAdditive(ad.id)"
            >
              {{ t(ad.labelKey) }}
            </button>
          </div>
        </div>

        <div>
          <span class="block text-[10.5px] text-[var(--hmi-text-soft)] mb-1">{{ t('airShotLabel') }}</span>
          <div class="flex flex-wrap gap-1">
            <button
              v-for="air in airShotOptions"
              :key="air.id"
              type="button"
              class="px-2 py-0.5 rounded border text-[10.5px] transition-colors cursor-pointer"
              :class="
                (isolation.air_shot_observation || 'not_checked') === air.id
                  ? air.id === 'clean'
                    ? 'bg-emerald-500/15 border-emerald-500/45 text-emerald-600 dark:text-emerald-300 font-semibold'
                    : air.id === 'not_checked'
                      ? 'bg-slate-500/15 border-slate-400/40 text-[var(--hmi-text)]'
                      : 'bg-rose-500/15 border-rose-500/45 text-rose-600 dark:text-rose-300 font-semibold'
                  : 'bg-[var(--hmi-surface-2)] border-[var(--hmi-border)] text-[var(--hmi-text-soft)] hover:text-[var(--hmi-text)]'
              "
              @click="setAirShot(air.id)"
            >
              {{ t(air.labelKey) }}
            </button>
          </div>
        </div>

        <div>
          <span class="block text-[10.5px] font-medium text-purple-600 dark:text-purple-300 mb-1">
            {{ t('naturalControlLabel') }}
          </span>
          <div class="grid grid-cols-1 gap-1">
            <button
              v-for="nc in naturalControlOptions"
              :key="nc.id"
              type="button"
              class="py-1 px-2 rounded border text-[10.5px] text-left transition-colors cursor-pointer"
              :class="
                (isolation.natural_resin_control_result || 'not_tested') === nc.id
                  ? nc.activeCls
                  : 'bg-[var(--hmi-surface-2)] border-[var(--hmi-border)] text-[var(--hmi-text-soft)] hover:text-[var(--hmi-text)]'
              "
              @click="setNaturalControl(nc.id)"
            >
              {{ t(nc.labelKey) }}
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Primary Optimize CTA -->
    <div class="pt-1">
      <button
        type="button"
        :disabled="loading || !canRunOptimize"
        class="w-full py-2.5 px-4 rounded-lg font-semibold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed text-slate-950 shadow-sm"
        :class="
          optimizationObjective !== 'defect_elimination' && selectedDefects.length === 0
            ? 'bg-emerald-500 hover:bg-emerald-400'
            : 'bg-amber-500 hover:bg-amber-400'
        "
        @click="emit('runOptimize')"
      >
        <Sparkles class="w-4 h-4" />
        {{
          loading
            ? t('runningCalc')
            : !canRunOptimize
              ? t('selectDefectFirst')
              : optimizationObjective !== 'defect_elimination'
                ? t('runObjectiveOptimize')
                : t('runOptimize')
        }}
      </button>
      <p class="text-[10.5px] text-center text-[var(--hmi-text-soft)] mt-1.5 mb-0">
        {{ t('runOptimizeHint') }}
      </p>
    </div>
  </div>
</template>
