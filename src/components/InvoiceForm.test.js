
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import InvoiceForm from './InvoiceForm';

test('calculates total correctly with multiple items', () => {
  render(<InvoiceForm />);

  // Add a second item
  const addItemButton = screen.getByText(/Add Item/i);
  fireEvent.click(addItemButton);

  const quantityInputs = screen.getAllByLabelText('quantity');
  const priceInputs = screen.getAllByLabelText('price');

  expect(quantityInputs.length).toBe(2);
  expect(priceInputs.length).toBe(2);

  // Set Item 1: 10.00
  fireEvent.change(priceInputs[0], { target: { value: '10.00' } });
  fireEvent.change(quantityInputs[0], { target: { value: '1' } });

  // Set Item 2: 20.00
  fireEvent.change(priceInputs[1], { target: { value: '20.00' } });
  fireEvent.change(quantityInputs[1], { target: { value: '1' } });

  const subTotalLabel = screen.getByText(/^Subtotal:$/);
  const subTotalValue = subTotalLabel.nextSibling;

  expect(subTotalValue).toHaveTextContent('$30.00');
});
