// Every folder under books/ that has a book.js is a book on the shelf; `order` places it.
const found = import.meta.glob('../books/*/book.js', { eager: true, import: 'default' })
export const books = Object.values(found).sort((a, b) => (a.order ?? 99) - (b.order ?? 99))

// Consecutive lessons that share a group name form one block of a book's framework.
export function groupLessons(book) {
  const groups = []
  book.lessons.forEach((lesson, index) => {
    if (groups.at(-1)?.name !== lesson.group) {
      const review = book.reviews?.[lesson.group]
      groups.push({
        name: lesson.group, lessons: [], review,
        reviewPath: review && book.path + '/review/' + lesson.slug,
      })
    }
    groups.at(-1).lessons.push({ ...lesson, index, path: book.path + '/' + lesson.slug })
  })
  return groups
}

const seconds = time => time.split(':').reduce((total, part) => total * 60 + +part, 0)
export function totalLength(book) {
  if (book.lessons.some(lesson => !lesson.duration)) return ''
  const minutes = Math.floor(book.lessons.reduce((total, lesson) => total + seconds(lesson.duration), 0) / 60)
  return (minutes >= 60 ? Math.floor(minutes / 60) + ' 小时 ' : '') + minutes % 60 + ' 分'
}

// A book's own colours reach every rule that reads these variables.
export const palette = book => book && {
  '--accent': book.colors.accent, '--tint': book.colors.tint, '--deep': book.colors.deep,
}

const digits = '零一二三四五六七八九'
export function ordinal(n) {
  if (n <= 10) return n === 10 ? '十' : digits[n]
  if (n >= 100) return String(n)
  return (n < 20 ? '' : digits[Math.floor(n / 10)]) + '十' + (n % 10 ? digits[n % 10] : '')
}
