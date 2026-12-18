export const KIND_AREA = {
  illustration: 'visualDev', concept: 'visualDev', characters: 'visualDev', environments: 'visualDev',
  assets2d: 'visualDev', assets3d: 'visualDev', '3dmodeling': 'visualDev',
  exploratory: 'visualDev', motiongraphics: 'visualDev',
  branding: 'visualDesign', graphics: 'visualDesign', packaging: 'visualDesign', uiux: 'visualDesign', hud: 'visualDesign',
  game: 'game', gamedesign: 'game', narrative: 'game', leveldesign: 'game', prototyping: 'game', techart: 'game',
}

export const areasOf = (p) =>
  p.areas ?? [...new Set((p.kinds || []).map((k) => KIND_AREA[k]).filter(Boolean))]