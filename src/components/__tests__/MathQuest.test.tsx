import { render, screen, fireEvent } from '@testing-library/react'
import { act } from 'react'
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { MathQuest } from '../MathQuest'

describe('MathQuest', () => {
  const getChipValue = (label: string) => {
    const chip = screen.getByText(label).parentElement as HTMLElement
    return chip.querySelector('.status-value')?.textContent ?? ''
  }

  beforeEach(() => {
    window.localStorage.clear()
    vi.spyOn(Math, 'random').mockReturnValue(0)
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('counts tapped objects for hands-on number practice', () => {
    render(<MathQuest />)

    fireEvent.click(screen.getByLabelText('stars 1'))
    fireEvent.click(screen.getByLabelText('stars 2'))

    expect(screen.getByText('Tap Count: 2')).toBeInTheDocument()
  })

  it('awards a math star when the correct answer is chosen', () => {
    vi.useFakeTimers()
    try {
      render(<MathQuest />)

      fireEvent.click(screen.getByRole('button', { name: '6' }))

      expect(screen.getByText('Number star unlocked!')).toBeInTheDocument()
      expect(getChipValue('Math Stars')).toBe('1')
      expect(getChipValue('Streak')).toBe('1')
    } finally {
      vi.useRealTimers()
    }
  })

  it('keeps a wrong answer on the same problem and allows a guided retry', () => {
    vi.useFakeTimers()
    try {
      render(<MathQuest />)

      fireEvent.click(screen.getByRole('button', { name: '5' }))

      expect(screen.getByRole('status')).toHaveTextContent(/Almost|Try another|Look at/)
      expect(getChipValue('Math Stars')).toBe('0')
      expect(getChipValue('Streak')).toBe('0')

      act(() => {
        vi.advanceTimersByTime(900)
      })

      expect(screen.getByText('Star Count')).toBeInTheDocument()
      expect(screen.getByRole('button', { name: '6' })).toBeEnabled()
      expect(screen.getByRole('button', { name: '6' })).not.toHaveClass('correct')
      fireEvent.click(screen.getByRole('button', { name: '6' }))
      expect(getChipValue('Math Stars')).toBe('1')
    } finally {
      vi.useRealTimers()
    }
  })

  it('moves to the next problem after an answer and resets the tap counter', () => {
    vi.useFakeTimers()
    try {
      render(<MathQuest />)

      fireEvent.click(screen.getByLabelText('stars 1'))
      fireEvent.click(screen.getByRole('button', { name: '6' }))

      expect(screen.queryByRole('button', { name: /Next Problem/i })).not.toBeInTheDocument()

      act(() => {
        vi.advanceTimersByTime(900)
      })

      expect(screen.getByText('Snack Basket')).toBeInTheDocument()
      expect(screen.getByText('Tap Count: 0')).toBeInTheDocument()
      expect(getChipValue('Challenge')).toBe('2 / 50')
    } finally {
      vi.useRealTimers()
    }
  })

  it('restores saved math scores from local storage', () => {
    window.localStorage.setItem('kid-game:math-score', JSON.stringify({ stars: 7, streak: 3, answers: 12 }))

    render(<MathQuest />)

    expect(getChipValue('Math Stars')).toBe('7')
    expect(getChipValue('Streak')).toBe('3')
  })
})
