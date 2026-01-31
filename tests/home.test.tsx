import { render, screen } from '@testing-library/react';
import Home from '../app/page';
import { describe, it, expect } from 'vitest';

describe('Home Page', () => {
    it('renders the getting started heading', () => {
        render(<Home />);
        const heading = screen.getByText(/To get started, edit the page.tsx file./i);
        expect(heading).toBeInTheDocument();
    });
});
