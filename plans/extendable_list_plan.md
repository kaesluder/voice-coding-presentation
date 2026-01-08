# Extendable List

## Description

This component displays an extendable list for users. Users will be able to display a list of values. The component also displays a text input box. Each item on the list has a small delete button represented by a trash can for deleting items from the list. A change callback sends the list to the parent component. 

## Rules

1. Use Flowbite React components
2. Use Tailwind.
3. Use TypeScript
4. 100% code coverage
5. Red phase: do not modify or create non-testing code.
6. Blue phase: Stop if a bug in the testing code is suspected. A developer will fix it. 

## Resources

Flowbite: https://flowbite-react.com/llms.txt

## Layout

Wrapper div
A vertical Flowbite list of items
The last item on the list is a Flowbite text field
The label for the text field is "Add item"
There is no delete button next to the text field 

## Params

items: a list of strings to be displayed

onChange: callback that accepts a list of strings 

## Behaviors

Items are added when the user presses Enter or when the text field loses focus (blur event).

After adding an item, the text field is cleared.

Empty strings and whitespace-only strings are not allowed and will not be added to the list.

Delete removes an item from the list. Preserve order.

The onChange callback is triggered only when an item is added or deleted from the list (not during typing).

The text field is always visible, even when the items list is empty. 

## Testing Cases

If items is empty, display add item box

If items has one item, display a list with one item and item box

If items has multiple items, display every item with an add item box

Pressing Enter in text field with valid text adds item and clears field

Blur event on text field with valid text adds item and clears field

Empty string does not get added to the list

Whitespace-only string does not get added to the list

Deleting an item triggers onChange with updated list

Adding an item triggers onChange with updated list

onChange is not triggered while typing in the text field
