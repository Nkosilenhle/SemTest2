import React from "react";
import { View, Text, Image, Button, StyleSheet, ScrollView, Alert } from "react-native";
import { ref, set, get, update } from "firebase/database";
import { db, auth } from "../firebaseConfig";

export default function ProductDetailScreen({ route }) {
  const { product } = route.params;
  const userId = auth.currentUser?.uid;

  const addToCart = async () => {
    if (!userId) {
      Alert.alert("Error", "Please log in first");
      return;
    }

    const itemRef = ref(db, `carts/${userId}/${product.id}`);
    const snapshot = await get(itemRef);

    if (snapshot.exists()) {
      const currentQuantity = snapshot.val().quantity;
      await update(itemRef, { quantity: currentQuantity + 1 });
    } else {
      await set(itemRef, {
        id: product.id,
        title: product.title,
        image: product.image,
        price: product.price,
        quantity: 1,
      });
    }

    Alert.alert("Success", `${product.title} added to your cart`);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image source={{ uri: product.image }} style={styles.image} />
      <Text style={styles.title}>{product.title}</Text>
      <Text style={styles.price}>${product.price}</Text>
      <Text style={styles.description}>{product.description}</Text>

      <Button title="Add to Cart" onPress={addToCart} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  image: { width: "100%", height: 300, resizeMode: "contain" },
  title: { fontSize: 22, fontWeight: "bold", marginVertical: 10 },
  price: { fontSize: 20, color: "green", marginBottom: 10 },
  description: { fontSize: 16, lineHeight: 22 },
});
