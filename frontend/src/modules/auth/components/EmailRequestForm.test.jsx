import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import EmailRequestForm from './EmailRequestForm.jsx';

afterEach(cleanup);

describe('EmailRequestForm', () => {
  it('tras enviar permite corregir el email y volver a enviarlo', async () => {
    const action = vi.fn().mockResolvedValue({});
    render(
      <MemoryRouter>
        <EmailRequestForm title="Recuperar" intro="" submitLabel="Enviar" loadingLabel="…" action={action} />
      </MemoryRouter>,
    );
    fireEvent.change(screen.getByLabelText(/Email/), { target: { value: 'ana@exmaple.org' } });
    fireEvent.click(screen.getByRole('button', { name: 'Enviar' }));
    fireEvent.click(await screen.findByRole('button', { name: /vuelve a enviar/ }));

    const input = screen.getByLabelText(/Email/);
    expect(input.value).toBe('ana@exmaple.org');
    expect(document.activeElement).toBe(input);
  });
});
