import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { useEffect, useState } from 'react';
import { supabase } from './supabase';

export default function App() {
  const [messages, setMessages] = useState<any[]>([]);

  useEffect(() => {
    async function testSupabase() {
      // Insert test data
      const { error: insertError } = await supabase
        .from('messages')
        .insert([
          {
            first_name: 'Tes',
            last_name: 'Expo',
            email: 'tes@expo.com',
            subject: 'Hello',
            message: 'Halo dari Expo React Native!'
          }
        ]);

      if (insertError) {
        console.error('Insert error:', insertError);
        return;
      }

      // Ambil semua data
      const { data, error: selectError } = await supabase
        .from('messages')
        .select('*')
        .order('created_at', { ascending: false });

      if (selectError) {
        console.error('Select error:', selectError);
        return;
      }

      setMessages(data);
    }

    testSupabase();
  }, []);

  return (
    <View style={styles.container}>
      <Text>Pesan dari Supabase:</Text>
      {messages.map((msg, index) => (
        <Text key={index}>
          {msg.first_name} {msg.last_name}: {msg.message}
        </Text>
      ))}
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
});
