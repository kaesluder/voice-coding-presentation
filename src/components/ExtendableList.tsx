import { Label, List, ListItem, TextInput } from 'flowbite-react'
import { useState } from 'react'
import { HiTrash } from 'react-icons/hi'

interface ExtendableListProps {
  items: string[]
  onChange: (items: string[]) => void
}

export function ExtendableList({ items, onChange }: ExtendableListProps) {
  const [inputValue, setInputValue] = useState('')

  const handleAddItem = () => {
    const trimmedValue = inputValue.trim()
    if (trimmedValue) {
      onChange([...items, trimmedValue])
    }
    setInputValue('')
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleAddItem()
    }
  }

  const handleBlur = () => {
    handleAddItem()
  }

  const handleDelete = (index: number) => {
    const newItems = items.filter((_, i) => i !== index)
    onChange(newItems)
  }

  return (
    <div>
      <List>
        {items.map((item, index) => (
          <ListItem key={index} className="flex items-center justify-between">
            <span>{item}</span>
            <button
              type="button"
              onClick={() => handleDelete(index)}
              aria-label="delete"
              className="text-red-600 hover:text-red-800"
            >
              <HiTrash />
            </button>
          </ListItem>
        ))}
        <ListItem>
          <div className="w-full">
            <Label htmlFor="add-item">Add item</Label>
            <TextInput
              id="add-item"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              onBlur={handleBlur}
            />
          </div>
        </ListItem>
      </List>
    </div>
  )
}
