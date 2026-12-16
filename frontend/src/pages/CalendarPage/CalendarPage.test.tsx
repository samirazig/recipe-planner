import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'

import CalendarPage from './CalendarPage'
import { useMealPlan } from '../../context/mealPlanContext'
import { MealPlanProvider } from '../../context/MealPlanProvider'

function Probe() {
  const { state } = useMealPlan()

  return <pre data-testid="slots">{JSON.stringify(state.slots)}</pre>
}

function renderPage() {
  return render(
    <MealPlanProvider>
      <MemoryRouter>
        <CalendarPage />
        <Probe />
      </MemoryRouter>
    </MealPlanProvider>,
  )
}

describe('CalendarPage', () => {
  it('назначение блюда пишет id в slots', async () => {
    renderPage()

    const selects = screen.getAllByRole('combobox')

    // первый select — Monday-breakfast (порядок: day × eating)
    await userEvent.selectOptions(selects[0], '1')

    expect(screen.getByTestId('slots').textContent).toContain('"Monday-breakfast":"1"')
  })

  it('снятие блюда очищает слот', async () => {
    renderPage()

    const selects = screen.getAllByRole('combobox')

    await userEvent.selectOptions(selects[0], '1')
    await userEvent.selectOptions(selects[0], '')

    expect(screen.getByTestId('slots').textContent).not.toContain('Monday-breakfast')
  })
})