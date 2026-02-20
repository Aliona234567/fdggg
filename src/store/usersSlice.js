import { createSlice } from '@reduxjs/toolkit';

// Тестовые пользователи
const defaultUsers = [
  { id: 1, name: 'Администратор', username: 'admin', email: 'admin@example.com', password: '1234', isAdmin: true },
  { id: 2, name: 'Пользователь', username: 'user', email: 'user@example.com', password: 'user', isAdmin: false }
];

// Загрузка из localStorage
const saved = localStorage.getItem('users');
const initialState = {
  users: saved ? JSON.parse(saved) : defaultUsers,
  currentUser: null,
};

// Если нет сохраненных, сохраняем тестовых
if (!saved) localStorage.setItem('users', JSON.stringify(defaultUsers));

const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    registerUser: (state, action) => {
      const newUser = { ...action.payload, id: Date.now(), isAdmin: false };
      
      if (state.users.find(u => u.email === newUser.email)) {
        throw new Error('Email уже существует');
      }
      
      state.users.push(newUser);
      localStorage.setItem('users', JSON.stringify(state.users));
    },
    
    loginUser: (state, action) => {
      const { username, password } = action.payload;
      const user = state.users.find(u => 
        (u.username === username || u.email === username) && u.password === password
      );
      
      if (!user) throw new Error('Неверные данные');
      
      const { password: _, ...userWithoutPass } = user;
      state.currentUser = userWithoutPass;
    },
    
    logoutUser: (state) => {
      state.currentUser = null;
    },
    
    updateUser: (state, action) => {
      const index = state.users.findIndex(u => u.id === action.payload.id);
      if (index !== -1) {
        state.users[index] = { ...state.users[index], ...action.payload };
        localStorage.setItem('users', JSON.stringify(state.users));
        
        if (state.currentUser?.id === action.payload.id) {
          const { password, ...userWithoutPass } = state.users[index];
          state.currentUser = userWithoutPass;
        }
      }
    },
  },
});

export const { registerUser, loginUser, logoutUser, updateUser } = usersSlice.actions;
export default usersSlice.reducer;