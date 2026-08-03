export type AppStage = 'welcome' | 'booth' | 'strip'

export type FilterId =
  | 'original'
  | 'vintage'
  | 'noir'
  | 'candy'
  | 'mint'
  | 'sunny'

export interface FilterOption {
  id: FilterId
  label: string
  css: string
}

export const FILTERS: FilterOption[] = [
  { id: 'original', label: 'Clean', css: 'none' },
  { id: 'vintage', label: 'Vintage', css: 'sepia(0.45) contrast(1.1) brightness(1.05)' },
  { id: 'noir', label: 'Noir', css: 'grayscale(1) contrast(1.2) brightness(0.95)' },
  { id: 'candy', label: 'Candy', css: 'saturate(1.45) hue-rotate(-8deg) contrast(1.05)' },
  { id: 'mint', label: 'Mint', css: 'saturate(1.1) hue-rotate(25deg) brightness(1.05)' },
  { id: 'sunny', label: 'Sunny', css: 'sepia(0.2) saturate(1.35) brightness(1.08) contrast(1.05)' },
]

export const SHOTS_PER_STRIP = 4
export const COUNTDOWN_FROM = 3
