import { useTranslation } from 'react-i18next'

const group = (category) => (category === 'software' ? 'soft' : 'visual')

export const useProjectLabels = () => {
  const { t } = useTranslation()
  return {
    tech: (category, key) => t(`projects.tech_${group(category)}.${key}`, { defaultValue: key }),
    kind: (category, key) => t(`projects.types_${group(category)}.${key}`, { defaultValue: key }),
    origin: (key) => t(`projects.types.${key}`, { defaultValue: key }),
  }
}