import { FlatList, StyleSheet, Text, View } from "react-native";

const menuItems = [
  { id: "1", name: "Zinger Burger", price: 350 },
  { id: "2", name: "Chicken Shawarma", price: 200 },
  { id: "3", name: "French Fries", price: 150 },
  { id: "4", name: "Club Sandwich", price: 300 },
  { id: "5", name: "Cold Coffee", price: 180 },
];

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.cafeName}>Campus Cafe</Text>

      <Text style={styles.itemCount}>{menuItems.length} items on the menu</Text>

      <FlatList
        data={menuItems}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.menuItem}>
            <Text style={styles.itemName}>{item.name}</Text>
            <Text style={styles.price}>Rs. {item.price}</Text>
          </View>
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No items found</Text>
        }
      />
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
  menuItem: {
    backgroundColor: "#FFFFFF",
    padding: 18,
    marginBottom: 12,
    borderRadius: 10,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  itemName: {
    fontSize: 17,
    fontWeight: "600",
  },
  price: {
    fontSize: 16,
    color: "#7B3F00",
    fontWeight: "bold",
  },
  emptyText: {
    textAlign: "center",
    fontSize: 18,
    color: "gray",
    marginTop: 30,
  },
});
