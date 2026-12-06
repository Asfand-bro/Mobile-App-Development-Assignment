import { View, Text, FlatList, StyleSheet } from 'react-native';
import MenuCard from '../components/MenuCard';

export default function Index() {
  const menu = [
    { id: 1, name: 'Burger', price: 499, details: 'Grilled beef patty with cheese' },
    { id: 2, name: 'Pizza', price: 999, details: 'Medium fajita pizza with olives' },
    { id: 3, name: 'Shawarma', price: 299 },
    { id: 4, name: 'Momos', price: 549, details: 'Steamed chicken dumplings with sauce' },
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
          <MenuCard
            name={item.name}
            price={item.price}
            details={item.details}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#fff',
  },
  cafeName: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  countText: {
    fontSize: 16,
    color: '#666',
    marginBottom: 12,
  },
});