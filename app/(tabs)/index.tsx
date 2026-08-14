import React, { useState } from 'react';
import { Alert, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

interface Task {
  id: string
  title: string



}



export default function TaskListScreen(){

const [tasks, setTasks] = useState<Task[]>([]);
const [showInput, setShowInput] = useState<boolean>(false);
const [newTaskText, setNewTaskText] = useState<string>('');

const handleNewTask =() =>{

setShowInput(true)

};


 const handleSaveTask = () => {
    

    const newTask: Task = {
      id: Date.now().toString(),
      title: newTaskText.trim(),
    };

    setTasks(prevTasks => [...prevTasks, newTask]);
    setNewTaskText('');
    setShowInput(false);
  };



const handleDeleteTask = (id: string) => {
  if (Platform.OS === 'web') {
    // 
    const confirmed = window.confirm('¿Está seguro que desea eliminar la tarea?');
    if (confirmed) {
      setTasks(prevTasks => prevTasks.filter(task => task.id !== id));
    }
  } else {
    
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
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>Lista de tareas</Text>

      
      {!showInput && (
        <TouchableOpacity style={styles.newTaskButton} onPress={handleNewTask}>
          <Text style={styles.buttonText}>Nueva tarea</Text>
        </TouchableOpacity>
      )}

      
      {showInput && (
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="Escribe la tarea..."
            value={newTaskText}
            onChangeText={setNewTaskText}
          />
          <TouchableOpacity style={styles.saveButton} onPress={handleSaveTask}>
            <Text style={styles.buttonText}>Guardar</Text>
          </TouchableOpacity>
        </View>
      )}

      
      <View style={styles.list}>
        {tasks.length === 0 && (
          <Text style={styles.emptyText}>No hay tareas todavía</Text>
        )}

        {tasks.map(task => (
          <View key={task.id} style={styles.taskItem}>
            <Text style={styles.taskText}>{task.title}</Text>
            <TouchableOpacity
              style={styles.deleteButton}
              onPress={() => handleDeleteTask(task.id)}
            >
              <Text style={styles.deleteButtonText}>Eliminar</Text>
            </TouchableOpacity>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    paddingTop: 50,
    paddingHorizontal: 16,
    paddingBottom: 30,
    backgroundColor: '#025565',
  },header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',},
  newTaskButton: {
    backgroundColor: '#c6b608',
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