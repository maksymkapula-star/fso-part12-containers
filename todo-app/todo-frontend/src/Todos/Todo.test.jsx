import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Todo from './Todo'

describe('<Todo />', () => {
  it('renders an unfinished todo with both buttons', async () => {
    const deleteTodo = vi.fn()
    const completeTodo = vi.fn()
    const todo = { _id: '1', text: 'Learn about containers', done: false }

    render(<Todo todo={todo} onClickDelete={(t) => () => deleteTodo(t)} onClickComplete={(t) => () => completeTodo(t)} />)

    expect(screen.getByText('Learn about containers')).toBeDefined()
    expect(screen.getByText('This todo is not done')).toBeDefined()

    await userEvent.click(screen.getByText('Set as done'))
    expect(completeTodo).toHaveBeenCalledWith(todo)

    await userEvent.click(screen.getByText('Delete'))
    expect(deleteTodo).toHaveBeenCalledWith(todo)
  })

  it('renders a finished todo without the complete button', () => {
    const todo = { _id: '2', text: 'Write code', done: true }
    render(<Todo todo={todo} onClickDelete={() => () => {}} onClickComplete={() => () => {}} />)

    expect(screen.getByText('This todo is done')).toBeDefined()
    expect(screen.queryByText('Set as done')).toBeNull()
  })
})
