import { describe, expect, it } from 'vitest'
import { isEditableElement } from './dom.ts'

describe('isEditableElement', () => {
  it('returns true for editable form controls', () => {
    expect(isEditableElement(document.createElement('input'))).toBe(true)
    expect(isEditableElement(document.createElement('textarea'))).toBe(true)
    expect(isEditableElement(document.createElement('select'))).toBe(true)
  })

  it('returns true for contenteditable elements', () => {
    const div = document.createElement('div')
    Object.defineProperty(div, 'isContentEditable', {
      value: true,
      configurable: true,
    })

    expect(isEditableElement(div)).toBe(true)
  })

  it('returns false for non-editable targets', () => {
    expect(isEditableElement(document.createElement('button'))).toBe(false)
    expect(isEditableElement(null)).toBe(false)
    expect(isEditableElement(new EventTarget())).toBe(false)
  })
})
