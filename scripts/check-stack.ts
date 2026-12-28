// Run with: npm run check-stack  (tsx)
import { scores } from '../src/lib/scores'
const total = scores.reduce((a, s) => a + s.score, 0)
const max = scores.reduce((a, s) => a + s.max, 0)
console.log(`Certfolio score check: ${total}/${max}`)
