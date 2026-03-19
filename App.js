import React, { useState } from 'react';
import { View, Text, Button, FlatList, StyleSheet, Alert } from 'react-native';
import * as Contacts from 'expo-contacts';

export default function App() {
  const [contacts, setContacts] = useState([]);

  const getContacts = async () => {
    const { status } = await Contacts.requestPermissionsAsync();
    if (status === 'granted') {
      const { data } = await Contacts.getContactsAsync({
        fields: [Contacts.Fields.PhoneNumbers],
      });

      if (data.length > 0) {
        const contactsWithNumber = data.filter(
          contact => contact.phoneNumbers?.length > 0
        );
        setContacts(contactsWithNumber);
      } else {
        Alert.alert('No contacts found');
      }
    } else {
      Alert.alert('Permission denied');
    }
  };

  const renderItem = ({ item }) => (
    <View style={styles.contactRow}>
      <Text style={styles.contactName}>{item.name}</Text>
      <Text style={styles.contactNumber}>{item.phoneNumbers[0].number}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Button title="Get Contacts" onPress={getContacts} />

      <FlatList
        data={contacts}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        style={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 250 },
  list: { marginTop: 20 },
  contactRow: {
    paddingVertical: 10,
  },
  contactName: { fontSize: 18 },
  contactNumber: { fontSize: 16, color: 'gray' },
});