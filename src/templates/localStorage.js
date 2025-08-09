const STORAGE_KEY = "puzzle_solved_bits"
const LENGTH = 1021

// Check if running in the browser
function isBrowser() {
  return typeof window !== "undefined" && typeof localStorage !== "undefined"
}

// Initialize if not present
function ensureBitString() {
  if (!isBrowser()) return
  if (!localStorage.getItem(STORAGE_KEY)) {
    localStorage.setItem(STORAGE_KEY, "0".repeat(LENGTH))
  }
}

// Get the current bit string (guarantees length)
function getBitString() {
  if (!isBrowser()) return "0".repeat(LENGTH) // Fallback for SSR

  ensureBitString()
  const s = localStorage.getItem(STORAGE_KEY)
  if (!s || s.length !== LENGTH) {
    // reset if corrupted
    const fresh = "0".repeat(LENGTH)
    localStorage.setItem(STORAGE_KEY, fresh)
    return fresh
  }
  return s
}

// Persist a new bit string (should be length 1021)
function setBitString(newStr) {
  if (!isBrowser()) return
  if (typeof newStr !== "string" || newStr.length !== LENGTH) {
    throw new Error(`Bit string must be string of length ${LENGTH}`)
  }
  localStorage.setItem(STORAGE_KEY, newStr)
}

// Get bit at index i (0 or 1). Returns 0/1 number.
function getBit(i) {
  if (!isBrowser()) return 0 // Fallback for SSR

  if (i < 0) i = LENGTH - 1
  if (i >= LENGTH) i = 0
  const s = getBitString()
  return s.charAt(i) === "1" ? 1 : 0
}

// Toggle bit at index i. Returns the new bit value (0/1).
function toggleBit(i) {
  if (!isBrowser()) return 0 // Fallback for SSR

  if (i < 0) i = LENGTH - 1
  if (i >= LENGTH) i = 0
  const s = getBitString()
  const current = s.charAt(i)
  const toggled = current === "1" ? "0" : "1"
  const newStr = s.slice(0, i) + toggled + s.slice(i + 1)
  setBitString(newStr)
  return toggled === "1" ? 1 : 0
}

// Count the number of bits set to "1"
function getCount() {
  if (!isBrowser()) return 0 // Fallback for SSR

  const s = getBitString()
  let counter = 0
  for (let i = 1; i <= 1020; i++) {
    if (s.charAt(i) === "1") counter++
  }
  return counter
}

export {
  STORAGE_KEY,
  LENGTH,
  ensureBitString,
  getBitString,
  setBitString,
  getBit,
  toggleBit,
  getCount,
}
