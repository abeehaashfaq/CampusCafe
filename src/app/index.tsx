import { useState } from "react";
import { Button, FlatList, StyleSheet, Text, View } from "react-native";

import MenuCard from "../components/MenuCard";

const menuItems = [
  {
    id: "1",
    name: "Zinger Burger",
    price: 350,
    details: "Crispy chicken burger with special sauce",
  },
  {
    id: "2",
    name: "Chicken Shawarma",
    price: 200,
    details: "Fresh shawarma with garlic sauce",
  },
  {
    id: "3",
    name: "French Fries",
    price: 150,
  },
  {
    id: "4",
    name: "Club Sandwich",
    price: 300,
    details: "Fresh sandwich with chicken and vegetables",
  },
  {
    id: "5",
    name: "Cold Coffee",
    price: 180,
  },
];

export default function HomeScreen() {
  const [order, setOrder] = useState<
    { id: string; name: string; price: number }[]
  >([]);

  const handleAddToOrder = (item: {
    id: string;
    name: string;
    price: number;
  }) => {
    setOrder((previousOrder) => [...previousOrder, item]);
  };

  const handleClear = () => {
    setOrder([]);
  };

  const total = order.reduce((sum, item) => sum + item.price, 0);

  return (
    <View style={styles.container}>
      <Text style={styles.cafeName}>Campus Cafe</Text>

      <Text style={styles.itemCount}>{menuItems.length} items on the menu</Text>

      <FlatList
        data={menuItems}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <MenuCard
            name={item.name}
            price={item.price}
            details={item.details}
            onPress={() => handleAddToOrder(item)}
          />
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No items found</Text>
        }
      />

      <View style={styles.orderBox}>
        <Text style={styles.orderTitle}>Your Order</Text>

        <Text style={styles.orderText}>Items: {order.length}</Text>

        <Text style={styles.orderText}>Total: Rs. {total}</Text>

        <Button title="Clear Order" onPress={handleClear} color="#A52A2A" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF8F0",
    padding: 20,
    paddingTop: 60,
  },
  cafeName: {
    fontSize: 30,
    fontWeight: "bold",
    textAlign: "center",
    color: "#7B3F00",
    marginBottom: 15,
  },
  itemCount: {
    fontSize: 16,
    marginBottom: 15,
    color: "#555",
  },
  emptyText: {
    textAlign: "center",
    fontSize: 18,
    color: "gray",
    marginTop: 30,
  },
  orderBox: {
    backgroundColor: "#F1E0D0",
    padding: 15,
    borderRadius: 10,
    marginTop: 10,
    marginBottom: 10,
  },
  orderTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#7B3F00",
    marginBottom: 8,
  },
  orderText: {
    fontSize: 17,
    marginBottom: 6,
  },
});
