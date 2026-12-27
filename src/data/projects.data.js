import eventoraPoster from '../assets/eventora-poster.png'
import fraudDetectionPoster from '../assets/fraud-detection-poster.png'
import smartCalculatorPoster from '../assets/smart-calculator-poster.png'

const posterEntries = [
  {
    order: 0,
    poster: eventoraPoster,
    matches: ['eventora'],
  },
  {
    order: 1,
    poster: fraudDetectionPoster,
    matches: ['fraudguard', 'fraud detection', 'credit card fraud'],
  },
  {
    order: 2,
    poster: smartCalculatorPoster,
    matches: ['smart calculator', 'calculator'],
  },
]

function getPosterEntry(title) {
  const normalizedTitle = title.toLowerCase().replace(/[^a-z0-9 ]/g, ' ')
  return posterEntries.find(({ matches }) => matches.some((match) => normalizedTitle.includes(match)))
}

function firstValue(...values) {
  return values.find((value) => value !== undefined && value !== null && value !== '')
}

function safeExternalUrl(value) {
  if (typeof value !== 'string' || !value.trim()) return ''
  try {
    const url = new URL(value)
    return url.protocol === 'https:' || url.protocol === 'http:' ? url.href : ''
  } catch {
    return ''
  }
}

function asStringList(value) {
  if (Array.isArray(value)) {
    return value
      .map((item) => (typeof item === 'string' ? item : item?.name || item?.title || item?.description))
      .filter((item) => typeof item === 'string' && item.trim())
  }
  if (typeof value === 'string') return value.split(/[,;\n]/).map((item) => item.trim()).filter(Boolean)
  return []
}

function normalizeProject(record) {
  const title = firstValue(record.title, record.projectName, record.name)
  if (typeof title !== 'string' || !title.trim()) {
    throw new Error('The projects service returned a project without a title.')
  }

  const id = firstValue(record.id, record._id, record.projectId)
  if (id === undefined || id === null || String(id).trim() === '') {
    throw new Error(`The projects service returned "${title}" without an ID.`)
  }

  const repositories = record.repositories || record.github || {}
  const posterEntry = getPosterEntry(title)

  return {
    id: String(id),
    title: title.trim(),
    description: firstValue(record.description, record.fullDescription, record.longDescription, record.projectDescription) || '',
    duration: firstValue(record.duration, record.projectDuration) || '',
    technologies: asStringList(firstValue(
      record.technologies,
      record.technologiesUsed,
      record.techStack,
      record.technology,
      record.tech,
    )),
    features: asStringList(record.features),
    frontendGithubUrl: safeExternalUrl(firstValue(
      record.frontendGithubUrl,
      record.frontendGithub,
      record.frontendRepositoryUrl,
      record.frontendRepoUrl,
      record.frontendRepository,
      record.frontendRepo,
      repositories.frontend,
    )),
    backendGithubUrl: safeExternalUrl(firstValue(
      record.backendGithubUrl,
      record.backendGithub,
      record.backendRepositoryUrl,
      record.backendRepoUrl,
      record.backendRepository,
      record.backendRepo,
      repositories.backend,
    )),
    githubUrl: safeExternalUrl(firstValue(record.githubUrl, record.githubURL, record.repositoryUrl, record.github)),
    liveUrl: safeExternalUrl(firstValue(
      record.liveUrl,
      record.liveDemoUrl,
      record.liveDemo,
      record.demoUrl,
      record.deploymentUrl,
    )),
    poster: posterEntry?.poster || '',
    posterOrder: posterEntry?.order ?? Number.MAX_SAFE_INTEGER,
  }
}

export function getProjectsFromPayload(payload) {
  const records = Array.isArray(payload)
    ? payload
    : Array.isArray(payload?.projects)
      ? payload.projects
      : Array.isArray(payload?.data)
        ? payload.data
        : Array.isArray(payload?.data?.projects)
          ? payload.data.projects
          : null

  if (!records) throw new Error('The projects service returned an invalid response.')

  const normalizedProjects = records
    .map(normalizeProject)
    .filter((project) => project.poster)
    .sort((left, right) => left.posterOrder - right.posterOrder)

  return normalizedProjects.filter((project, index, collection) =>
    collection.findIndex((candidate) => candidate.posterOrder === project.posterOrder) === index,
  )
}
