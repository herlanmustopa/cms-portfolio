const months = [
  ['jan', 'january', 'januari'], ['feb', 'february', 'februari'], ['mar', 'march', 'maret'],
  ['apr', 'april'], ['may', 'mei'], ['jun', 'june', 'juni'], ['jul', 'july', 'juli'],
  ['aug', 'august', 'agu', 'agt', 'agustus'], ['sep', 'sept', 'september'],
  ['oct', 'october', 'okt', 'oktober'], ['nov', 'november'], ['dec', 'december', 'des', 'desember'],
]

function parseMonth(value: string) {
  const normalized = value.trim().toLowerCase().replaceAll('.', '')
  const iso = normalized.match(/^(\d{4})-(0[1-9]|1[0-2])(?:-\d{2})?$/)
  if (iso) return `${iso[1]}-${iso[2]}`
  if (/^\d{4}$/.test(normalized)) return `${normalized}-01`
  const match = normalized.match(/^(?:\d{1,2}\s+)?([a-z]+)\s+(\d{4})$/)
  if (!match) return ''
  const month = months.findIndex(names => names.includes(match[1]))
  return month < 0 ? '' : `${match[2]}-${String(month + 1).padStart(2, '0')}`
}

export function parseCareerDates(range = '') {
  const parts = range.trim().split(/\s*[—–]\s*|\s+-\s+|(?<=\d{4})-(?=\d{4}$)/)
  return {
    startMonth: parseMonth(parts[0] ?? ''),
    endMonth: parseMonth(parts[1] ?? ''),
    isCurrent: /^(present|now|current|sekarang|saat ini)$/i.test(parts[1]?.trim() ?? ''),
  }
}

export function formatCareerDates(startMonth: string, endMonth: string, isCurrent: boolean) {
  const format = (value: string, locale: string) => {
    const [year, month] = value.split('-').map(Number)
    return new Intl.DateTimeFormat(locale, { month: 'short', year: 'numeric', timeZone: 'UTC' })
      .format(new Date(Date.UTC(year, month - 1, 1)))
  }
  return {
    dateEn: `${format(startMonth, 'en-US')} — ${isCurrent ? 'Present' : format(endMonth, 'en-US')}`,
    dateId: `${format(startMonth, 'id-ID')} — ${isCurrent ? 'Sekarang' : format(endMonth, 'id-ID')}`,
  }
}
