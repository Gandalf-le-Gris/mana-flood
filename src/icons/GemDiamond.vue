<template>
  <svg
    viewBox="0 0 100 100"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <!-- Base silhouette to prevent subpixel gaps between facets -->
    <polygon
      class="facet-table"
      points="50,2 98,50 50,98 2,50"
    />

    <!-- Top-left facet (most illuminated) -->
    <polygon
      class="facet-top-left"
      points="50,2 50,27.5 27.5,50 2,50"
    />

    <!-- Top-right facet (side light / light shadow) -->
    <polygon
      class="facet-top-right"
      points="50,2 98,50 72.5,50 50,27.5"
    />

    <!-- Bottom-left facet (medium shadow) -->
    <polygon
      class="facet-bottom-left"
      points="2,50 27.5,50 50,72.5 50,98"
    />

    <!-- Bottom-right facet (least illuminated / deepest shadow) -->
    <polygon
      class="facet-bottom-right"
      points="98,50 50,98 50,72.5 72.5,50"
    />

    <!-- Center table (base color) -->
    <polygon
      class="facet-table"
      points="50,27.5 72.5,50 50,72.5 27.5,50"
    />

    <!-- Specular sparkles on inner vertices -->
    <path
      class="sparkle sparkle-strong"
      d="M50 21.5 L50.9 26.6 L56 27.5 L50.9 28.4 L50 33.5 L49.1 28.4 L44 27.5 L49.1 26.6 Z"
    />
    <path
      class="sparkle sparkle-medium"
      d="M27.5 45 L28.2 49.3 L32.5 50 L28.2 50.7 L27.5 55 L26.8 50.7 L22.5 50 L26.8 49.3 Z"
    />
    <path
      class="sparkle sparkle-soft"
      d="M72.5 46 L73.1 49.4 L76.5 50 L73.1 50.6 L72.5 54 L71.9 50.6 L68.5 50 L71.9 49.4 Z"
    />
  </svg>
</template>

<style scoped>
.facet-top-left {
  fill: color-mix(in oklch, currentColor 66%, white);
}

.facet-table {
  fill: currentColor;
}

.facet-top-right {
  fill: color-mix(in oklch, currentColor 82%, black);
}

.facet-bottom-left {
  fill: color-mix(in oklch, currentColor 65%, black);
}

.facet-bottom-right {
  fill: color-mix(in oklch, currentColor 40%, black);
}

.sparkle {
  fill: #ffffff;
}

.sparkle-strong {
  fill-opacity: 0.9;
}

.sparkle-medium {
  fill-opacity: 0.85;
}

.sparkle-soft {
  fill-opacity: 0.7;
}
</style>
