// components/TodoItem.js
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { toggleTodoDone, deleteTodo } from "../services/todoApi";

export default function TodoItem({ todo, onChange }) {
  async function handleToggle() {
    await toggleTodoDone(todo.id, !todo.done);
    onChange();
  }

  async function handleDelete() {
    await deleteTodo(todo.id);
    onChange();
  }

  return (
    <View style={styles.todo}>
      <Text style={[styles.todoText, todo.done && styles.done]}>
        {todo.title}
      </Text>
      <View style={styles.actions}>
        <TouchableOpacity onPress={handleToggle}>
          <Ionicons
            name="checkmark-circle"
            size={24}
            color={todo.done ? "green" : "gray"}
          />
        </TouchableOpacity>
        <TouchableOpacity onPress={handleDelete}>
          <Ionicons name="trash" size={24} color="red" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  todo: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  todoText: { fontSize: 16 },
  done: { textDecorationLine: "line-through", color: "gray" },
  actions: { flexDirection: "row", gap: 10 },
});
