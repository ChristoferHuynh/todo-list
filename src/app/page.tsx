'use client'

import {
  closestCenter,
  DndContext,
  DragEndEvent,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core'
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import {
  Add as AddIcon,
  CheckCircle as CheckCircleIcon,
  Delete as DeleteIcon,
  DragHandle as DragHandleIcon,
} from '@mui/icons-material'
import {
  AppBar,
  Box,
  Button,
  Checkbox,
  Container,
  IconButton,
  List,
  ListItem,
  ListItemSecondaryAction,
  ListItemText,
  Paper,
  Tab,
  Tabs,
  TextField,
  Toolbar,
  Typography,
} from '@mui/material'
import { useState } from 'react'

interface Todo {
  id: number
  text: string
  completed: boolean
}

interface SortableTodoItemProps {
  todo: Todo
  onToggle: (id: number) => void
  onDelete: (id: number) => void
}

function SortableTodoItem({ todo, onToggle, onDelete }: SortableTodoItemProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: todo.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  }

  return (
    <ListItem
      ref={setNodeRef}
      style={style}
      sx={{
        bgcolor: todo.completed ? 'action.hover' : 'inherit',
        borderBottom: '1px solid',
        borderColor: 'divider',
        '&:last-child': { borderBottom: 'none' },
        cursor: isDragging ? 'grabbing' : 'grab',
      }}
    >
      <Box
        {...attributes}
        {...listeners}
        sx={{
          display: 'flex',
          alignItems: 'center',
          mr: 1,
          cursor: 'grab',
          '&:active': { cursor: 'grabbing' },
        }}
      >
        <DragHandleIcon color="action" />
      </Box>
      <Checkbox
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
        color="primary"
      />
      <ListItemText
        primary={todo.text}
        sx={{
          textDecoration: todo.completed ? 'line-through' : 'none',
          color: todo.completed ? 'text.secondary' : 'text.primary',
        }}
      />
      <ListItemSecondaryAction>
        <IconButton edge="end" color="error" onClick={() => onDelete(todo.id)}>
          <DeleteIcon />
        </IconButton>
      </ListItemSecondaryAction>
    </ListItem>
  )
}

export default function TodoApp() {
  const [todos, setTodos] = useState<Todo[]>([
    { id: 1, text: 'Welcome to your Todo List!', completed: false },
    { id: 2, text: 'Add new tasks using the form below', completed: false },
    {
      id: 3,
      text: 'Mark tasks as complete by clicking the checkbox',
      completed: true,
    },
  ])
  const [newTodo, setNewTodo] = useState('')
  const [tabValue, setTabValue] = useState(0)

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  )

  const addTodo = () => {
    if (newTodo.trim()) {
      setTodos([
        ...todos,
        {
          id: Date.now(),
          text: newTodo.trim(),
          completed: false,
        },
      ])
      setNewTodo('')
    }
  }

  const toggleTodo = (id: number) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    )
  }

  const deleteTodo = (id: number) => {
    setTodos(todos.filter((todo) => todo.id !== id))
  }

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue)
  }

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event

    if (active.id !== over?.id) {
      const oldIndex = todos.findIndex((todo) => todo.id === active.id)
      const newIndex = todos.findIndex((todo) => todo.id === over?.id)

      setTodos((todos) => arrayMove(todos, oldIndex, newIndex))
    }
  }

  const activeTodos = todos.filter((todo) => !todo.completed)
  const completedTodos = todos.filter((todo) => todo.completed)
  const completedCount = completedTodos.length

  const renderTodoList = (todoList: Todo[], emptyMessage: string) => {
    if (todoList.length === 0) {
      return (
        <Paper
          elevation={1}
          sx={{ p: 4, textAlign: 'center', bgcolor: 'grey.50' }}
        >
          <Typography variant="h6" color="textSecondary">
            {emptyMessage}
          </Typography>
        </Paper>
      )
    }

    return (
      <Paper elevation={1}>
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <SortableContext
            items={todoList.map((todo) => todo.id)}
            strategy={verticalListSortingStrategy}
          >
            <List>
              {todoList.map((todo) => (
                <SortableTodoItem
                  key={todo.id}
                  todo={todo}
                  onToggle={toggleTodo}
                  onDelete={deleteTodo}
                />
              ))}
            </List>
          </SortableContext>
        </DndContext>
      </Paper>
    )
  }

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static" sx={{ mb: 4 }}>
        <Toolbar>
          <CheckCircleIcon sx={{ mr: 2 }} />
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Todo List App
          </Typography>
          <Typography variant="body2">
            {completedCount} of {todos.length} completed
          </Typography>
        </Toolbar>
      </AppBar>

      <Container maxWidth="md">
        <Paper elevation={3} sx={{ p: 3, mb: 3 }}>
          <Typography variant="h4" component="h1" gutterBottom align="center">
            My Tasks
          </Typography>

          <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
            <TextField
              fullWidth
              variant="outlined"
              label="Add a new task"
              value={newTodo}
              onChange={(e) => setNewTodo(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && addTodo()}
            />
            <Button
              variant="contained"
              onClick={addTodo}
              sx={{ minWidth: '120px' }}
              startIcon={<AddIcon />}
            >
              Add
            </Button>
          </Box>

          <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
            <Tabs
              value={tabValue}
              onChange={handleTabChange}
              aria-label="todo tabs"
              variant="fullWidth"
            >
              <Tab
                label={`Todo (${activeTodos.length})`}
                id="todo-tab-0"
                aria-controls="todo-tabpanel-0"
              />
              <Tab
                label={`Done (${completedTodos.length})`}
                id="done-tab-1"
                aria-controls="done-tabpanel-1"
              />
            </Tabs>
          </Box>

          <Box
            role="tabpanel"
            hidden={tabValue !== 0}
            id="todo-tabpanel-0"
            aria-labelledby="todo-tab-0"
          >
            {tabValue === 0 &&
              renderTodoList(
                activeTodos,
                'No active tasks! Add one above to get started.'
              )}
          </Box>

          <Box
            role="tabpanel"
            hidden={tabValue !== 1}
            id="done-tabpanel-1"
            aria-labelledby="done-tab-1"
          >
            {tabValue === 1 &&
              renderTodoList(
                completedTodos,
                'No completed tasks yet! Complete some tasks to see them here.'
              )}
          </Box>
        </Paper>

        <Box sx={{ textAlign: 'center', mt: 4 }}>
          <Typography variant="body2" color="textSecondary">
            Built with Next.js & Material-UI
          </Typography>
        </Box>
      </Container>
    </Box>
  )
}
