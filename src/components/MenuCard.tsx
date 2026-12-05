import { StyleSheet, Text, View } from "react-native";

type MenuCardProps = {
  name: string;
  price: number;
  details?: string;
};

export default function MenuCard({ name, price, details }: MenuCardProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.name}>{name}</Text>

      <Text style={styles.price}>Rs. {price}</Text>

      <Text style={styles.details}>{details || "No details yet"}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    padding: 18,
    marginBottom: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#DDC8B5",
  },
  name: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#7B3F00",
  },
  price: {
    fontSize: 16,
    fontWeight: "bold",
    marginTop: 8,
  },
  details: {
    fontSize: 14,
    color: "#666666",
    marginTop: 6,
  },
});
