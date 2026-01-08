import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ExtendableList } from './ExtendableList'

describe('ExtendableList', () => {
  describe('Rendering', () => {
    it('should display add item box when items is empty', () => {
      const onChange = vi.fn()
      render(<ExtendableList items={[]} onChange={onChange} />)

      const input = screen.getByLabelText(/add item/i)
      expect(input).toBeInTheDocument()
      expect(input).toBeVisible()
    })

    it('should display a list with one item and item box when items has one item', () => {
      const onChange = vi.fn()
      render(<ExtendableList items={['First item']} onChange={onChange} />)

      expect(screen.getByText('First item')).toBeInTheDocument()
      const input = screen.getByLabelText(/add item/i)
      expect(input).toBeInTheDocument()
    })

    it('should display every item with an add item box when items has multiple items', () => {
      const onChange = vi.fn()
      render(<ExtendableList items={['Item 1', 'Item 2', 'Item 3']} onChange={onChange} />)

      expect(screen.getByText('Item 1')).toBeInTheDocument()
      expect(screen.getByText('Item 2')).toBeInTheDocument()
      expect(screen.getByText('Item 3')).toBeInTheDocument()
      const input = screen.getByLabelText(/add item/i)
      expect(input).toBeInTheDocument()
    })
  })

  describe('Adding items', () => {
    it('should add item and clear field when pressing Enter with valid text', async () => {
      const user = userEvent.setup()
      const onChange = vi.fn()
      render(<ExtendableList items={['Existing item']} onChange={onChange} />)

      const input = screen.getByLabelText(/add item/i)
      await user.type(input, 'New item')
      await user.keyboard('{Enter}')

      expect(onChange).toHaveBeenCalledWith(['Existing item', 'New item'])
      expect(input).toHaveValue('')
    })

    it('should add item and clear field on blur event with valid text', async () => {
      const user = userEvent.setup()
      const onChange = vi.fn()
      render(<ExtendableList items={['Existing item']} onChange={onChange} />)

      const input = screen.getByLabelText(/add item/i)
      await user.type(input, 'New item via blur')
      await user.tab()

      expect(onChange).toHaveBeenCalledWith(['Existing item', 'New item via blur'])
      expect(input).toHaveValue('')
    })

    it('should not add empty string to the list', async () => {
      const user = userEvent.setup()
      const onChange = vi.fn()
      render(<ExtendableList items={['Item 1']} onChange={onChange} />)

      const input = screen.getByLabelText(/add item/i)
      await user.click(input)
      await user.keyboard('{Enter}')

      expect(onChange).not.toHaveBeenCalled()
    })

    it('should not add whitespace-only string to the list', async () => {
      const user = userEvent.setup()
      const onChange = vi.fn()
      render(<ExtendableList items={['Item 1']} onChange={onChange} />)

      const input = screen.getByLabelText(/add item/i)
      await user.type(input, '   ')
      await user.keyboard('{Enter}')

      expect(onChange).not.toHaveBeenCalled()
      expect(input).toHaveValue('')
    })
  })

  describe('Deleting items', () => {
    it('should trigger onChange with updated list when deleting an item', async () => {
      const user = userEvent.setup()
      const onChange = vi.fn()
      render(<ExtendableList items={['Item 1', 'Item 2', 'Item 3']} onChange={onChange} />)

      const deleteButtons = screen.getAllByRole('button', { name: /delete/i })
      await user.click(deleteButtons[1]) // Delete 'Item 2'

      expect(onChange).toHaveBeenCalledWith(['Item 1', 'Item 3'])
    })

    it('should preserve order when deleting items', async () => {
      const user = userEvent.setup()
      const onChange = vi.fn()
      render(<ExtendableList items={['First', 'Second', 'Third', 'Fourth']} onChange={onChange} />)

      const deleteButtons = screen.getAllByRole('button', { name: /delete/i })
      await user.click(deleteButtons[0]) // Delete 'First'

      expect(onChange).toHaveBeenCalledWith(['Second', 'Third', 'Fourth'])
    })
  })

  describe('onChange callback behavior', () => {
    it('should trigger onChange when an item is added', async () => {
      const user = userEvent.setup()
      const onChange = vi.fn()
      render(<ExtendableList items={[]} onChange={onChange} />)

      const input = screen.getByLabelText(/add item/i)
      await user.type(input, 'New item')
      await user.keyboard('{Enter}')

      expect(onChange).toHaveBeenCalledTimes(1)
      expect(onChange).toHaveBeenCalledWith(['New item'])
    })

    it('should not trigger onChange while typing in the text field', async () => {
      const user = userEvent.setup()
      const onChange = vi.fn()
      render(<ExtendableList items={[]} onChange={onChange} />)

      const input = screen.getByLabelText(/add item/i)
      await user.type(input, 'Typing text')

      expect(onChange).not.toHaveBeenCalled()
    })
  })
})
