import { SafeAreaView } from 'react-native-safe-area-context';
import { Button, Text, TextInput, View, StyleSheet } from 'react-native';
import { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function LocalStorageTodo() {

  const [todo, setTodo] = useState<string>("");
  const [todos, setTodos] = useState<string[]>([]);

  const storeData = async () => {
    const newTodos = [...todos, todo];
    await AsyncStorage.setItem("todos", JSON.stringify(newTodos));
    setTodos(newTodos);
    setTodo("");
  };

  const getData = async () => {
    const storedTodos = await AsyncStorage.getItem("todos");
    if (storedTodos) {
      setTodos(JSON.parse(storedTodos));
    }
  };

  const removeData = async () => {
    await AsyncStorage.removeItem("todos");
    setTodos([]);
    setTodo("");
  };

  useEffect(() => {
    getData();
  }, []);

  return (
    <SafeAreaView style={{ padding: 10 }}>
      <Text style={{ fontSize: 12 }}>Todo List Tugas Sekolah :</Text>

      {todos.map((item, index) => (
        <Text key={index}>- {item}</Text>
      ))}

      <TextInput
        placeholder="Masukkan Tugas Sekolah Hari ini..."
        value={todo}
        placeholderTextColor="#aaa"
        onChangeText={setTodo}
        style={{
          borderWidth: 1,
          padding: 3,
          marginVertical: 5,
          borderRadius: 1,
          borderColor: '#ccc',
          fontSize : 10,

        }}
      />

        <View style={{ flexDirection: 'row', marginTop: 8 }}>
        <View style={{ flex: 1, marginRight: 5 }}>
            <Button title="Simpan" onPress={storeData} />
        </View>

        <View style={{ flex: 1, marginLeft: 5 }}>
            <Button title="Ambil" onPress={getData} />
        </View>
        </View>

        <View style={{ marginTop: 8 }}>
        <Button title="Hapus" onPress={removeData} />
        </View>

    </SafeAreaView>

    
  );
}
