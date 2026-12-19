function ProjectsIllustration() {
  return (
    <svg
      className="projects-illustration"
      viewBox="0 0 1200 360"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="projects-icon-blue" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#79e3ff" />
          <stop offset=".52" stopColor="#38a7ff" />
          <stop offset="1" stopColor="#5968ee" />
        </linearGradient>
        <linearGradient id="projects-rocket-shell" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#f4fcff" />
          <stop offset=".62" stopColor="#b6e2ff" />
          <stop offset="1" stopColor="#79aaff" />
        </linearGradient>
        <linearGradient id="projects-flame-fill" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#fff5a8" />
          <stop offset=".52" stopColor="#ffba58" />
          <stop offset="1" stopColor="#ff8f78" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="projects-art-glow">
          <stop stopColor="#8de3ff" stopOpacity=".4" />
          <stop offset="1" stopColor="#9ccaff" stopOpacity="0" />
        </radialGradient>
        <filter id="projects-art-shadow" x="-35%" y="-35%" width="170%" height="180%">
          <feDropShadow dx="0" dy="7" stdDeviation="7" floodColor="#367bbb" floodOpacity=".2" />
        </filter>
      </defs>

      <ellipse cx="225" cy="215" rx="230" ry="155" fill="url(#projects-art-glow)" />
      <ellipse cx="980" cy="205" rx="240" ry="160" fill="url(#projects-art-glow)" />
      <g className="projects-art-left" transform="translate(30 18) scale(.9)">
      <path
        className="projects-rocket-path"
        d="M145 274c-24-67 3-112 69-119 52-5 80 20 106 47"
        fill="none"
        stroke="#a5cbef"
        strokeDasharray="5 8"
        strokeLinecap="round"
        strokeWidth="2"
      />

      <g className="projects-code-icon" filter="url(#projects-art-shadow)" transform="rotate(-9 138 123)">
        <rect x="98" y="95" width="79" height="59" rx="13" fill="url(#projects-icon-blue)" />
        <path d="m128 111-12 13 12 13m19-26 12 13-12 13m-4-31-9 37" fill="none" stroke="#fff" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" />
      </g>

      <g className="projects-github-icon" filter="url(#projects-art-shadow)" transform="rotate(-4 280 88)">
        <rect x="246" y="52" width="70" height="70" rx="17" fill="#fff" />
        <path d="M281 65a22 22 0 0 0-7 43v-8c-5 1-7-2-7-2-1-2-2-2-2-2-2-1 0-1 0-1 2 0 3 2 3 2 2 3 5 2 6 1 0-2 1-3 2-4-6-1-10-4-10-10 0-2 1-4 2-6 0 0-1-2 0-5 0 0 2-1 7 3a21 21 0 0 1 12 0c4-3 7-3 7-3 1 3 0 5 0 5 1 2 2 4 2 6 0 6-4 9-10 10 1 1 2 3 2 5v9a22 22 0 0 0-7-43Z" fill="#163567" />
      </g>

      <g className="projects-gear projects-gear-left" transform="translate(145 239)" filter="url(#projects-art-shadow)">
        <path d="m-8-38 16 0 3 12 9 4 10-7 11 11-7 10 4 9 12 3 0 16-12 3-4 9 7 10-11 11-10-7-9 4-3 12h-16l-3-12-9-4-10 7-11-11 7-10-4-9-12-3v-16l12-3 4-9-7-10 11-11 10 7 9-4Z" fill="url(#projects-icon-blue)" />
        <circle r="15" fill="#d9f6ff" stroke="#6b9ff0" strokeWidth="3" />
      </g>

      <g className="projects-rocket-motion" filter="url(#projects-art-shadow)">
        <g transform="rotate(-17 278 174)">
          <path className="projects-flame-glow" d="M262 199q16 13 32 0 14 34 0 64-16 20-32 0-14-29 0-64Z" fill="#ffb24c" opacity=".58" />
          <path className="projects-flame" d="M268 197q10 10 20 0 10 27 0 47-10 14-20 0-10-22 0-47Z" fill="url(#projects-flame-fill)" />
          <path d="M278 74c-31 31-42 73-36 125l36 30 36-30c6-52-5-94-36-125Z" fill="url(#projects-rocket-shell)" stroke="#4b8ce4" strokeWidth="3" />
          <path d="m242 161-23 27q-4 5 2 8l26 7m67-42 23 27q4 5-2 8l-26 7" fill="#388fed" stroke="#4b8ce4" strokeWidth="3" />
          <path d="M253 171h50v34l-25 21-25-21Z" fill="#4a8fe6" />
          <circle cx="278" cy="133" r="18" fill="#195db0" />
          <circle cx="278" cy="133" r="12" fill="#78e6ff" stroke="#d7faff" strokeWidth="3" />
          <path d="m261 95 11-12m24 12-11-12" stroke="#fff" strokeLinecap="round" strokeWidth="4" opacity=".8" />
        </g>
      </g>

      <g className="projects-clouds" fill="#dcecff" opacity=".8">
        <path d="M235 294c0-15 12-27 27-27 7-17 31-20 42-5 17-2 28 17 20 32Z" />
        <path d="M312 310c0-12 10-22 22-22 6-14 25-16 34-4 14-2 23 14 16 26Z" />
      </g>

      <g className="projects-plant projects-plant-left">
        <path d="M365 305v-47" fill="none" stroke="#5b9d8d" strokeLinecap="round" strokeWidth="4" />
        <g className="projects-leaf projects-leaf-left">
          <path d="M364 282c-26-2-39-18-36-42 22 2 37 16 36 42Z" fill="#59c6bc" />
          <path d="m361 278-25-29" fill="none" stroke="#a4ebdc" strokeWidth="2" />
        </g>
        <g className="projects-leaf projects-leaf-right">
          <path d="M366 270c6-23 23-34 45-29-4 21-19 34-45 29Z" fill="#41adb1" />
          <path d="m372 267 28-20" fill="none" stroke="#a4ebdc" strokeWidth="2" />
        </g>
        <g className="projects-leaf projects-leaf-top">
          <path d="M364 266c-15-18-14-36 2-51 15 16 15 35-2 51Z" fill="#72d3c7" />
          <path d="m365 262 1-39" fill="none" stroke="#baf0e5" strokeWidth="2" />
        </g>
      </g>
      </g>

      <g className="projects-art-right" transform="translate(96 18) scale(.9)">
      <g className="projects-folder-icon" filter="url(#projects-art-shadow)" transform="rotate(10 942 92)">
        <rect x="901" y="57" width="83" height="63" rx="13" fill="url(#projects-icon-blue)" />
        <path d="M919 76h20l8 7h27v27h-55Z" fill="#f3fbff" />
      </g>

      <g className="projects-network" fill="none" stroke="#5aa8e8" strokeWidth="2">
        <path d="m1035 154 35-20 33 19-4 38-34 17-33-20Z" />
        <path d="m1035 154 30 34 35-35m-65 19 64 19m-29-57v75" opacity=".6" />
        <g fill="#4c9eed" stroke="#fff" strokeWidth="2">
          <circle cx="1035" cy="154" r="7" /><circle cx="1070" cy="134" r="7" />
          <circle cx="1103" cy="153" r="7" /><circle cx="1099" cy="191" r="7" />
          <circle cx="1065" cy="208" r="7" /><circle cx="1032" cy="188" r="7" />
          <circle cx="1065" cy="172" r="7" />
        </g>
      </g>

      <g className="projects-gear projects-gear-right" transform="translate(830 191) scale(.8)" filter="url(#projects-art-shadow)">
        <path d="m-8-38 16 0 3 12 9 4 10-7 11 11-7 10 4 9 12 3 0 16-12 3-4 9 7 10-11 11-10-7-9 4-3 12h-16l-3-12-9-4-10 7-11-11 7-10-4-9-12-3v-16l12-3 4-9-7-10 11-11 10 7 9-4Z" fill="url(#projects-icon-blue)" />
        <circle r="15" fill="#e1f8ff" stroke="#6b9ff0" strokeWidth="3" />
      </g>

      <g className="projects-database" filter="url(#projects-art-shadow)">
        <ellipse cx="915" cy="270" rx="25" ry="10" fill="#a5eaff" />
        <path d="M890 270v44c0 6 11 11 25 11s25-5 25-11v-44" fill="url(#projects-icon-blue)" />
        <ellipse cx="915" cy="270" rx="25" ry="10" fill="#e1fbff" stroke="#5ba3ed" strokeWidth="3" />
        <path d="M890 286c0 6 11 10 25 10s25-4 25-10m-50 14c0 6 11 10 25 10s25-4 25-10" fill="none" stroke="#b7f1ff" strokeWidth="3" />
      </g>

      <g className="projects-plant projects-plant-right">
        <path d="M1050 318v-49" fill="none" stroke="#5b9d8d" strokeLinecap="round" strokeWidth="4" />
        <g className="projects-leaf projects-leaf-left">
          <path d="M1049 292c-24-2-36-17-33-39 21 2 34 15 33 39Z" fill="#59c6bc" />
          <path d="m1046 289-23-27" fill="none" stroke="#a4ebdc" strokeWidth="2" />
        </g>
        <g className="projects-leaf projects-leaf-right">
          <path d="M1051 281c6-21 21-31 41-27-4 19-18 31-41 27Z" fill="#41adb1" />
          <path d="m1056 278 26-18" fill="none" stroke="#a4ebdc" strokeWidth="2" />
        </g>
        <g className="projects-leaf projects-leaf-top">
          <path d="M1049 277c-14-16-13-33 2-47 13 15 14 32-2 47Z" fill="#72d3c7" />
          <path d="m1050 273 1-36" fill="none" stroke="#baf0e5" strokeWidth="2" />
        </g>
      </g>
      </g>

      <g className="projects-sparkles" fill="#64aef2">
        <path d="M77 205q10-2 12-12 2 10 12 12-10 2-12 12-2-10-12-12Z" />
        <path d="M233 50q8-1 9-9 1 8 9 9-8 1-9 9-1-8-9-9Z" />
        <path d="M737 69q7-1 8-8 1 7 8 8-7 1-8 8-1-7-8-8Z" />
        <path d="M1113 241q9-2 11-11 2 9 11 11-9 2-11 11-2-9-11-11Z" />
        <circle cx="201" cy="113" r="3" /><circle cx="382" cy="174" r="3" />
        <circle cx="758" cy="216" r="3" /><circle cx="1079" cy="97" r="3" />
        <circle cx="100" cy="282" r="2.5" /><circle cx="1143" cy="181" r="2.5" />
      </g>
    </svg>
  )
}

export default ProjectsIllustration
