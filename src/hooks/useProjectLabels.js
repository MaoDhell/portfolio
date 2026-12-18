import { useTranslation } from 'react-i18next'

export const useProjectLabels = () => {
  const { t } = useTranslation()
  const pick = (a, b, key) =>
    t(`projects.${a}.${key}`, { defaultValue: t(`projects.${b}.${key}`, { defaultValue: key }) })

  return {
    tech: (_category, key) => pick('tech_soft', 'tech_visual', key),
    kind: (_category, key) => pick('types_soft', 'types_visual', key),
    origin: (key) => t(`projects.types.${key}`, { defaultValue: key }),
    area: (key) => t(`projects.areas.${key}`, { defaultValue: key }),
  }
}