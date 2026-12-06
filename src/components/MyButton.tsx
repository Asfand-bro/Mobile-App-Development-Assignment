import {
  StyleSheet,
  Text,
  TouchableOpacity,
} from 'react-native';

export default function MyButton({ title, onPress }) {
  return (
    <TouchableOpacity
      style={styles.btn}
      onPress={onPress}
    >
      <Text style={styles.btnText}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  btn: {
    backgroundColor: '#2563eb',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent:'center',
    margin: 10,
    height:40,
    width:200,
  },
  btnText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
});



import { View,SstyleSheet } from 'react-native';
import MyButton from '../components/MyButton';

export default function HomeScreen() {
  return (
    <View>
      <MyButton
        title="Save"
        onPress={() => alert('Saved')}
      />

      <MyButton
        title="Delete"
        onPress={() => alert('Deleted')}
      />
    </View>
  );
}