export const PROJECTS = [
  {
    title: "Geospatial Protest Risk Analysis System",
    description: "An interactive Web GIS platform analyzing protest risk patterns in Nairobi County using spatial statistics, GeoDjango, and React dashboards.",
    tech: ["GeoDjango", "React", "PostGIS", "Leaflet"],
    link: "https://github.com/GDENISS/Protest_Manager",
    linkLabel: "GitHub",
    year: "2024",
  },
  {
    title: "Echoes of Heritage",
    description: "A full-stack storytelling platform for African narratives with user authentication, media uploads, and dynamic story feeds.",
    tech: ["Node.js", "React", "Express", "MongoDB"],
    link: "https://github.com/GDENISS/Echoes-of-Heritage",
    linkLabel: "GitHub",
    year: "2024",
  },
  {
    title: "Global Data Tracker",
    description: "A Python-based project exploring COVID-19 global trends using data cleaning, exploratory analysis, and interactive visualizations.",
    tech: ["Pandas", "Matplotlib", "Plotly", "Jupyter"],
    link: "https://github.com/GDENISS/Global_data_tracker_project",
    linkLabel: "GitHub",
    year: "2024",
  },
  {
    title: "Machine Learning & Deep Learning Works",
    description: "Projects integrating GIS and deep learning — processing satellite imagery, AI tools with Gradio, model training and deployment.",
    tech: ["TensorFlow", "PyTorch", "Gradio"],
    link: "https://github.com/GDENISS/DeepWorks",
    linkLabel: "GitHub",
    year: "2023",
  },
  {
    title: "Geospatial Developers Club Website",
    description: "Scalable full-stack web application for the Geospatial Developers Club at Dedan Kimathi University.",
    tech: ["React", "Node.js", "Express", "MongoDB"],
    link: "https://github.com/GDENISS/THE-GTM-WEBSITE-PROJECT",
    linkLabel: "GitHub",
    year: "2023",
  },
  {
    title: "Satellite Image Segmentation",
    description: "Machine learning applied to divide satellite imagery into regions revealing land cover types for environmental monitoring.",
    tech: ["Python", "Jupyter"],
    link: "https://colab.research.google.com/drive/16pkRpBx5e7VjBnWe7k2uT34HrembZ6OI",
    linkLabel: "Colab",
    year: "2023",
  },
];

export const BLOG_POSTS = [
  {
    id: "mapping-nairobi",
    date: "March 12, 2026",
    category: "Field Notes",
    headline: "Mapping Nairobi's Urban Pulse",
    subtitle: "How geospatial data reveals the hidden rhythms of a growing metropolis",
    body: `Walking through Nairobi's streets, you notice patterns that satellites confirm from above — the way matatu routes carve arterial paths through neighborhoods, how informal markets cluster at transit nodes, the slow creep of concrete over what was once farmland.

Over the past year, I've been combining ground-truth observations with Sentinel-2 imagery to build a picture of Nairobi's urban expansion that neither source could provide alone. The satellite sees the macro. The walk sees the human. Together, they tell a more honest story.

The most surprising finding wasn't where the city is growing — that's visible to anyone who visits Ruiru or Athi River. It's where it's densifying. Neighborhoods that appear stable from above are actually undergoing radical internal transformation: single-family plots subdivided, vertical growth replacing horizontal, new social dynamics emerging in spaces designed for a different era.

This is what draws me to geospatial work. Not the technology itself, but its capacity to make the invisible visible — to give form to processes that unfold too slowly or too broadly for any single person to perceive.`,
    readTime: "4 min",
  },
  {
    id: "remote-sensing-agriculture",
    date: "February 5, 2026",
    category: "Technical",
    headline: "Remote Sensing for Smallholder Agriculture",
    subtitle: "Adapting earth observation tools for the farms that feed a continent",
    body: `Most remote sensing literature assumes large, geometrically regular fields — the kind you find in Iowa or the Beauce. But the farms that feed most of Africa look nothing like that. They're small, irregularly shaped, intercropped, and often without clear boundaries.

This creates a genuine technical challenge. Standard NDVI-based crop monitoring works beautifully at scale but struggles with the spatial and spectral complexity of a quarter-acre plot growing maize, beans, and pumpkin simultaneously.

I've been experimenting with approaches that acknowledge this reality rather than fighting it. Using higher-resolution Planet imagery combined with texture analysis and simple machine learning classifiers, it's possible to extract useful information from these complex landscapes — not perfect classification, but enough to answer practical questions. Is the crop stressed? Is planting happening on time? How does this season compare to the last?

The goal isn't to replicate what precision agriculture does in wealthy countries. It's to build something genuinely useful for the context we're actually in.`,
    readTime: "5 min",
  },
  {
    id: "geodjango-lessons",
    date: "January 18, 2026",
    category: "Development",
    headline: "What GeoDjango Taught Me About Building Spatial Apps",
    subtitle: "Lessons from shipping a protest risk analysis platform",
    body: `When I started building the protest risk analysis system, I chose GeoDjango because it seemed like the natural pairing — Django's maturity with PostGIS's spatial capabilities. What I didn't expect was how much the framework would shape my thinking about spatial data architecture.

The first lesson was humbling: spatial data is heavy. Not just in file size, but in computational cost. A naive approach to serving GeoJSON to a Leaflet frontend brought the application to its knees with just a few hundred polygons. I learned to simplify geometries server-side, use vector tiles for dense datasets, and be deliberate about what data actually needs to travel over the wire.

The second lesson was about projections. Working in Nairobi means dealing with coordinates that don't behave the way textbook examples suggest. Distance calculations that assume a flat earth introduce meaningful error at the equator. SRID matters, and it matters in ways that are easy to ignore until your analysis produces results that don't match reality.

The third lesson was the most important: the technology is never the point. The people who would use this system — researchers, journalists, civil society organizations — don't care about PostGIS or React. They care about understanding where risk concentrates and why. Every technical decision should serve that question.`,
    readTime: "6 min",
  },
];

export const SKILLS_DATA = [
  { area: "GIS & Spatial Analysis", tools: "ArcGIS Pro, QGIS, GeoServer, PostGIS" },
  { area: "Remote Sensing", tools: "Google Earth Engine, SNAP, Landsat, Sentinel" },
  { area: "Programming", tools: "Python, JavaScript, R" },
  { area: "Web Development", tools: "React, Node.js, GeoDjango, Express" },
  { area: "Databases", tools: "PostgreSQL/PostGIS, MongoDB" },
  { area: "Machine Learning", tools: "TensorFlow, PyTorch, scikit-learn" },
  { area: "Surveying", tools: "Civil 3D, Agisoft Metashape, GNSS/GPS" },
  { area: "Design", tools: "Figma, Photogrammetry, Cartography" },
];
