import { signOut } from "firebase/auth";
signOut(auth);
import React, { useEffect, useState } from "react";
import { View, Text, FlatList, Image, TouchableOpacity, ActivityIndicator, StyleSheet, Button } from "react-native";
import { signOut } from "firebase/auth";
import { auth } from "../firebaseConfig";

export default function ProductListScreen({ navigation }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);

  const fetchProducts = async (category) => {
    setLoading(true);
    let url = "https://fakestoreapi.com/products";
    if (category) url += `/category/${category}`;
    try {
      const res = await fetch(url);
      const data = await res.json();
      setProducts(data);
    } catch (err) {
      console.error("Error fetching products:", err);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const res = await fetch("https://fakestoreapi.com/products/categories");
      const data = await res.json();
      setCategories(data);
    } catch (err) {
      console.error("Error fetching categories:", err);
    }
  };

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  const handleLogout = () => {
    signOut(auth);
  };

  const renderProduct = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate("ProductDetail", { product: item })}
    >
      <Image source={{ uri: item.image }} style={styles.image} />
      <View style={styles.textContainer}>
        <Text style={styles.title} numberOfLines={1}>{item.title}</Text>
        <Text style={styles.price}>${item.price}</Text>
      </View>
    </TouchableOpacity>
  );

  if (loading) return <ActivityIndicator size="large" style={{ flex: 1 }} />;

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>ShopEZ Products</Text>
      <Button title="View Cart" onPress={() => navigation.navigate("Cart")} />


      <View style={styles.categoryRow}>
        <Button title="All" onPress={() => { setSelectedCategory(null); fetchProducts(); }} />
        {categories.map((cat) => (
          <Button key={cat} title={cat} onPress={() => { setSelectedCategory(cat); fetchProducts(cat); }} />
        ))}
      </View>

      <FlatList
        data={products}
        renderItem={renderProduct}
        keyExtractor={(item) => item.id.toString()}
      />

      <Button title="Logout" color="red" onPress={handleLogout} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10, backgroundColor: "#f8f8f8" },
  heading: { fontSize: 22, fontWeight: "bold", textAlign: "center", marginBottom: 10 },
  categoryRow: { flexDirection: "row", flexWrap: "wrap", justifyContent: "center", marginBottom: 10, gap: 5 },
  card: {
    flexDirection: "row",
    alignItems: "center",
    padding: 10,
    backgroundColor: "#fff",
    borderRadius: 8,
    marginVertical: 5,
    elevation: 2,
  },
  image: { width: 60, height: 60, resizeMode: "contain", marginRight: 10 },
  textContainer: { flex: 1 },
  title: { fontSize: 16, fontWeight: "500" },
  price: { fontSize: 14, color: "green" },
});
