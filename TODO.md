# Fix Data Not Saving to Backend

## Plan
1. Fix backend controller to properly save todos
2. Fix frontend component to correctly send/receive data

## Steps
- [x] Fix `backend/src/controllers/todo.controllers.js` - use `newtodo.save()` instead of `todomodel.create(newtodo)`
- [x] Fix `frontend/src/components/Todo.jsx` - make `addTask` and `deleteTask` async
- [x] Fix `frontend/src/components/Todo.jsx` - send correct form data (`from` state)
- [x] Fix `frontend/src/components/Todo.jsx` - extract `todos` array from response
- [x] Fix `frontend/src/components/Todo.jsx` - use `_id` instead of `id`
- [x] Fix `frontend/src/components/Todo.jsx` - display `title` instead of `text`
- [x] Fix `frontend/src/components/Todo.jsx` - call `addTask()` in `handlesubmit`
