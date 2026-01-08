# Extendable List

## Description

This component displays an extendable list for users. Users will be able to display a list of values. The component also displays a text input box. Each item on the list has a small delete button represented by a trash can for deleting items from the list. Change callback sends the list to parent component. 

## Rules

1. Use FlowBite React components
2. Use Tailwind. 
3. Use JavaScript 
4. 100% code coverage 
5. Red phase: do not modify or create non-testing code. 
6. Blue stage. Stop if a bug in the testing code is suspected. A developer will fix it. 

## Resources 

Flowbite https://flowbite-react.com/llms.txt

## Layout

Wrapper div 
Vertical Flowbite list of items 
Last item on the list is a Flowbite text field 
The label for the text field is "Add item"
There is no delete button next to the text field 

## Params


Items: a list of strings to be displayed 

onChange: callback that accepts a list of strings 

## Behaviors

Delete removes an item from the list. Preserve order 

The onChange callback is triggered when the value of the text box changes 

## Testing Cases

If items is empty display add item box

If items has one item, display list with one item and item box 

If items has multiple items, display every item with an add item box 

If items is empty on change returns empty list 

If items is not empty onchange returns a list with all values







