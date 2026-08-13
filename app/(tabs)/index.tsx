import React, { useState } from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Platform
} from 'react-native';

// Definimos el tipo de una tarea
interface Task {
  id: string;
  title: string;
}

export default function TaskListScreen() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [showInput, setShowInput] = useState<boolean>(false);
  const [newTaskText, setNewTaskText] = useState<string>('');

  // Muestra el TextInput al presionar "Nueva tarea"
  const handleNewTask = () => {
    setShowInput(true);
  };

  // Guarda la tarea nueva al final del listado y oculta el input
  const handleSaveTask = () => {
    if (newTaskText.trim() === '') {
      Alert.alert('Atención', 'Escribe una tarea antes de guardar.');
      return;
    }

    const newTask: Task = {
      id: Date.now().toString(),
      title: newTaskText.trim(),
    };

    setTasks(prevTasks => [...prevTasks, newTask]);
    setNewTaskText('');
    setShowInput(false);
  };

  // Muestra confirmación antes de eliminar
const handleDeleteTask = (id: string) => {
  if (Platform.OS === 'web') {
    // En web usamos el confirm nativo del navegador
    const confirmed = window.confirm('¿Está seguro que desea eliminar la tarea?');
    if (confirmed) {
      setTasks(prevTasks => prevTasks.filter(task => task.id !== id));
    }
  } else {
    // En celular/emulador usamos Alert.alert normal
    Alert.alert(
      'Confirmar',
      '¿Está seguro que desea eliminar la tarea?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: () => {
            setTasks(prevTasks => prevTasks.filter(task => task.id !== id));
          },
        },
      ]
    );
  }
};

  return (
    
  )
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    paddingTop: 50,
    paddingHorizontal: 16,
    paddingBottom: 30,
    backgroundColor: '#fff',
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  newTaskButton: {
    backgroundColor: '#2563eb',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 16,
  },
  inputContainer: {
    marginBottom: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
    fontSize: 16,
  },
  saveButton: {
    backgroundColor: '#16a34a',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  list: {
    marginTop: 10,
  },
  emptyText: {
    textAlign: 'center',
    color: '#999',
    marginTop: 20,
  },
  taskItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#f2f2f2',
    padding: 14,
    borderRadius: 8,
    marginBottom: 10,
  },
  taskText: {
    fontSize: 16,
    flex: 1,
    marginRight: 10,
  },
  deleteButton: {
    backgroundColor: '#dc2626',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 6,
  },
  deleteButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 13,
  },
});