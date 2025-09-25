// screens/HomeScreen.js
import { useEffect, useState } from "react";
import { View, Text, TextInput, Button, FlatList, StyleSheet } from "react-native";
import { getTodos, createTodo } from "../services/todoApi";
import TodoItem from "../components/TodoItem";

export default function HomeScreen() {
  const [todos, setTodos] = useState([]);
  const [newTitle, setNewTitle] = useState("");

  async function loadTodos() {
    const res = await getTodos();
    setTodos(res.data);
  }

  async function handleAdd() {
    if (!newTitle.trim()) return;
    await createTodo(newTitle);
    setNewTitle("");
    loadTodos();
  }

  useEffect(() => {
    loadTodos();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📝 ToDo List</Text>

      <View style={styles.row}>
        <TextInput
          style={styles.input}
          placeholder="Nova tarefa..."
          value={newTitle}
          onChangeText={setNewTitle}
        />
        <Button title="Adicionar" onPress={handleAdd} />
      </View>

          <FlatList
              data={todos}
              keyExtractor={(item) => item.id} // <- ID único vindo do banco
              renderItem={({ item }) => (
                  <TodoItem todo={item} onChange={loadTodos} />
              )}
          />

    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  title: { fontSize: 24, fontWeight: "bold", textAlign: "center", marginBottom: 20 },
  row: { flexDirection: "row", gap: 10, marginBottom: 20 },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    borderRadius: 8,
  },
});
