export type Photo = { src: string; width: number; height: number }

const ratio = (photo: Photo) => photo.width / photo.height

/** How wide each row should feel, as a sum of width/height. 1.5 is one landscape photo on its own. */
const RHYTHM = [1.5, 3.6, 2.6, 1.5, 2.6, 3, 3.6, 2.6]

/**
 * Splits an album into full-width rows without cropping: photos in a row share
 * one height. Portraits never sit alone, because one would fill several screens.
 */
export function photoRows(photos: Photo[]): Photo[][] {
  const rows: Photo[][] = []
  let row: Photo[] = []
  let sum = 0
  for (const photo of photos) {
    row.push(photo)
    sum += ratio(photo)
    if (sum >= RHYTHM[rows.length % RHYTHM.length] * 0.85 && sum >= 1.25) {
      rows.push(row)
      row = []
      sum = 0
    }
  }
  if (row.length) {
    const last = rows[rows.length - 1]
    if (sum < 1.25 && last && last.length < 4) last.push(...row)
    else rows.push(row)
  }
  return rows
}
