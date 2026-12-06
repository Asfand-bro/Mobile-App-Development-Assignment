import { View, Text, FlatList, StyleSheet } from 'react-native';

export default function Index() {
  const menu = [
    { id: 1, name: 'Burger', price: 499 },
    { id: 2, name: 'Pizza', price: 999 },
    { id: 3, name: 'Shawarma', price: 299 },
    { id: 4, name: 'Momos', price: 549 },
    { id: 5, name: 'Paratha Roll', price: 599 },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.cafeName}>Campus Cafe</Text>

      <Text style={styles.countText}>
        {menu.length === 0 ? 'No items found' : `${menu.length} items on the menu`}
      </Text>

      <FlatList
        data={menu}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Text style={styles.itemName}>{item.name}</Text>
            <Text style={styles.itemPrice}>Rs. {item.price}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  cafeName: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  countText: {
    fontSize: 16,
    marginVertical: 10,
  },
  row: {
    paddingVertical: 8,
  },
  itemName: {
    fontSize: 16,
  },
  itemPrice: {
    fontSize: 14,
  },
});