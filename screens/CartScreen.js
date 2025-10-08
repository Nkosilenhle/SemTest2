import React, { useEffect, useState } from "react";
import { View, Text, FlatList, Image, Button, StyleSheet, Alert } from "react-native";
import { ref, onValue, remove, update } from "firebase/database";
import { db, auth } from "../firebaseConfig";

export default function CartScreen() {
  const [cart, setCart] = useState({});
  const userId = auth.currentUser?.uid;

  useEffect(() => {
    if (!userId) return;
    const cartRef = ref(db, `carts/${userId}`);
    const unsubscribe = onValue(cartRef, (snapshot) => {
      const data = snapshot.val() || {};
      setCart(data);
    });
    return () => unsubscribe();
  }, [userId]);

  const getTotal = () => {
    return Object.values(cart).reduce((sum, item) => sum + item.price * item.quantity, 0);
  };

  const increaseQuantity = (id) => {
    const itemRef = ref(db, `carts/${userId}/${id}`);
    update(itemRef, { quantity: cart[id].quantity + 1 });
  };

  const decreaseQuantity = (id) => {
    const item = cart[id];
    const itemRef = ref(db, `carts/${userId}/${id}`);
    if (item.quantity > 1) {
      update(itemRef, { quantity: item.quantity - 1 });
    } else {
      remove(itemRef);
    }
  };

  const renderItem = ({ item }) => (
    <View style={styles.item}>
      <Image source={{ uri: item.image }} style={styles.image} />
      <View style={{ flex: 1 }}>
        <Text style={styles.title}>{item.title}</Text>
        <Text>Price: ${item.price}</Text>
        <Text>Quantity: {item.quantity}</Text>
        <View style={styles.buttonRow}>
          <Button title="+" onPress={() => increaseQuantity(item.id)} />
          <Button title="-" onPress={() => decreaseQuantity(item.id)} />
        </View>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Your Cart</Text>
      {Object.keys(cart).length === 0 ? (
        <Text style={styles.empty}>Your cart is empty.</Text>
      ) : (
        <FlatList
          data={Object.values(cart)}
          renderItem={renderItem}
          keyExtractor={(item) => item.id.toString()}
        />
      )}
      <Text style={styles.total}>Total: ${getTotal().toFixed(2)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10 },
  heading: { fontSize: 22, fontWeight: "bold", textAlign: "center", marginBottom: 10 },
  item: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    marginBottom: 10,
    borderRadius: 10,
    padding: 10,
    elevation: 2,
  },
  image: { width: 60, height: 60, resizeMode: "contain", marginRight: 10 },
  title: { fontWeight: "bold", fontSize: 16 },
  buttonRow: { flexDirection: "row", gap: 10, marginTop: 5 },
  total: { fontSize: 18, fontWeight: "bold", textAlign: "center", marginTop: 20 },
  empty: { textAlign: "center", marginTop: 40, color: "gray" },
});
