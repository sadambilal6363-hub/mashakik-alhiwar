
import type { MetadataRoute } from 'next'

const robots: MetadataRoute.Robots = {
  rules: {
    userAgent: '*',
    allow: '/',
  },
  sitemap: 'https://mashakeekalhuwar.com/sitemap.xml',
}

export default function getRobots() {
  return robots
}
