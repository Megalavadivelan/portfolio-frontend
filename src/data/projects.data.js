/**
 * @typedef {'Web Development' | 'AI / ML' | 'Mobile Apps' | 'Open Source'} ProjectCategory
 */

/**
 * @typedef {Object} Project
 * @property {string} id - Stable identifier for the project.
 * @property {string} title - Project name.
 * @property {ProjectCategory} category - Category used by the page filters.
 * @property {string} description - Short project summary.
 * @property {string[]} techStack - Technologies used to build the project.
 * @property {string} githubUrl - Repository URL.
 * @property {string} liveUrl - Deployed project URL.
 * @property {boolean} featured - Whether to highlight the project.
 * @property {string} image - Project preview image URL or asset path.
 */

/** @type {Project[]} */
export const projects = []
