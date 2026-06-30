import { describe, it, expect, beforeEach } from 'vitest'
import useTasks, { type Task } from '../store/tasks'

beforeEach(() => {
  useTasks.setState({
    tasks: [],
    filter: { priority: '', assignee: '' },
  })
})

describe("addTask", () => {
  it("adds a task to the store",()=>{
    const task = useTasks.getState().addTask({
      title: 'Test task',
      description: 'A test',
      priority: 'High',
      assignee: 'Afsan',
      dueDate: '2026-08-01',
      status: 'To Do',
    })

    expect(task.title).toBe('Test task')
    expect(task.priority).toBe('High')
    expect(task.status).toBe('To Do')
    expect(useTasks.getState().tasks).toHaveLength(1);
  })

  it("appears in the correct column", () => {
    useTasks.getState().addTask({
      title: 'Task 1',
      description: '',
      priority: 'Low',
      assignee: '',
      dueDate: '',
      status: 'In Progress',
    })

    const inProgressTasks = useTasks.getState().tasks.filter((task,i)=>{
      return task.status === 'In Progress'
    })

    expect(inProgressTasks).toHaveLength(1)
    expect(inProgressTasks[0].title).toBe("Task 1")
  })
})

describe('filter behaviour', () => {
  it('filters tasks by priority', () => {
    useTasks.getState().addTask({ title: 'A', description: '', priority: 'High', assignee: '', dueDate: '', status: 'To Do' })
    useTasks.getState().addTask({ title: 'B', description: '', priority: 'Low', assignee: '', dueDate: '', status: 'To Do' })

    useTasks.getState().setFilter({ priority: 'High' })
    const tasks = useTasks.getState().tasks
    const filtered = tasks.filter((t) => {
      const f = useTasks.getState().filter
      if (f.priority && t.priority !== f.priority) return false
      if (f.assignee && t.assignee !== f.assignee) return false
      return true
    })

    expect(filtered).toHaveLength(1)
    expect(filtered[0].title).toBe('A')
  })

  it('shows all tasks when filter is empty', () => {
    useTasks.getState().addTask({ title: 'A', description: '', priority: 'High', assignee: '', dueDate: '', status: 'To Do' })
    useTasks.getState().addTask({ title: 'B', description: '', priority: 'Low', assignee: '', dueDate: '', status: 'To Do' })

    useTasks.getState().setFilter({ priority: '' })
    const tasks = useTasks.getState().tasks
    expect(tasks).toHaveLength(2)
  })
})

describe('status change', () => {
  it('changes task status and moves it between columns', () => {
    const task = useTasks.getState().addTask({
      title: 'Move me',
      description: '',
      priority: 'Medium',
      assignee: '',
      dueDate: '',
      status: 'To Do',
    })

    useTasks.getState().changeTaskStatus(task.id, 'Done')

    const updated = useTasks.getState().tasks.find((t) => t.id === task.id)
    expect(updated?.status).toBe('Done')
    expect(useTasks.getState().tasks.filter((t) => t.status === 'To Do')).toHaveLength(0)
    expect(useTasks.getState().tasks.filter((t) => t.status === 'Done')).toHaveLength(1)
  })
})


describe("remove tasks",()=>{
  it("removes a task from the store",()=>{
    const task1 = useTasks.getState().addTask({
      title: 'Test task',
      description: 'A test',
      priority: 'High',
      assignee: 'Afsan',
      dueDate: '2026-08-01',
      status: 'To Do',
    })
    const task2 = useTasks.getState().addTask({
      title: 'Test task 2',
      description: 'A test',
      priority: 'High',
      assignee: 'Afsan',
      dueDate: '2026-08-01',
      status: 'To Do',
    })

    expect(useTasks.getState().tasks).toHaveLength(2)
    useTasks.getState().removeTask(task1.id)
    expect(useTasks.getState().tasks).toHaveLength(1)
    // useTasks.getState().removeTask(task2.id)
    // expect(useTasks.getState().tasks).toHaveLength(0)
    expect(useTasks.getState().tasks[0].id).toBe(task2.id)
  })
})

describe("update tasks",()=>{
  it("updates task data",()=>{
    const task = useTasks.getState().addTask({
      title: 'Test task',
      description: 'A test',
      priority: 'High',
      assignee: 'Afsan',
      dueDate: '2026-08-01',
      status: 'To Do',
    })
    const updates:Partial<Task> = {
      title: 'Updated task',
      description: 'A test',
      priority: 'High',
      assignee: 'Afsan',
      dueDate: '2026-08-01',
      status: 'To Do',
    }
    useTasks.getState().updateTask(task.id,updates)
    const updated= useTasks.getState().tasks.find((t) => t.id === task.id)
    expect(updated?.title).toBe("Updated task")

  })
})