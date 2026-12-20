// A thin space between thousands reads the same in the three languages (a comma is a decimal sign in French).
const numbers = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 0 })
export const formatScore = (n: number) => numbers.format(Math.floor(n))
