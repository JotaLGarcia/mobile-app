import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function OrderItem({ item }) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>Pedido #{item.id}</Text>
      <Text style={styles.text}>Nome: {item.nome}</Text>
      <Text style={styles.text}>Produto: {item.produto}</Text>
      <Text style={styles.text}>Quantidade: {item.quantidade}</Text>
      <Text style={styles.status}>Status: {item.status}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#f8f9fa",
    padding: 16,
    marginBottom: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#ddd"
  },
  title: {
    fontSize: 18,
    fontWeight: "bold"
  },
  text: {
    fontSize: 15,
    marginTop: 4
  },
  status: {
    marginTop: 8,
    fontWeight: "bold",
    color: "#007bff"
  }
});
